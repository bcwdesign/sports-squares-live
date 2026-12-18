import { beforeEach, describe, expect, it, vi } from "vitest";
import { isAutomaticScoreEligible, SCORE_SYNC_WINDOW_MS, type ScoreSyncCandidate } from "../lib/score-sync-eligibility";

const now = Date.parse("2026-12-18T03:44:00Z");
const active: ScoreSyncCandidate & { id: string } = {
  id: "active", sport: "NFL", status: "live", auto_sync_enabled: true,
  external_provider: "balldontlie", external_game_id: "123",
  game_date_time: new Date(now - 60_000).toISOString(),
};
const mocks = vi.hoisted(() => ({
  pages: [] as Array<{ data: unknown[]; error: null }>,
  row: {} as Record<string, unknown>,
  sync: vi.fn(), randomize: vi.fn(), recap: vi.fn(),
  filters: [] as Array<[string, unknown[]]>,
  from: vi.fn(),
}));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { from: mocks.from } }));
vi.mock("../lib/board-randomization.server", () => ({ runDueRandomizations: mocks.randomize }));
vi.mock("../lib/commentator.server", () => ({ runDueFinalRecaps: mocks.recap }));
// Keep the real eligibility-before-provider path; spy only on cron's runSync entry.
import * as provider from "../lib/balldontlie.server";
import { runBackgroundScorePass } from "../lib/sync-live-scores.server";

beforeEach(() => {
  vi.restoreAllMocks();
  mocks.filters = [];
  mocks.pages = [{ data: [], error: null }];
  mocks.row = { ...active };
  mocks.randomize.mockReset().mockResolvedValue({ scanned: 0, randomized: 0 });
  mocks.recap.mockReset().mockResolvedValue({ requested: 0, polled: 0, completed: 0, errors: 0 });
  mocks.from.mockReset().mockImplementation(() => {
    const query: Record<string, unknown> = {};
    for (const method of ["select", "eq", "not", "in", "gte", "lte", "order", "limit", "gt", "update", "insert"]) {
      query[method] = (...args: unknown[]) => { mocks.filters.push([method, args]); return query; };
    }
    query["maybeSingle"] = async () => ({ data: mocks.row, error: null });
    query["then"] = (resolve: (value: unknown) => unknown) => Promise.resolve(mocks.pages.shift() ?? { data: [], error: null }).then(resolve);
    return query;
  });
});

describe("automatic score eligibility", () => {
  it.each(["NBA", "NFL"])("allows an active %s board", sport => expect(isAutomaticScoreEligible({ ...active, sport }, now)).toBe(true));
  it.each(["lobby", "locked", "live"])("allows %s at kickoff", status => expect(isAutomaticScoreEligible({ ...active, status, game_date_time: new Date(now).toISOString() }, now)).toBe(true));
  it("includes the 12-hour boundary but excludes older boards", () => {
    expect(isAutomaticScoreEligible({ ...active, game_date_time: new Date(now - SCORE_SYNC_WINDOW_MS).toISOString() }, now)).toBe(true);
    expect(isAutomaticScoreEligible({ ...active, game_date_time: new Date(now - SCORE_SYNC_WINDOW_MS - 1).toISOString() }, now)).toBe(false);
  });
  it.each([
    { game_date_time: new Date(now + 1).toISOString() },
    { game_date_time: "2026-11-18T00:30:00Z", sport: "NBA", status: "live" },
    { game_date_time: "2026-11-26T18:00:00Z", status: "lobby" },
    { auto_sync_enabled: false }, { external_provider: null }, { external_game_id: null },
    { status: "completed" }, { game_date_time: null }, { game_date_time: "invalid" }, { sport: "OTHER" },
  ])("skips ineligible settings %j", changes => expect(isAutomaticScoreEligible({ ...active, ...changes }, now)).toBe(false));
});

it("makes no score calls on an empty pass and still processes locks and recaps", async () => {
  const sync = vi.spyOn(provider, "runSync");
  const result = await runBackgroundScorePass(now);
  expect(result).toMatchObject({ ok: true, scanned: 0 });
  expect(sync).not.toHaveBeenCalled();
  expect(mocks.randomize).toHaveBeenCalledOnce();
  expect(mocks.recap).toHaveBeenCalledOnce();
  expect(mocks.filters).toContainEqual(["gte", ["game_date_time", new Date(now - SCORE_SYNC_WINDOW_MS).toISOString()]]);
  expect(mocks.filters).toContainEqual(["lte", ["game_date_time", new Date(now).toISOString()]]);
});

it("continues pagination after a short page and syncs NBA and NFL", async () => {
  const sync = vi.spyOn(provider, "runSync").mockResolvedValue({ synced: true });
  mocks.pages = [{ data: [active], error: null }, { data: [{ ...active, id: "next", sport: "NBA" }], error: null }, { data: [], error: null }];
  expect(await runBackgroundScorePass(now)).toMatchObject({ scanned: 2 });
  expect(sync).toHaveBeenCalledWith("active", "cron");
  expect(sync).toHaveBeenCalledWith("next", "cron");
  expect(mocks.filters).toContainEqual(["gt", ["id", "active"]]);
});

it.each(["host", "cron"] as const)("blocks stale %s calls before fetching or updating", async source => {
  mocks.row = { ...active, id: source, game_date_time: "2026-11-18T00:30:00Z" };
  const fetch = vi.spyOn(globalThis, "fetch");
  expect(await provider.runSync(source, source)).toMatchObject({ synced: false });
  expect(fetch).not.toHaveBeenCalled();
  expect(mocks.filters.some(([method]) => method === "update")).toBe(false);
});

it("preserves explicit manual refresh outside the window", async () => {
  mocks.row = { ...active, id: "manual", game_date_time: "2026-11-18T00:30:00Z", auto_sync_enabled: false };
  vi.stubEnv("BALLDONTLIE_API_KEY", "test-only");
  const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 503 }));
  await provider.runSync("manual", "manual");
  expect(fetch).toHaveBeenCalledOnce();
  vi.unstubAllEnvs();
});

it.each(["NBA", "NFL"])("writes final %s scores and completion after fetching an eligible game", async sport => {
  mocks.row = { ...active, id: `final-${sport}`, sport, game_date_time: new Date(Date.now() - 60_000).toISOString(), home_score: 0, away_score: 0 };
  const payload = { id: 123, status: "Final", status_state: "final", period: 4, home_team: { id: 1, full_name: "Home" }, visitor_team: { id: 2, full_name: "Away" }, home_team_score: 27, visitor_team_score: 24 };
  vi.stubEnv("BALLDONTLIE_API_KEY", "test-only");
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ data: sport === "NBA" ? [payload] : payload }));
  expect(await provider.runSync(`final-${sport}`, "cron")).toMatchObject({ synced: true, home_score: 27, away_score: 24, status_state: "final" });
  expect(mocks.filters).toEqual(expect.arrayContaining([["update", [expect.objectContaining({ status: "completed", home_score: 27, away_score: 24 })]]]));
  expect(mocks.filters.some(([method]) => method === "insert")).toBe(true);
  vi.unstubAllEnvs();
});
