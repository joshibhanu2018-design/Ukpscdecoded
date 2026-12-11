import { createHash } from "crypto";
import { supabaseAdmin } from "./supabase";
import { getActivePackages, getOwnedPackageIds, getPackageBySlug, getPackageIncludes, getUserActiveEnrollments, type Package } from "./packages";
import { inSectionSubset, planVideoNumbers, SECTION_SUBSETS, SUBSET_COURSES } from "./course-subsets";
import { lessonVideoNumber, sortLessonsByVideoNumber } from "./lesson-order";

export { lessonVideoNumber };

export type Lesson = {
  id: string;
  package_id: string;
  title: string;
  description: string | null;
  youtube_id: string | null;
  bunny_video_id: string | null;
  pdf_en_path: string | null;
  pdf_hi_path: string | null;
  /** Slides PDFs (schema-phase51). Crash-course slides are one bilingual file, kept in slides_en_path. */
  slides_en_path?: string | null;
  slides_hi_path?: string | null;
  sort_order: number;
  release_at: string | null;
  is_active: boolean;
  /** Free sample: any logged-in student may watch it and get its notes (schema-phase29). */
  is_free?: boolean | null;
  /** Heading the lesson sits under in a sectioned course, e.g. "Part A: Uttarakhand" (schema-phase47). */
  section?: string | null;
};

/** Lessons in order, grouped under their section heading (consecutive lessons with the same section). */
export function groupLessonsBySection<T extends { section?: string | null }>(lessons: T[]): { section: string | null; lessons: T[] }[] {
  const groups: { section: string | null; lessons: T[] }[] = [];
  for (const l of lessons) {
    const section = l.section?.trim() || null;
    const last = groups[groups.length - 1];
    if (last && last.section === section) last.lessons.push(l);
    else groups.push({ section, lessons: [l] });
  }
  return groups;
}

// "*" so pages keep working before supabase/schema-phase29-free-sample-lessons.sql adds is_free.
export const LESSON_COLUMNS = "*";

/** Private storage bucket for lesson PDFs (see supabase/schema-phase27-protected-lessons.sql). */
export const LESSON_NOTES_BUCKET = "lesson-notes";

export type NotesLang = "en" | "hi";
export const isNotesLang = (v: unknown): v is NotesLang => v === "en" || v === "hi";

/** The two kinds of lesson PDF: notes (schema-phase27) and slides (schema-phase51). */
export type LessonFileKind = "notes" | "slides";
export const isLessonFileKind = (v: unknown): v is LessonFileKind => v === "notes" || v === "slides";

export type LessonFileColumn = "pdf_en_path" | "pdf_hi_path" | "slides_en_path" | "slides_hi_path";

/** The lessons column that holds a PDF of this kind and language. */
export function lessonFileColumn(kind: LessonFileKind, lang: NotesLang): LessonFileColumn {
  if (kind === "slides") return lang === "en" ? "slides_en_path" : "slides_hi_path";
  return lang === "en" ? "pdf_en_path" : "pdf_hi_path";
}

type LessonFiles = Pick<Lesson, "pdf_en_path" | "pdf_hi_path" | "slides_en_path" | "slides_hi_path">;

/** True when the lesson has any PDF (notes or slides) for students to download. */
export function lessonHasFiles(l: LessonFiles): boolean {
  return !!(l.pdf_en_path || l.pdf_hi_path || l.slides_en_path || l.slides_hi_path);
}

const GUID_RE = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

/** A Bunny Stream video id (GUID), from the bare id or any Bunny play/embed URL containing it. */
export function parseBunnyVideoId(input: string): string | null {
  return input.trim().match(GUID_RE)?.[0].toLowerCase() ?? null;
}

const BUNNY_LINK_TTL_S = 6 * 60 * 60;

/**
 * Bunny embed URL with token authentication: valid for a few hours and only
 * from the referrers allowed in the Bunny library, so a copied link stops
 * working. The lesson itself stays available; a fresh link is made per view.
 */
