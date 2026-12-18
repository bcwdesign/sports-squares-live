export const SCORE_SYNC_WINDOW_MS = 12 * 60 * 60 * 1000;

export type ScoreSyncCandidate = {
  sport: string | null;
  status: string | null;
  auto_sync_enabled: boolean | null;
  external_provider: string | null;
  external_game_id: string | null;
  game_date_time: string | null;
};

export function isAutomaticScoreEligible(game: ScoreSyncCandidate, now = Date.now()): boolean {
  if (!game.auto_sync_enabled || game.external_provider !== "balldontlie" || !game.external_game_id) return false;
  if (game.sport !== "NBA" && game.sport !== "NFL") return false;
  if (!game.status || !["lobby", "locked", "live"].includes(game.status)) return false;
  const start = game.game_date_time ? Date.parse(game.game_date_time) : NaN;
  return Number.isFinite(start) && start <= now && start >= now - SCORE_SYNC_WINDOW_MS;
}