import { supabaseAdmin } from "./supabase";
import { parseUtcTimestamp } from "./timestamps";

/**
 * Mock Mahasangram (live rank challenge), schema-phase37.
 *
 * A live test has three times on the `tests` row:
 *  - release_at: the test opens (12 noon on the day),
 *  - rank_until: last start that counts for the official rank list (6 pm),
 *  - result_at:  result, solutions and the rank list are published (8 pm).
 * Only a student's FIRST attempt, started between release_at and rank_until,
 * is ranked. Later attempts are scored against the list ("would have been").
 */

export const LIVE_SERIES = "mahasangram";
export const LIVE_SERIES_NAME = "All Uttarakhand Rank Challenge";
/** Free Warm-up Mock (schema-phase42): open for days, with a tentative rank list that changes as more students take it. */
export const WARMUP_SERIES = "warmup";
/**
 * Lower PCS 10 Full Length Tests (schema-phase54): one test unlocks each day and then
 * stays open; the rank list is always on and ranks each student's FIRST attempt.
 */
export const FLT_SERIES = "lower-flt";
export const FLT_PACKAGE_SLUG = "lower-pcs-flt";
export const FLT_PAGE = "/lower-pcs/full-length-tests";
/**
 * TRI (Tax & Revenue Inspector) Full Length Tests (schema-phase55): all open at once,
 * rank list always on (first attempt counts), same rules as the Lower PCS FLTs.
 */
export const TRI_FLT_SERIES = "tri-flt";
export const TRI_FLT_PAGE = "/tri";
/** Series whose tests behave like Full Length Tests (open for months, live rank list). */
export const FLT_LIKE_SERIES = [FLT_SERIES, TRI_FLT_SERIES];

export type LiveTest = {
  id: string;
  test_name: string;
  is_free_test: boolean;
  total_questions: number;
  duration_minutes: number;
  release_at: string | null;
  rank_until: string | null;
  result_at: string | null;
  question_count: number;
  /** True for the free Warm-up Mock: its rank list is live and changes till rank_until. */
  warmup: boolean;
  /** True for the Lower PCS and TRI Full Length Tests: open for weeks, rank list always live. */
  flt: boolean;
  /** For FLTs: the page that lists the series, and its name. */
  fltPage: string;
  fltName: string;
  /** Packages that include this FLT (for the "not owned" message). */
  fltPackages: string;
};

export type RankRow = {
  rank: number;
  stars: number;
  userId: string;
  name: string;
  district: string | null;
  score: number;
  totalMarks: number;
  timeTakenSeconds: number;
};

function ms(value: string | null): number | null {
  return value ? parseUtcTimestamp(value).getTime() : null;
}

/** ★★★ ranks 1-3, ★★ 4-10, ★ 11-20. */
export function starsForRank(rank: number): number {
  if (rank <= 3) return 3;
  if (rank <= 10) return 2;
  if (rank <= 20) return 1;
  return 0;
}

/** Result, solutions and the rank list stay hidden until result_at. */
export function isResultHidden(test: { result_at?: string | null }, now = Date.now()): boolean {
  const at = ms(test.result_at ?? null);
  return at !== null && now < at;
}

export function isLiveTest(test: { rank_until?: string | null }): boolean {
  return !!test.rank_until;
}

/** The 6 live mocks of the Rank Challenge (not the warm-up). */
export async function getLiveTests(): Promise<LiveTest[]> {
  return fetchLiveTests([LIVE_SERIES]);
}

/** The Lower PCS 10 Full Length Tests (or another FLT series), in unlock order. */
export async function getFltTests(series: string = FLT_SERIES): Promise<LiveTest[]> {
  const num = (name: string) => Number(name.match(/(\d+)\s*$/)?.[1] ?? name.match(/(\d+)/)?.[1] ?? 0);
  return (await fetchLiveTests([series])).sort((a, b) => num(a.test_name) - num(b.test_name));
}

/** Rank lists whose ranks change as more students take the test (warm-up, FLTs). */
export function isOpenRankList(test: Pick<LiveTest, "warmup" | "flt">): boolean {
  return test.warmup || test.flt;
}

/** Where the full rank list of a ranked test lives. */
export function rankListHref(testId: string): string {
  return `/mahasangram/${testId}/ranks`;
}

/** The free Warm-up Mock, if one is set up. */
export async function getWarmupTest(): Promise<LiveTest | null> {
  return (await fetchLiveTests([WARMUP_SERIES]))[0] ?? null;
}

