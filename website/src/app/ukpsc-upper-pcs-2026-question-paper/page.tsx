import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { BadgeCheck, BookOpen, CalendarDays, CircleAlert, KeyRound } from "lucide-react";
import { OPTION_LETTERS, getPastPaper, type PaperQuestion } from "@/lib/pastPaper";
import { OG_IMAGE, ORG_ID, PERSON_ID, SITE_URL, breadcrumbJsonLd, ldJson } from "@/lib/seo";

/**
 * UKPSC Upper PCS Prelims 2026 (29 Nov 2026), GS Paper I, Series B: all 150
 * questions with our answer key, explanations, provisional flags and which
 * questions came from our material. Data: app_settings "paper:upper-pcs-2026"
 * (see src/lib/pastPaper.ts). Coverage was counted on 30 Nov 2026 and only
 * where the answer fact itself is in our material, so the counts are lower
 * limits ("at least"); never round them up.
 */

const PATH = "/ukpsc-upper-pcs-2026-question-paper";
// From the 30 Nov 2026 coverage check (paper-analysis-2026/coverage-report.md).
const UK_TOTAL = 54;
const UK_COVERED = 39;

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "UKPSC Upper PCS 2026 Question Paper with Answer Key (Series B)",
  description:
    "UKPSC Upper PCS Prelims 2026 (29 Nov) GS Paper 1, all 150 questions with answer key and explanations in English, and which questions came from our test series, book and notes.",
  keywords: [
    "UKPSC Upper PCS 2026 question paper",
    "UKPSC PCS 2026 answer key",
    "UKPSC prelims 2026 paper solution",
    "UKPSC Upper PCS 29 November 2026",
    "Uttarakhand PCS question paper 2026",
    "यूकेपीएससी अपर पीसीएस 2026 प्रश्न पत्र",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    images: [OG_IMAGE],
    title: "UKPSC Upper PCS 2026 Question Paper + Answer Key",
    description: "All 150 questions (Series B) with answers, explanations and what came from our material.",
    url: PATH,
    type: "article",
  },
};

