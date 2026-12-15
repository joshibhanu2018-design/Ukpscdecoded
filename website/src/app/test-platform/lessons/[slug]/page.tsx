import type { Metadata } from "next";
import Link from "@/components/Link";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileDown, Lock, PlayCircle } from "lucide-react";
import { getUserFromSession, SESSION_COOKIE_NAME } from "@/lib/auth-utils";
import { formatDateLabel } from "@/lib/packages";
import CrashCoursePlan from "@/components/CrashCoursePlan";
import ProtectedPlayer from "@/components/ProtectedPlayer";
import VideoThumb from "@/components/VideoThumb";
import NotesThumb from "@/components/NotesThumb";
import {
  bunnyEmbedUrl,
  getCourseLessons,
  getWatchedLessonIds,
  groupLessonsBySection,
  isLessonReleased,
  lessonHasFiles,
  lessonThumbnailUrl,
  lessonVideoNumber,
  recordLessonView,
  type Lesson,
} from "@/lib/lessons";
import { followsCrashCoursePlan, planVideoNumbers, SUBSET_COURSES } from "@/lib/course-subsets";

/** Shown on a subset course's lesson list: numbers follow the full Crash Course, so gaps aren't missing videos. */
function subsetNote(slug: string): string | null {
  const subset = SUBSET_COURSES[slug];
  if (!subset) return null;
  const count = planVideoNumbers(subset.variant).size;
  return subset.variant === "uttarakhand"
    ? `This course has ${count} of the Crash Course's 50 videos: Uttarakhand GK, Uttarakhand current affairs, CSAT, Video 1 and Video 50. Video numbers follow the full Crash Course schedule, so gaps (for example Videos 7 and 8) are National topics that aren't part of this course. Nothing is missing.`
    : `This course has ${count} of the Crash Course's 50 videos: national GS topics, CSAT, Video 1 and Video 50. Video numbers follow the full Crash Course schedule, so gaps (for example Videos 2 to 6) are Uttarakhand topics that aren't part of this course. Nothing is missing.`;
}

function playerSource(lesson: Lesson): { src: string; kind: "youtube" | "bunny" } | null {
  if (lesson.bunny_video_id) {
    const src = bunnyEmbedUrl(lesson.bunny_video_id);
    return src ? { src, kind: "bunny" } : null;
  }
  if (lesson.youtube_id) {
    return {
      src: `https://www.youtube-nocookie.com/embed/${lesson.youtube_id}?rel=0&modestbranding=1&fs=0&iv_load_policy=3`,
      kind: "youtube",
    };
  }
  return null;
}

export const metadata: Metadata = {
  title: "My Lessons",
  robots: { index: false },
};