async function fetchLiveTests(series: string[]): Promise<LiveTest[]> {
  const { data, error } = await supabaseAdmin()
    .from("tests")
    .select("id, test_name, is_free_test, total_questions, duration_minutes, release_at, rank_until, result_at, question_ids, live_series")
    .in("live_series", series)
    .order("release_at", { ascending: true });
  if (error || !data) return [];
  return data.map((t) => ({
    id: t.id as string,
    test_name: t.test_name as string,
    is_free_test: t.is_free_test === true,
    total_questions: Number(t.total_questions ?? 0),
    duration_minutes: Number(t.duration_minutes ?? 0),
    release_at: (t.release_at as string | null) ?? null,
    rank_until: (t.rank_until as string | null) ?? null,
    result_at: (t.result_at as string | null) ?? null,
    question_count: Array.isArray(t.question_ids) ? t.question_ids.length : 0,
    warmup: t.live_series === WARMUP_SERIES,
    flt: FLT_LIKE_SERIES.includes(t.live_series as string),
    ...(t.live_series === TRI_FLT_SERIES
      ? { fltPage: TRI_FLT_PAGE, fltName: "TRI Full Length Tests", fltPackages: "the TRI add-on and the Three-Exam Complete course" }
      : {
          fltPage: FLT_PAGE,
          fltName: "Lower PCS Full Length Tests",
          fltPackages: "the Lower PCS 10 Full Length Tests, the Lower PCS Test Series and Lower PCS Complete",
        }),
  }));
}

export async function getLiveTest(testId: string): Promise<LiveTest | null> {
  return (await fetchLiveTests([LIVE_SERIES, WARMUP_SERIES, ...FLT_LIKE_SERIES])).find((t) => t.id === testId) ?? null;
}

type RankedAttempt = { id: string; user_id: string; score: number; total_marks: number; time_taken_seconds: number; start: number };

/** Each student's first attempt at this test (by start time), if submitted inside the rank window. */
async function rankedAttempts(test: Pick<LiveTest, "id" | "release_at" | "rank_until">): Promise<RankedAttempt[]> {
  const open = ms(test.release_at) ?? 0;
  const until = ms(test.rank_until);
  if (until === null) return [];

  const { data, error } = await supabaseAdmin()
    .from("attempts")
    .select("id, user_id, score, total_marks, time_taken_seconds, start_time, status")
    .eq("test_id", test.id);
  if (error || !data) return [];

  const first = new Map<string, (typeof data)[number]>();
  for (const a of data) {
    const prev = first.get(a.user_id as string);
    if (!prev || ms(a.start_time as string)! < ms(prev.start_time as string)!) first.set(a.user_id as string, a);
  }

  const out: RankedAttempt[] = [];
  for (const a of first.values()) {
    const start = ms(a.start_time as string)!;
    if (a.status !== "submitted" || start < open || start > until) continue;
    out.push({
      id: a.id as string,
      user_id: a.user_id as string,
      score: Number(a.score ?? 0),
      total_marks: Number(a.total_marks ?? 0),
      time_taken_seconds: Number(a.time_taken_seconds ?? 0),
      start,
    });
  }
  // Higher score first; on a tie, the faster student.
  return out.sort((x, y) => y.score - x.score || x.time_taken_seconds - y.time_taken_seconds);
}

/** Competition ranking: equal score and time share a rank (1, 2, 2, 4). */
function assignRanks<T extends { score: number; time_taken_seconds: number }>(rows: T[]): number[] {
  const ranks: number[] = [];
  rows.forEach((r, i) => {
    const prev = rows[i - 1];
    ranks.push(prev && prev.score === r.score && prev.time_taken_seconds === r.time_taken_seconds ? ranks[i - 1] : i + 1);
  });
  return ranks;
}

export async function getRankList(test: Pick<LiveTest, "id" | "release_at" | "rank_until">): Promise<RankRow[]> {
  const attempts = await rankedAttempts(test);
  if (attempts.length === 0) return [];

  const ids = attempts.map((a) => a.user_id);
  const names = new Map<string, { full_name: string | null; district: string | null }>();
  for (let i = 0; i < ids.length; i += 500) {
    const { data } = await supabaseAdmin().from("users").select("id, full_name, district").in("id", ids.slice(i, i + 500));
    for (const u of data ?? []) names.set(u.id as string, { full_name: u.full_name as string | null, district: u.district as string | null });
  }

  const ranks = assignRanks(attempts);
  return attempts.map((a, i) => ({
    rank: ranks[i],
    stars: starsForRank(ranks[i]),
    userId: a.user_id,
    name: names.get(a.user_id)?.full_name?.trim() || "Student",
    district: names.get(a.user_id)?.district ?? null,
    score: a.score,
    totalMarks: a.total_marks,
    timeTakenSeconds: a.time_taken_seconds,
  }));
}

/**
 * Where an attempt stands: its official rank if it is the student's ranked
 * attempt, otherwise the rank it would have had among the ranked students.
 */
export async function rankForAttempt(
  test: Pick<LiveTest, "id" | "release_at" | "rank_until">,
  attempt: { id: string; score: number; time_taken_seconds: number }
): Promise<{ rank: number; total: number; official: boolean }> {
  const ranked = await rankedAttempts(test);
  const ranks = assignRanks(ranked);
  const idx = ranked.findIndex((a) => a.id === attempt.id);
  if (idx >= 0) return { rank: ranks[idx], total: ranked.length, official: true };

  const better = ranked.filter(
    (a) => a.score > attempt.score || (a.score === attempt.score && a.time_taken_seconds < attempt.time_taken_seconds)
  ).length;
  return { rank: better + 1, total: ranked.length, official: false };
}

/** "Sun 15 Nov, 8:00 pm" in Indian time. */
export function formatIst(value: string | null): string {
  if (!value) return "";
  return parseUtcTimestamp(value).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