function QuestionBody({ q }: { q: PaperQuestion }) {
  if (q.ar) {
    return (
      <div className="space-y-1">
        <p>
          <strong className="text-white">Assertion (A):</strong> {q.A}
        </p>
        <p>
          <strong className="text-white">Reason (R):</strong> {q.R}
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {q.q && <p className="text-white">{q.q}</p>}
      {q.st && (
        <ol className={q.nolabel ? "space-y-1" : "list-decimal space-y-1 pl-5"}>
          {q.st.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      )}
      {q.m && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-graphite-400">
                <th className="py-1 pr-3 font-semibold">List-I ({q.m.h[0]})</th>
                <th className="py-1 font-semibold">List-II ({q.m.h[1]})</th>
              </tr>
            </thead>
            <tbody>
              {q.m.a.map((row, i) => (
                <tr key={i} className="align-top">
                  <td className="py-1 pr-3">
                    {String.fromCharCode(65 + i)}. {row}
                  </td>
                  <td className="py-1">
                    {i + 1}. {q.m!.b[i]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function optionText(q: PaperQuestion, i: number): string {
  if (q.c) return q.c[i].map((v, j) => `${String.fromCharCode(65 + j)}-${v}`).join(", ");
  return q.o?.[i] ?? "";
}

export default async function UpperPcs2026PaperPage() {
  const paper = await getPastPaper("upper-pcs-2026");
  if (!paper) notFound();
  const qs = paper.questions;
  const covered = qs.filter((q) => q.cov);
  const direct = covered.filter((q) => q.cov!.t === "direct").length;
  const provisional = qs.filter((q) => q.w).length;
  const official = paper.keyStatus.startsWith("official");

  const url = `${SITE_URL}${PATH}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "UKPSC Upper PCS Prelims 2026 Question Paper with Answer Key",
        inLanguage: ["en-IN", "hi-IN"],
        dateModified: paper.checked,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": ORG_ID },
        author: { "@id": PERSON_ID },
      },
      breadcrumbJsonLd([{ name: "Upper PCS 2026 question paper", path: PATH }]),
    ],
  };

  return (
    <div className="bg-graphite-950 px-4 py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <article className="container-custom mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-xs text-graphite-400">
          <Link href="/" className="hover:text-saffron-400">
            Home
          </Link>{" "}
          / <span className="text-graphite-300">Upper PCS 2026 question paper</span>
        </nav>

        <header className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-400">
            29 November 2026 · GS Paper I · Series {paper.series}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            UKPSC Upper PCS 2026 Question Paper with Answer Key
          </h1>
          <p lang="hi" className="mt-1 font-display text-xl font-semibold text-saffron-300 sm:text-2xl">
            UKPSC अपर पीसीएस 2026 प्रश्न पत्र, उत्तर कुंजी सहित
          </p>
          <p className="mt-4 text-base leading-relaxed text-graphite-200">
            All {qs.length} questions of the Upper PCS Prelims General Studies paper, with our answer, a short explanation, and a
            tag on every question that came from our test series, book or course notes.
          </p>
          <p lang="hi" className="mt-2 text-base leading-relaxed text-graphite-300">
            अपर पीसीएस प्रारंभिक परीक्षा के सामान्य अध्ययन के सभी {qs.length} प्रश्न, हमारे उत्तर और संक्षिप्त व्याख्या के साथ। जो
            प्रश्न हमारी टेस्ट सीरीज़, पुस्तक या कोर्स नोट्स से आए, उन पर अलग निशान है।
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-graphite-400">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden /> Checked {new Date(paper.checked).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </span>
            <Link href="/bhanu-joshi" className="inline-flex items-center gap-1 hover:text-saffron-400">
              <BadgeCheck className="h-3.5 w-3.5 text-saffron-400" aria-hidden /> By Bhanu Joshi, UKPSC Rank 9
            </Link>
          </p>
        </header>

        <section aria-label="From our material" className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-saffron-400/40 bg-graphite-900/60 p-4">
            <p className="font-display text-3xl font-bold text-saffron-300">{covered.length}+</p>
            <p className="mt-1 text-sm text-graphite-200">
              of {qs.length} questions came from our material ({direct} directly)
            </p>
            <p lang="hi" className="text-xs text-graphite-400">
              {qs.length} में से कम से कम {covered.length} प्रश्न हमारी सामग्री से
            </p>
          </div>
          <div className="rounded-2xl border border-graphite-800 bg-graphite-900/60 p-4">
            <p className="font-display text-3xl font-bold text-white">
              {UK_COVERED}/{UK_TOTAL}
            </p>
            <p className="mt-1 text-sm text-graphite-200">Uttarakhand questions covered by our test series, book and notes</p>
            <p lang="hi" className="text-xs text-graphite-400">
              उत्तराखंड के {UK_TOTAL} में से {UK_COVERED} प्रश्न
            </p>
          </div>
          <div className="rounded-2xl border border-graphite-800 bg-graphite-900/60 p-4">
            <p className="font-display text-3xl font-bold text-white">{provisional}</p>
            <p className="mt-1 text-sm text-graphite-200">answers marked provisional, with the reason shown</p>
            <p lang="hi" className="text-xs text-graphite-400">
              अनंतिम उत्तर, कारण सहित
            </p>
          </div>
        </section>

        <div className="mt-4 space-y-2 rounded-2xl border border-graphite-800 p-4 text-sm text-graphite-300">
          <p>
            <strong className="text-white">How we counted:</strong> a question counts only if the fact that gives its answer is in
            our material (&ldquo;direct&rdquo;) or our material lets you cut the wrong options (&ldquo;helped&rdquo;). Some of our
            notes and mocks are still being checked, so these are lower limits.
          </p>
          <p>
            <strong className="text-white">About the key:</strong>{" "}
            {official
              ? "Our answers have been matched with UKPSC's official key."
              : "This is our own key. UKPSC published its provisional key on 2 December 2026 (objections till 8 December); the final key is awaited. Where an answer can be argued, we mark it provisional and say why. Go by the Commission's key on psc.uk.gov.in."}
          </p>
          <p>
            <Link href="/answer-key" className="inline-flex items-center gap-1 text-saffron-300 underline">
              <KeyRound className="h-4 w-4" aria-hidden /> Check your score with the calculator
            </Link>
          </p>
        </div>

        <ol className="mt-8 space-y-4">
          {qs.map((q) => {
            const ans = OPTION_LETTERS.indexOf(q.a as (typeof OPTION_LETTERS)[number]);
            return (
              <li key={q.n} id={`q${q.n}`} className="rounded-2xl border border-graphite-800 bg-graphite-900/40 p-4 text-sm text-graphite-200">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-display text-base font-bold text-white">Q{q.n}</span>
                  {q.cov && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden />
                      {q.cov.t === "direct" ? "From our material" : "Our material helped"}: {q.cov.where}
                    </span>
                  )}
                  {q.w && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-300">
                      <CircleAlert className="h-3.5 w-3.5" aria-hidden /> Provisional
                    </span>
                  )}
                </div>
                <QuestionBody q={q} />
                <ol className="mt-3 space-y-1">
                  {OPTION_LETTERS.map((l, i) => (
                    <li
                      key={l}
                      className={
                        i === ans ? "rounded-lg bg-saffron-400/15 px-2 py-1 font-semibold text-saffron-200" : "px-2 py-1"
                      }
                    >
                      ({l}) {optionText(q, i)}
                      {i === ans && " ✓"}
                    </li>
                  ))}
                </ol>
                {(q.x || q.w) && (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-xs font-semibold text-saffron-300">Explanation</summary>
                    {q.x && <p className="mt-2 leading-relaxed">{q.x}</p>}
                    {q.w && (
                      <p className="mt-2 leading-relaxed text-amber-200">
                        <strong>Why provisional:</strong> {q.w}
                      </p>
                    )}
                  </details>
                )}
              </li>
            );
          })}
        </ol>

        <section className="mt-10 rounded-2xl border border-saffron-400/40 bg-graphite-900/60 p-5">
          <h2 className="font-display text-xl font-bold text-white">Preparing for Upper PCS 2027 or Lower PCS?</h2>
          <p className="mt-2 text-sm text-graphite-200">
            The same test series, book and notes that covered these questions are in our courses. Made by Bhanu Joshi, UKPSC Rank 9.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <Link href="/upper-pcs" className="rounded-xl bg-saffron-400 px-4 py-2 font-semibold text-graphite-950">
              Upper PCS courses
            </Link>
            <Link href="/lower-pcs" className="rounded-xl border border-graphite-700 px-4 py-2 font-semibold text-white">
              Lower PCS course
            </Link>
            <Link href="/buy-book" className="rounded-xl border border-graphite-700 px-4 py-2 font-semibold text-white">
              Uttarakhand Decoded book
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