export function bunnyEmbedUrl(videoId: string): string | null {
  // Trimmed: a space or line break pasted into Vercel would break every token.
  const library = process.env.BUNNY_STREAM_LIBRARY_ID?.trim();
  const key = process.env.BUNNY_STREAM_TOKEN_KEY?.trim();
  if (!library || !key) {
    console.error("[lessons] BUNNY_STREAM_LIBRARY_ID / BUNNY_STREAM_TOKEN_KEY not set; Bunny lessons cannot play.");
    return null;
  }
  const expires = Math.floor(Date.now() / 1000) + BUNNY_LINK_TTL_S;
  const token = createHash("sha256").update(key + videoId + expires).digest("hex");
  return `https://iframe.mediadelivery.net/embed/${library}/${videoId}?token=${token}&expires=${expires}&autoplay=false&preload=true&responsive=true`;
}

/**
 * A Bunny Stream video's current thumbnail, shown to everyone. Needs the
 * library's CDN hostname (Bunny → Stream → library → API → "CDN Hostname",
 * e.g. vz-1234abcd-567.b-cdn.net) in BUNNY_STREAM_CDN_HOST; unset → null.
 * A thumbnail uploaded in Bunny gets a new file name, so with the library API
 * key (BUNNY_STREAM_API_KEY) we ask Bunny for it (cached 10 minutes);
 * without the key, Bunny's automatic frame (thumbnail.jpg) is used.
 */
export async function bunnyThumbnailUrl(videoId: string | null): Promise<string | null> {
  const host = process.env.BUNNY_STREAM_CDN_HOST?.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  if (!host || !videoId) return null;
  let file = "thumbnail.jpg";
  const library = process.env.BUNNY_STREAM_LIBRARY_ID?.trim();
  const apiKey = process.env.BUNNY_STREAM_API_KEY?.trim();
  if (library && apiKey) {
    try {
      const res = await fetch(`https://video.bunnycdn.com/library/${library}/videos/${videoId}`, {
        headers: { AccessKey: apiKey, accept: "application/json" },
        next: { revalidate: 600 },
      });
      if (res.ok) {
        const info = (await res.json()) as { thumbnailFileName?: unknown };
        if (typeof info.thumbnailFileName === "string" && /^[\w.-]+$/.test(info.thumbnailFileName)) file = info.thumbnailFileName;
      }
    } catch {
      // Bunny API unreachable: fall back to the automatic frame.
    }
  }
  return `https://${host}/${videoId}/${file}`;
}

/** The lesson's thumbnail: its Bunny thumbnail, else YouTube's for a YouTube lesson. */
export async function lessonThumbnailUrl(lesson: Pick<Lesson, "bunny_video_id" | "youtube_id">): Promise<string | null> {
  const bunny = await bunnyThumbnailUrl(lesson.bunny_video_id);
  if (bunny) return bunny;
  const yt = lesson.youtube_id?.trim();
  return yt && /^[\w-]{6,20}$/.test(yt) ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : null;
}

/** Whether a student owns the package (directly or through a bundle). Admins always can. */
export async function canAccessPackage(user: { id: string; role: string }, packageId: string): Promise<boolean> {
  if (user.role === "admin") return true;
  const [allPackages, includes, enrollments] = await Promise.all([
    getActivePackages(),
    getPackageIncludes(),
    getUserActiveEnrollments(user.id),
  ]);
  return getOwnedPackageIds(enrollments, includes, allPackages).has(packageId);
}

/**
 * Accepts any YouTube link the admin is likely to paste (watch?v=, youtu.be/,
 * /live/, /embed/, /shorts/) or a bare 11-character video id.
 */
