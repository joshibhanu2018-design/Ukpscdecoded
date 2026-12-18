import { supabaseAdmin } from "./supabase";

/**
 * A past UKPSC paper with our answer key, shown on a public page.
 * The questions live in the database (app_settings, key "paper:<slug>", JSON),
 * not in this public repository. Update the row to change an answer or to
 * mark the official key; the page picks it up within an hour.
 */

export type Coverage = { t: "direct" | "helped"; where: string };

export type PaperQuestion = {
  n: number;
  q?: string;
  /** Assertion-Reason question: A and R. */
  ar?: number;
  A?: string;
  R?: string;
  /** Statements / items, numbered 1, 2, 3… unless `nolabel` (they carry their own labels). */
  st?: string[];
  nolabel?: number;
  /** Match-the-list: headers, List-I, List-II; `c` holds each option's codes (List-II number for each List-I row). */
  m?: { h: [string, string]; a: string[]; b: string[] };
  c?: number[][];
  o?: string[];
  /** Our answer: "a".."d". */
  a: string;
  /** Explanation. */
  x?: string;
  /** Why the answer is provisional (doubtful); absent when we are sure. */
  w?: string;
  /** Official key differs or agrees (filled once UKPSC's key is checked). */
  official?: string;
  cov?: Coverage;
};

export type PastPaper = {
  exam: string;
  date: string;
  series: string;
  paper: string;
  /** "unofficial" until the official key is matched, then "official-provisional" or "official-final". */
  keyStatus: string;
  checked: string;
  questions: PaperQuestion[];
};

export async function getPastPaper(slug: string): Promise<PastPaper | null> {
  try {
    const { data } = await supabaseAdmin().from("app_settings").select("value").eq("key", `paper:${slug}`).maybeSingle();
    if (!data?.value) return null;
    const p = JSON.parse(data.value) as PastPaper;
    return Array.isArray(p.questions) && p.questions.length > 0 ? p : null;
  } catch {
    return null;
  }
}

export const OPTION_LETTERS = ["a", "b", "c", "d"] as const;
