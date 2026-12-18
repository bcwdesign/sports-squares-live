import { runSync } from "./balldontlie.server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { runDueRandomizations } from "./board-randomization.server";
import { runDueFinalRecaps } from "./commentator.server";
import { isAutomaticScoreEligible, SCORE_SYNC_WINDOW_MS } from "./score-sync-eligibility";

export async function runBackgroundScorePass(now = Date.now()) {
  const results: Array<{ gameId: string; synced: boolean; reason?: string | undefined }> = [];
  let scanned = 0;
  let cursor: string | undefined;
  while (true) {
    let query = supabaseAdmin.from("games")
      .select("id, sport, status, auto_sync_enabled, external_provider, external_game_id, game_date_time")
      .eq("auto_sync_enabled", true)
      .eq("external_provider", "balldontlie")
      .not("external_game_id", "is", null)
      .in("sport", ["NBA", "NFL"])
      .in("status", ["lobby", "locked", "live"])
      .gte("game_date_time", new Date(now - SCORE_SYNC_WINDOW_MS).toISOString())
      .lte("game_date_time", new Date(now).toISOString())
      .order("id", { ascending: true }).limit(100);
    if (cursor) query = query.gt("id", cursor);
    const { data: games, error } = await query;
    if (error) {
      console.error("[score-sync/cron] failed to list games:", error.message);
      return { ok: false as const, error: error.message };
    }
    if (!games?.length) break;
    for (const game of games) {
      if (!isAutomaticScoreEligible(game, now)) continue;
      scanned++;
      try {
        const result = await runSync(game.id, "cron");
        results.push({ gameId: game.id, synced: result.synced, reason: result.reason });
      } catch (e) {
        const reason = e instanceof Error ? e.message : "unknown";
        console.error(`[score-sync/cron] game=${game.id} error:`, reason);
        results.push({ gameId: game.id, synced: false, reason });
      }
    }
    cursor = games[games.length - 1]?.id;
    if (!cursor) break;
  }
  if (scanned > 0) console.log(`[score-sync/cron] scanned=${scanned} updated=${results.filter(r => r.synced).length}`);
  const randomization = await runDueRandomizations();
  let finalRecaps: Awaited<ReturnType<typeof runDueFinalRecaps>> | { error: string };
  try {
    finalRecaps = await runDueFinalRecaps();
  } catch (e) {
    finalRecaps = { error: e instanceof Error ? e.message : "unknown" };
    console.error("[final-recap/cron] pass failed:", finalRecaps.error);
  }
  return { ok: true as const, scanned, results, randomization, finalRecaps };
}