export default async function LessonsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ v?: string }>;
}) {
  const { slug } = await params;
  const { v } = await searchParams;
  const here = `/test-platform/lessons/${slug}`;
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const user = await getUserFromSession(token);
  if (!user) redirect(`/student/login?next=${encodeURIComponent(here)}`);

  const { pkg, lessons, canWatch: owns } = await getCourseLessons(slug, user);
  if (!pkg) notFound();

  const isAdmin = user.role === "admin";
  const released = lessons.filter(isLessonReleased);
  const current = v ? released.find((l) => l.id === v) : undefined;
  // Without the course, only a free sample lesson can be opened (and nothing else on the page plays).
  const sample = !owns;
  if (sample && !current?.is_free) redirect(`/courses/${slug}`);
  const canOpen = (l: Lesson) => owns || !!l.is_free;
  // Only a lesson the student explicitly opened counts as watched (refund rule),
  // so the page never auto-plays one. Admin previews and free samples are not recorded.
  // A notes-only lesson (video not uploaded yet) is not a watched video.
  const hasVideo = (l: Lesson) => !!(l.bunny_video_id || l.youtube_id);
  if (current && owns && !isAdmin && hasVideo(current)) await recordLessonView(user.id, current.id);

  const watched = await getWatchedLessonIds(
    user.id,
    lessons.map((l) => l.id),
  );
  const source = current ? playerSource(current) : null;
  const thumbs = new Map(
    await Promise.all(lessons.map(async (l) => [l.id, await lessonThumbnailUrl(l)] as const)),
  );
  const watermark = [user.email, user.phone].filter(Boolean).join(" · ");
  const nextUp = !current && owns ? released.find((l) => !watched.has(l.id)) : undefined;
  const classStart = formatDateLabel((pkg.metadata?.class_start as string | undefined) ?? undefined);

  return (
    <div className="min-h-screen bg-graphite-950 px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href={sample ? `/courses/${slug}` : "/test-platform"}
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-graphite-300 hover:text-saffron-400"
        >
          <ArrowLeft className="h-4 w-4" /> {sample ? "Course details" : "My Courses"}
        </Link>
        <h1 className="text-2xl font-bold text-white">{pkg.package_name}</h1>
        {sample ? (
          <p className="mt-2 rounded-lg border border-success-500/30 bg-success-500/10 px-3 py-2 text-sm text-success-300">
            Free sample lesson: watch it and download its notes. The other lessons are for enrolled students.
          </p>
        ) : (
          <p className="mt-1 text-sm text-graphite-300">
            {watched.size} / {released.length} lessons watched
          </p>
        )}

        {current && (
          <div className="mt-5">
            {source ? (
              <ProtectedPlayer src={source.src} kind={source.kind} title={current.title} watermark={watermark} />
            ) : !hasVideo(current) ? (
              <p className="rounded-2xl border border-dashed border-saffron-400/40 bg-saffron-400/5 p-6 text-center text-sm text-saffron-200">
                {lessonHasFiles(current)
                  ? "Video coming soon. The notes for this lesson are ready: download them below."
                  : "Video and notes coming soon."}
              </p>
            ) : (
              <p className="rounded-2xl border border-dashed border-graphite-700 p-6 text-center text-sm text-graphite-300">
                This video can&apos;t play right now. Please try again later or contact us on Telegram.
              </p>
            )}
            <h2 className="mt-3 text-lg font-semibold text-white">{current.title}</h2>
            {current.description && (
              <p className="mt-1 whitespace-pre-line text-sm text-graphite-300">{current.description}</p>
            )}
            <LessonFiles lesson={current} kind="notes" label="Notes (PDF):" />
            <LessonFiles lesson={current} kind="slides" label="Slides (PDF):" />
          </div>
        )}

        {nextUp && (
          <Link
            href={`${here}?v=${nextUp.id}`}
            prefetch={false}
            className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-saffron-400/40 bg-saffron-400/10 p-4 hover:bg-saffron-400/15"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-saffron-300">Up next</p>
              <p className="truncate font-semibold text-white">{nextUp.title}</p>
            </div>
            <PlayCircle className="h-8 w-8 flex-shrink-0 text-saffron-400" />
          </Link>
        )}

        {lessons.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-graphite-700 p-6 text-center text-graphite-300">
            {classStart ? `Classes start ${classStart}. ` : ""}Lessons will appear here as they are uploaded.
          </p>
        ) : (
          <>
          {subsetNote(slug) && (
            <p className="mt-8 rounded-xl border border-saffron-400/30 bg-saffron-400/5 px-4 py-3 text-xs leading-relaxed text-graphite-200">
              {subsetNote(slug)}
            </p>
          )}
          {groupLessonsBySection(lessons).map((group) => (
          <section key={group.section ?? "lessons"} className="mt-6">
          {group.section && <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-saffron-300">{group.section}</h2>}
          <ul className="divide-y divide-graphite-800 overflow-hidden rounded-2xl border border-graphite-800 bg-graphite-900/60">
            {group.lessons.map((l) => {
              const i = lessons.indexOf(l);
              const open = isLessonReleased(l) && canOpen(l);
              const isCurrent = current?.id === l.id;
              // The Crash Course video number ("Video 9 …"), so numbering matches the schedule in every course.
              const num = lessonVideoNumber(l.title) ?? i + 1;
              const body = (
                <>
                  <span className="w-6 flex-shrink-0 text-xs text-graphite-300">{num}</span>
                  {hasVideo(l) ? (
                    <VideoThumb src={thumbs.get(l.id) ?? null} label={`Video ${num}`} className="w-24 sm:w-36" />
                  ) : lessonHasFiles(l) ? (
                    <NotesThumb label={`Video ${num}`} className="w-24 sm:w-36" />
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-sm ${isCurrent ? "font-semibold text-saffron-300" : "text-white"}`}>
                      {l.title}
                    </span>
                    {!isLessonReleased(l) && l.release_at ? (
                      <span className="text-xs text-graphite-300">Available {formatDateLabel(l.release_at)}</span>
                    ) : !canOpen(l) ? (
                      <span className="text-xs text-graphite-300">For enrolled students</span>
                    ) : l.is_free && sample ? (
                      <span className="text-xs text-success-300">Free sample</span>
                    ) : !hasVideo(l) ? (
                      <span className="text-xs text-saffron-300">
                        {lessonHasFiles(l) ? "Notes available · video coming soon" : "Coming soon"}
                      </span>
                    ) : null}
                  </span>
                  {!open ? (
                    <Lock className="h-4 w-4 flex-shrink-0 text-graphite-300" />
                  ) : watched.has(l.id) ? (
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-success-400" />
                  ) : (
                    <PlayCircle className="h-4 w-4 flex-shrink-0 text-saffron-400" />
                  )}
                </>
              );
              return (
                <li key={l.id}>
                  {open ? (
                    <Link
                      href={`${here}?v=${l.id}`}
                      prefetch={false}
                      className={`flex items-center gap-3 px-4 py-3 hover:bg-graphite-800/60 ${isCurrent ? "bg-saffron-400/5" : ""}`}
                    >
                      {body}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3 opacity-70">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
          </section>
          ))}
          </>
        )}

        {followsCrashCoursePlan(slug) && (
          <div className="mt-10">
            <CrashCoursePlan viewer={user} lessonsSlug={slug} />
          </div>
        )}
      </div>
    </div>
  );
}

/** Download buttons for one kind of lesson PDF. One slides file alone (the bilingual crash-course slides) is just "Download". */
function LessonFiles({ lesson, kind, label }: { lesson: Lesson; kind: "notes" | "slides"; label: string }) {
  const en = kind === "notes" ? lesson.pdf_en_path : lesson.slides_en_path;
  const hi = kind === "notes" ? lesson.pdf_hi_path : lesson.slides_hi_path;
  if (!en && !hi) return null;
  const single = kind === "slides" && !(en && hi);
  const files = [
    en ? { lang: "en", text: single ? "Download" : "English" } : null,
    hi ? { lang: "hi", text: single ? "Download" : "हिंदी" } : null,
  ].filter((f): f is { lang: string; text: string } => f !== null);
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <span className="text-sm text-graphite-300">{label}</span>
      {files.map((f) => (
        <a
          key={f.lang}
          href={`/api/lessons/${lesson.id}/notes?lang=${f.lang}${kind === "slides" ? "&kind=slides" : ""}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-saffron-400/50 px-3 py-1.5 text-sm font-medium text-saffron-300 hover:bg-saffron-400/10"
        >
          <FileDown className="h-4 w-4" /> {f.text}
        </a>
      ))}
    </div>
  );
}