export function parseYouTubeId(input: string): string | null {
  const s = input.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  let url: URL;
  try {
    url = new URL(s.startsWith("http") ? s : `https://${s}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = url.pathname.slice(1).split("/")[0];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = url.searchParams.get("v") ?? url.pathname.match(/^\/(?:live|embed|shorts)\/([\w-]+)/)?.[1] ?? null;
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

export function isLessonReleased(lesson: Pick<Lesson, "release_at">): boolean {
  return !lesson.release_at || new Date(lesson.release_at).getTime() <= Date.now();
}

/** Active lessons of a package in display order (released and upcoming): "Video N" lessons by number. */
export async function getPackageLessons(packageId: string): Promise<Lesson[]> {
  const { data } = await supabaseAdmin()
    .from("lessons")
    .select(LESSON_COLUMNS)
    .eq("package_id", packageId)
    .eq("is_active", true)
    .order("sort_order")
    .order("created_at");
  return sortLessonsByVideoNumber((data ?? []) as Lesson[]);
}

/** Lesson ids this student has opened at least once. */
export async function getWatchedLessonIds(userId: string, lessonIds: string[]): Promise<Set<string>> {
  if (!lessonIds.length) return new Set();
  const { data } = await supabaseAdmin()
    .from("lesson_views")
    .select("lesson_id")
    .eq("user_id", userId)
    .in("lesson_id", lessonIds);
  return new Set((data ?? []).map((r) => r.lesson_id as string));
}

/** Records the first time a student opens a lesson; later opens are no-ops. */
export async function recordLessonView(userId: string, lessonId: string): Promise<void> {
  await supabaseAdmin()
    .from("lesson_views")
    .upsert({ user_id: userId, lesson_id: lessonId }, { onConflict: "user_id,lesson_id", ignoreDuplicates: true });
}

/**
 * A video course's lessons and whether this viewer may open them. For a
 * subset course (SUBSET_COURSES) the lessons come from its source course,
 * filtered to the subset's plan videos, and owning either course opens them.
 */
export async function getCourseLessons(
  slug: string,
  viewer: { id: string; role: string } | null,
): Promise<{ pkg: Package | null; lessons: Lesson[]; canWatch: boolean }> {
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { pkg: null, lessons: [], canWatch: false };
  const sectionSubset = SECTION_SUBSETS[slug];
  if (sectionSubset) {
    const source = await getPackageBySlug(sectionSubset.source);
    if (!source) return { pkg, lessons: [], canWatch: false };
    const [all, ownsPkg, ownsSource] = await Promise.all([
      getPackageLessons(source.id),
      viewer ? canAccessPackage(viewer, pkg.id) : Promise.resolve(false),
      viewer ? canAccessPackage(viewer, source.id) : Promise.resolve(false),
    ]);
    const lessons = all.filter((l) => inSectionSubset(l, sectionSubset));
    return { pkg, lessons, canWatch: ownsPkg || ownsSource };
  }
  const subset = SUBSET_COURSES[slug];
  const source = subset ? await getPackageBySlug(subset.source) : pkg;
  if (!source) return { pkg, lessons: [], canWatch: false };
  const numbers = subset ? planVideoNumbers(subset.variant) : null;
  const [all, ownsPkg, ownsSource] = await Promise.all([
    getPackageLessons(source.id),
    viewer ? canAccessPackage(viewer, pkg.id) : Promise.resolve(false),
    viewer && source.id !== pkg.id ? canAccessPackage(viewer, source.id) : Promise.resolve(false),
  ]);
  const lessons = numbers
    ? all.filter((l) => {
        const n = lessonVideoNumber(l.title);
        return n !== null && numbers.has(n);
      })
    : all;
  return { pkg, lessons, canWatch: ownsPkg || ownsSource };
}

/** Whether a viewer may open this lesson: its own course, or a subset / section-subset course that includes it. */
export async function canAccessLesson(user: { id: string; role: string }, lesson: Lesson): Promise<boolean> {
  if (await canAccessPackage(user, lesson.package_id)) return true;
  for (const [slug, subset] of Object.entries(SECTION_SUBSETS)) {
    if (!inSectionSubset(lesson, subset)) continue;
    const [pkg, source] = await Promise.all([getPackageBySlug(slug), getPackageBySlug(subset.source)]);
    if (pkg && source?.id === lesson.package_id && (await canAccessPackage(user, pkg.id))) return true;
  }
  const n = lessonVideoNumber(lesson.title);
  if (n === null) return false;
  for (const [slug, subset] of Object.entries(SUBSET_COURSES)) {
    if (!planVideoNumbers(subset.variant).has(n)) continue;
    const [pkg, source] = await Promise.all([getPackageBySlug(slug), getPackageBySlug(subset.source)]);
    if (pkg && source?.id === lesson.package_id && (await canAccessPackage(user, pkg.id))) return true;
  }
  return false;
}
