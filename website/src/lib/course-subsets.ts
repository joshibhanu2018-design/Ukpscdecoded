import plan from "@content/crashCoursePlan.json";

/**
 * Courses that are a part of another video course and share its lessons, so
 * a lesson is uploaded once (to the Crash Course) and appears in each:
 * - National Crash Course: the national videos and live sessions.
 * - Uttarakhand Crash Course: the Uttarakhand videos and live sessions.
 * Video 1 (orientation), the CSAT videos and Video 50 (combined UK +
 * national current affairs) are in both. Owning the source course also opens them.
 */
export type PlanVariant = "national" | "uttarakhand";

export const SUBSET_COURSES: Record<string, { source: string; variant: PlanVariant }> = {
  "national-crash-course": { source: "crash-course", variant: "national" },
  "uttarakhand-crash-course": { source: "crash-course", variant: "uttarakhand" },
};

type PlanVideo = { number: number; module: string };
type LiveSession = { date: string; theme: string };

/** Videos in both subsets: orientation, CSAT and the combined UK + national current affairs. */
const SHARED_VIDEOS = new Set([1, 50]);
const isSharedVideo = (v: PlanVideo) => SHARED_VIDEOS.has(v.number) || v.module === "CSAT";
/** Uttarakhand current affairs Part 1 and Part 2 (module "Current Affairs", not "UK …"). */
const UK_CA_VIDEOS = new Set([40, 41]);
const isUttarakhandVideo = (v: PlanVideo) => v.module.startsWith("UK ") || UK_CA_VIDEOS.has(v.number);
const isUttarakhandSession = (s: LiveSession) => /\b(UK|Uttarakhand)\b/.test(s.theme);
/** The final live session covers the current affairs videos of both parts (incl. 40 and 50). */
const isSharedSession = (s: LiveSession) => /current affairs/i.test(s.theme);

function inVariant(v: PlanVideo, variant: PlanVariant | null): boolean {
  if (!variant || isSharedVideo(v)) return true;
  return variant === "uttarakhand" ? isUttarakhandVideo(v) : !isUttarakhandVideo(v);
}

function sessionInVariant(s: LiveSession, variant: PlanVariant | null): boolean {
  if (!variant || isSharedSession(s)) return true;
  return variant === "uttarakhand" ? isUttarakhandSession(s) : !isUttarakhandSession(s);
}

export function planVideoNumbers(variant: PlanVariant | null): Set<number> {
  return new Set((plan.videos as PlanVideo[]).filter((v) => inVariant(v, variant)).map((v) => v.number));
}

export function planLiveSessionDates(variant: PlanVariant | null): Set<string> {
  return new Set((plan.liveSessions as LiveSession[]).filter((s) => sessionInVariant(s, variant)).map((s) => s.date));
}

/**
 * Courses that show some sections of another course's lessons (lessons.section,
 * schema-phase47), so the CSAT and current affairs videos are uploaded once,
 * to the Lower PCS Crash Course, and appear in the Solo Packs too.
 * Owning the source course also opens them.
 */
export type SectionSubset = { source: string; sections: string[]; titleMatch?: RegExp };

export const SECTION_SUBSETS: Record<string, SectionSubset> = {
  "lower-pcs-csat-classes": { source: "lower-pcs-crash-course", sections: ["Part E: General Aptitude (CSAT)"] },
  "ca-2026-videos": { source: "lower-pcs-crash-course", sections: ["Part D: Current Affairs"] },
  // Lower PCS-only classes (schema-phase49): orientation, land revenue, computer.
  // Picked by title so they stay in their place in the Lower PCS Crash Course.
  "lower-pcs-special-videos": {
    source: "lower-pcs-crash-course",
    sections: [],
    titleMatch: /orientation|land revenue|computer operation/i,
  },
  // Uttarakhand special classes (schema-phase60), e.g. Kumaon ke British Commissioners: uploaded once to the
  // Lower PCS Crash Course and opened, through metadata.included_with, for every course that has Uttarakhand.
  "uk-special-videos": { source: "lower-pcs-crash-course", sections: ["Uttarakhand Special Classes"] },
  // General Hindi classes 1-5 (schema-phase61): uploaded once to UKSSSC General Hindi Classes and opened,
  // through metadata.included_with, for Lower PCS, RO/ARO and Upper PCS courses (Hindi is in their papers too).
  "general-hindi-classes": { source: "uksssc-hindi-classes", sections: ["General Hindi"] },
};

/** Whether a lesson of the source course belongs to a section subset. */
export function inSectionSubset(lesson: { section?: string | null; title: string }, subset: SectionSubset): boolean {
  if (lesson.section && subset.sections.includes(lesson.section)) return true;
  return !!subset.titleMatch && subset.titleMatch.test(lesson.title);
}

/** Courses whose lesson list follows the Crash Course release calendar (content/crashCoursePlan.json). */
export function followsCrashCoursePlan(slug: string | null | undefined): boolean {
  return slug === "crash-course" || (!!slug && slug in SUBSET_COURSES);
}
