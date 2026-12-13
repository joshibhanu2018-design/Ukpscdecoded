import { supabase } from "@/lib/supabase";
import { lessonVideoNumber } from "@/lib/lesson-order";

/** The four PDFs a lesson can have (see supabase/schema-phase27 and schema-phase51). */
export type FileSlot = {
  key: string;
  kind: "notes" | "slides";
  lang: "en" | "hi";
  column: "pdf_en_path" | "pdf_hi_path" | "slides_en_path" | "slides_hi_path";
  label: string;
  short: string;
};

export const FILE_SLOTS: FileSlot[] = [
  { key: "notes-en", kind: "notes", lang: "en", column: "pdf_en_path", label: "English notes", short: "Notes EN" },
  { key: "notes-hi", kind: "notes", lang: "hi", column: "pdf_hi_path", label: "Hindi notes", short: "Notes HI" },
  { key: "slides-en", kind: "slides", lang: "en", column: "slides_en_path", label: "English slides", short: "Slides EN" },
  { key: "slides-hi", kind: "slides", lang: "hi", column: "slides_hi_path", label: "Hindi slides", short: "Slides HI" },
];

const MAX_BYTES = 50 * 1024 * 1024;

/** Upload one PDF straight to storage and save it on the lesson. Returns an error message, or null when done. */
export async function uploadLessonFile(lessonId: string, slot: FileSlot, file: File): Promise<string | null> {
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) return `${file.name} is not a PDF.`;
  if (file.size > MAX_BYTES) return `${file.name} is over 50 MB. Compress it (e.g. ilovepdf.com) and try again.`;
  try {
    const start = await fetch("/api/admin/lessons/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lesson_id: lessonId, lang: slot.lang, kind: slot.kind }),
    });
    const ticket = await start.json().catch(() => ({}));
    if (!start.ok) return ticket.error || "Could not start upload";
    const { error } = await supabase.storage
      .from("lesson-notes")
      .uploadToSignedUrl(ticket.path, ticket.token, file, { contentType: "application/pdf" });
    if (error) return error.message;
    const save = await fetch("/api/admin/lessons/notes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lesson_id: lessonId, lang: slot.lang, kind: slot.kind, path: ticket.path }),
    });
    const saved = await save.json().catch(() => ({}));
    return save.ok ? null : saved.error || "Could not save";
  } catch (err) {
    return err instanceof Error ? err.message : "Upload failed";
  }
}

/**
 * Which slot a file name is for: notes-en.pdf, notes-hi.pdf, slides-en.pdf,
 * slides-hi.pdf, or slides.pdf (the crash course's bilingual slides, kept as
 * the English slides). Names may carry a prefix such as video-26-notes-en.pdf.
 * Teacher copies and other files are skipped (null).
 */
export function slotForFileName(name: string): FileSlot | null {
  const n = name.toLowerCase();
  if (!n.endsWith(".pdf") || n.includes("teacher")) return null;
  const base = n.slice(0, -4);
  const kind = base.includes("slide") ? "slides" : base.includes("notes") ? "notes" : null;
  if (!kind) return null;
  const words = base.split(/[^a-z0-9]+/);
  const lang = words.some((w) => w === "hi" || w === "hindi")
    ? "hi"
    : words.some((w) => w === "en" || w === "english")
      ? "en"
      : kind === "slides"
        ? "en"
        : null;
  if (!lang) return null;
  return FILE_SLOTS.find((s) => s.kind === kind && s.lang === lang) ?? null;
}

/** "Video 24" from a path such as crash-course/video-24/notes-en.pdf or video-26-slides.pdf. */
export function videoNumberInPath(path: string): number | null {
  const m = [...path.toLowerCase().matchAll(/video[\s_-]*0*(\d{1,3})(?!\d)/g)];
  return m.length ? Number(m[m.length - 1][1]) : null;
}

type MatchableLesson = { id: string; title: string; is_active: boolean; youtube_id: string | null; bunny_video_id: string | null };

/**
 * The lesson a folder belongs to: by "Video N" when the path has a video
 * number, else the one lesson whose title has every word of the folder name
 * (e.g. folder "v2-land-revenue" -> "Land Revenue ..."). Visible lessons with
 * a video win over hidden or notes-only ones.
 */
export function guessLesson<T extends MatchableLesson>(lessons: T[], folder: string, videoNo: number | null): T | null {
  const rank = (l: T) => (l.is_active ? 2 : 0) + (l.youtube_id || l.bunny_video_id ? 1 : 0);
  const best = (list: T[]) => [...list].sort((a, b) => rank(b) - rank(a))[0] ?? null;
  if (videoNo !== null) return best(lessons.filter((l) => lessonVideoNumber(l.title) === videoNo));
  const name = (folder.split("/").pop() ?? "").toLowerCase();
  // CSAT class folders "c7-mathops-venn" -> lesson "C7 Mathematical Operations ...".
  const classNo = name.match(/^c(\d{1,2})(?!\d)/)?.[1];
  if (classNo) {
    const byNo = best(lessons.filter((l) => new RegExp(`^c${classNo}(?!\\d)`, "i").test(l.title.trim())));
    if (byNo) return byNo;
  }
  // TRI special class folders "tri-01" .. "tri-05" -> lesson "TRI Class 1: ..." (phase 56).
  const triNo = name.match(/^tri[\s_-]*0*(\d{1,2})(?!\d)/)?.[1];
  if (triNo) {
    const byNo = best(lessons.filter((l) => new RegExp(`^tri class ${triNo}(?!\\d)`, "i").test(l.title.trim())));
    if (byNo) return byNo;
  }
  // UKSSSC Hindi class folders "uksssc-hindi-01" .. "-05" -> lesson "UKSSSC Hindi Class 1: ..." (phase 58).
  const ukssscNo = name.match(/^uksssc[\s_-]*hindi[\s_-]*0*(\d{1,2})(?!\d)/)?.[1];
  if (ukssscNo) {
    const byNo = best(lessons.filter((l) => new RegExp(`^uksssc hindi class ${ukssscNo}(?!\\d)`, "i").test(l.title.trim())));
    if (byNo) return byNo;
  }
  const words = name
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !/^v\d+$/.test(w) && !/^\d+$/.test(w));
  if (!words.length) return null;
  const hits = lessons.filter((l) => {
    const t = l.title.toLowerCase();
    return words.every((w) => t.includes(w));
  });
  return hits.length === 1 || new Set(hits.map((h) => h.title)).size === 1 ? best(hits) : null;
}
