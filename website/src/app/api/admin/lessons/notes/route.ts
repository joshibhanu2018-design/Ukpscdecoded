import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { supabaseAdmin } from "@/lib/supabase";
import { isLessonFileKind, isNotesLang, lessonFileColumn, LESSON_NOTES_BUCKET, type LessonFileKind } from "@/lib/lessons";

/**
 * Lesson PDFs (admin): notes and slides, in English and Hindi. The browser
 * uploads straight to the private bucket with a one-time signed upload URL
 * (so big PDFs don't pass through the website), then PATCH saves the path on
 * the lesson.
 *   POST  { lesson_id, lang, kind? }            -> { path, token }
 *   PATCH { lesson_id, lang, kind?, path|null } -> saves it (null removes it)
 * kind is "notes" (default) or "slides".
 *
 * Copies of the lesson in other courses (lessons.source_lesson_id, e.g. the
 * Lower PCS Crash Course) get the same file, unless the copy has its own.
 */
function fileKind(v: unknown): LessonFileKind | null {
  if (v === undefined) return "notes";
  return isLessonFileKind(v) ? v : null;
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("response" in auth) return auth.response;
  const body = await req.json().catch(() => ({}));
  const kind = fileKind(body.kind);
  if (typeof body.lesson_id !== "string" || !isNotesLang(body.lang) || !kind) {
    return NextResponse.json({ error: "lesson_id, lang (en/hi) and kind (notes/slides) are required" }, { status: 400 });
  }
  const path = `${body.lesson_id}/${kind === "slides" ? "slides-" : ""}${body.lang}-${Date.now()}.pdf`;
  const { data, error } = await supabaseAdmin().storage.from(LESSON_NOTES_BUCKET).createSignedUploadUrl(path);
  if (error || !data) {
    return NextResponse.json(
      { error: `Could not start upload: ${error?.message ?? "unknown"}. Has supabase/schema-phase27-protected-lessons.sql been run?` },
      { status: 500 },
    );
  }
  return NextResponse.json({ path: data.path, token: data.token });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin();
  if ("response" in auth) return auth.response;
  const body = await req.json().catch(() => ({}));
  const lessonId = body.lesson_id;
  const kind = fileKind(body.kind);
  if (typeof lessonId !== "string" || !isNotesLang(body.lang) || !kind) {
    return NextResponse.json({ error: "lesson_id, lang (en/hi) and kind (notes/slides) are required" }, { status: 400 });
  }
  const path = body.path === null ? null : typeof body.path === "string" && body.path.startsWith(`${lessonId}/`) ? body.path : undefined;
  if (path === undefined) return NextResponse.json({ error: "Invalid file path" }, { status: 400 });

  const column = lessonFileColumn(kind, body.lang);
  const db = supabaseAdmin();
  const { data: before, error: readError } = await db.from("lessons").select(column).eq("id", lessonId).maybeSingle();
  if (readError) {
    const missing = kind === "slides" && readError.message.includes("slides_");
    return NextResponse.json(
      { error: missing ? "Run supabase/schema-phase51-lesson-slides.sql in Supabase first." : `Could not read the lesson: ${readError.message}` },
      { status: 500 },
    );
  }
  const old = (before as Record<string, string | null> | null)?.[column] ?? null;
  const now = new Date().toISOString();
  const { error } = await db.from("lessons").update({ [column]: path, updated_at: now }).eq("id", lessonId);
  if (error) return NextResponse.json({ error: `Could not save: ${error.message}` }, { status: 500 });

  // Copies that had nothing, or had the same file as this lesson, follow it.
  await db.from("lessons").update({ [column]: path, updated_at: now }).eq("source_lesson_id", lessonId).is(column, null);
  if (old) await db.from("lessons").update({ [column]: path, updated_at: now }).eq("source_lesson_id", lessonId).eq(column, old);

  // Delete the replaced original only when no lesson links to it any more.
  if (old && old !== path) {
    const { data: still } = await db.from("lessons").select("id").eq(column, old).limit(1);
    if (!still?.length) await db.storage.from(LESSON_NOTES_BUCKET).remove([old]);
  }
  return NextResponse.json({ ok: true });
}
