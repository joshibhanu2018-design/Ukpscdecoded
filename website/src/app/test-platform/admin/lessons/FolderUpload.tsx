"use client";

import { useState } from "react";
import { CheckCircle2, FolderUp, Loader2 } from "lucide-react";
import { FILE_SLOTS, guessLesson, slotForFileName, uploadLessonFile, videoNumberInPath, type FileSlot } from "./upload";

type Lesson = {
  id: string;
  title: string;
  is_active: boolean;
  youtube_id: string | null;
  bunny_video_id: string | null;
  pdf_en_path: string | null;
  pdf_hi_path: string | null;
  slides_en_path?: string | null;
  slides_hi_path?: string | null;
};

/** One folder (or one video number) of the picked files, and the lesson it goes to. */
type Row = { key: string; label: string; files: Partial<Record<string, File>>; lessonId: string };

/**
 * Admin: upload many lesson PDFs at once. Pick a folder such as
 * content-output\crash-course (with video-NN\notes-en.pdf, notes-hi.pdf,
 * slides.pdf inside) or some PDFs; the page matches each to a lesson, shows
 * the list to check, and uploads only after "Upload".
 */
export default function FolderUpload({ lessons, onDone }: { lessons: Lesson[]; onDone: () => void }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [skipped, setSkipped] = useState(0);
  const [replace, setReplace] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const pick = (list: FileList | null) => {
    setResult(null);
    if (!list?.length) return;
    const byKey = new Map<string, Row>();
    let ignored = 0;
    for (const file of Array.from(list)) {
      const slot = slotForFileName(file.name);
      if (!slot) {
        ignored++;
        continue;
      }
      const path = (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name;
      const folder = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
      const videoNo = videoNumberInPath(path);
      const key = videoNo !== null ? `video-${videoNo}` : folder || file.name;
      let row = byKey.get(key);
      if (!row) {
        const lesson = guessLesson(lessons, folder || file.name, videoNo);
        row = { key, label: videoNo !== null ? `Video ${videoNo}` : folder.split("/").pop() || file.name, files: {}, lessonId: lesson?.id ?? "" };
        byKey.set(key, row);
      }
      row.files[slot.key] = file;
    }
    const sorted = [...byKey.values()].sort((a, b) => a.label.localeCompare(b.label, "en", { numeric: true }));
    setRows(sorted);
    setSkipped(ignored);
  };

  const lessonById = new Map(lessons.map((l) => [l.id, l]));
  const willUpload = (row: Row, slot: FileSlot) => {
    const lesson = lessonById.get(row.lessonId);
    return !!(lesson && row.files[slot.key] && (replace || !lesson[slot.column]));
  };
  const jobs = rows.flatMap((row) => FILE_SLOTS.filter((slot) => willUpload(row, slot)).map((slot) => ({ row, slot })));

  const upload = async () => {
    setBusy(true);
    setResult(null);
    const failed: string[] = [];
    for (let i = 0; i < jobs.length; i++) {
      const { row, slot } = jobs[i];
      setProgress(`Uploading ${i + 1} of ${jobs.length}: ${row.label} · ${slot.label}`);
      const error = await uploadLessonFile(row.lessonId, slot, row.files[slot.key]!);
      if (error) failed.push(`${row.label} ${slot.label}: ${error}`);
    }
    setBusy(false);
    setProgress(null);
    setResult(
      failed.length
        ? { ok: false, text: `${jobs.length - failed.length} uploaded, ${failed.length} failed. ${failed.slice(0, 3).join(" · ")}` }
        : { ok: true, text: `All ${jobs.length} files uploaded.` },
    );
    if (!failed.length) setRows([]);
    onDone();
  };

  return (
    <div className="mt-6 rounded-2xl border border-graphite-800 bg-graphite-900/60 p-4 text-sm">
      <p className="font-semibold text-white">Upload many PDFs at once</p>
      <p className="mt-1 text-xs text-graphite-300">
        Pick a folder such as <code>content-output\crash-course</code>. Files named notes-en.pdf, notes-hi.pdf,
        slides-en.pdf, slides-hi.pdf or slides.pdf (English + Hindi slides in one file) inside a video-NN folder go to
        &quot;Video NN&quot;. Teacher copies are skipped. Nothing uploads until you press Upload.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-saffron-400 px-4 py-2 text-sm font-semibold text-graphite-900 hover:bg-saffron-300">
          <FolderUp className="h-4 w-4" /> Choose folder
          <input
            type="file"
            multiple
            className="hidden"
            disabled={busy}
            {...{ webkitdirectory: "", directory: "" }}
            onChange={(e) => {
              pick(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-graphite-700 px-4 py-2 text-sm text-graphite-200 hover:border-saffron-400">
          Choose PDF files
          <input
            type="file"
            multiple
            accept="application/pdf"
            className="hidden"
            disabled={busy}
            onChange={(e) => {
              pick(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
      </div>

      {rows.length > 0 && (
        <>
          <ul className="mt-4 divide-y divide-graphite-800 text-xs">
            {rows.map((row) => {
              const lesson = lessonById.get(row.lessonId);
              return (
                <li key={row.key} className="flex flex-col gap-1.5 py-2 sm:flex-row sm:items-center sm:gap-3">
                  <span className="w-28 flex-shrink-0 font-medium text-white">{row.label}</span>
                  <select
                    value={row.lessonId}
                    disabled={busy}
                    aria-label={`Lesson for ${row.label}`}
                    onChange={(e) => setRows((cur) => cur.map((r) => (r.key === row.key ? { ...r, lessonId: e.target.value } : r)))}
                    className={`w-full min-w-0 rounded border bg-graphite-800 px-2 py-1 text-graphite-100 sm:flex-1 ${row.lessonId ? "border-graphite-700" : "border-danger-400"}`}
                  >
                    <option value="">— skip (no lesson) —</option>
                    {lessons.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                        {l.is_active ? "" : " (hidden)"}
                      </option>
                    ))}
                  </select>
                  <span className="flex flex-wrap gap-1 sm:w-48 sm:flex-shrink-0">
                    {FILE_SLOTS.filter((slot) => row.files[slot.key]).map((slot) => {
                      const has = !!lesson?.[slot.column];
                      const go = willUpload(row, slot);
                      return (
                        <span
                          key={slot.key}
                          title={row.files[slot.key]!.name}
                          className={`rounded-full px-2 py-0.5 ${go ? (has ? "bg-saffron-400/15 text-saffron-200" : "bg-success-500/15 text-success-300") : "bg-graphite-800 text-graphite-400 line-through"}`}
                        >
                          {slot.short}
                          {go && has ? " (replace)" : !go && has ? " (has one)" : ""}
                        </span>
                      );
                    })}
                  </span>
                </li>
              );
            })}
          </ul>
          {skipped > 0 && <p className="mt-2 text-xs text-graphite-400">{skipped} other files in the folder were ignored.</p>}
          <label className="mt-3 flex items-center gap-2 text-xs text-graphite-200">
            <input type="checkbox" checked={replace} disabled={busy} onChange={(e) => setReplace(e.target.checked)} />
            Replace PDFs that a lesson already has
          </label>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={busy || jobs.length === 0}
              onClick={upload}
              className="inline-flex items-center gap-2 rounded-lg bg-saffron-400 px-4 py-2 text-sm font-semibold text-graphite-900 hover:bg-saffron-300 disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              Upload {jobs.length} file{jobs.length === 1 ? "" : "s"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => setRows([])}
              className="rounded-lg border border-graphite-700 px-4 py-2 text-sm text-graphite-300"
            >
              Cancel
            </button>
          </div>
        </>
      )}
      {progress && <p className="mt-3 text-xs text-graphite-300">{progress}</p>}
      {result && (
        <p className={`mt-3 flex items-start gap-2 text-sm ${result.ok ? "text-success-300" : "text-danger-300"}`}>
          {result.ok && <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />}
          {result.text}
        </p>
      )}
    </div>
  );
}
