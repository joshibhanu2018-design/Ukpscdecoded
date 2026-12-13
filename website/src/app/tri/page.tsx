import type { Metadata } from "next";
import Link from "@/components/Link";
import ExamPage from "@/components/ExamPage";
import ExamDetails from "@/components/ExamDetails";
import { TRI_INFO } from "@/lib/examInfo";
import { TRI_FLT_SERIES, getFltTests, getRankList, rankListHref } from "@/lib/liveMock";

// The TRI Full Length Tests box reads the live rank lists; refresh every 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/tri" },
  title: "TRI (Tax & Revenue Inspector) 2027",
  description:
    "UKPSC Tax & Revenue Inspector exam, 25 April 2027 (tentative): exam pattern (300 marks, General Hindi + GS & Uttarakhand GK), eligibility and pay. The TRI Add-on covers the GS topics beyond Lower PCS (urbanization, agriculture, statistics & graphs, environment, sports) with 3 TRI Full Length Tests (200 questions each) and live rank lists.",
};

export default async function TriPage() {
  const tests = await getFltTests(TRI_FLT_SERIES);
  const rows = await Promise.all(tests.map(async (test) => ({ test, ranks: await getRankList(test) })));
  return (
    <ExamPage
      tab="tri"
      kicker="UKPSC TRI · 25 April 2027 (tentative)"
      title="Tax & Revenue Inspector (TRI)"
      intro={
        <>
          Most of TRI General Studies is the Lower PCS syllabus. The <strong className="text-white">TRI Add-on</strong> adds
          only what Lower PCS doesn&apos;t cover, plus 3 TRI Full Length Tests (200 questions, 3 hours, like the real GS paper). General Hindi is not included.{" "}
          <a href="#tri-exam" className="text-saffron-300 underline underline-offset-2">
            Exam pattern, eligibility &amp; syllabus
          </a>{" "}
          ·{" "}
          <Link href="/ukpsc-tri" className="text-saffron-300 underline underline-offset-2">
            Full TRI exam guide (Hindi + English)
          </Link>
        </>
      }
      after={<ExamDetails info={TRI_INFO} />}
    >
      <div className="mx-auto max-w-2xl rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5 text-sm leading-relaxed text-graphite-200">
        <p className="font-semibold text-white">Which one do I need?</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            Preparing for Lower PCS too: take the <strong className="text-white">3-Exam Complete</strong> (Lower PCS + RO/ARO + TRI).
          </li>
          <li>
            Already have the{" "}
            <Link href="/lower-pcs" className="text-saffron-300 underline underline-offset-2">
              Lower PCS course
            </Link>{" "}
            or an Upper PCS course: the TRI Add-on alone is enough.
          </li>
        </ul>
      </div>
      {rows.length > 0 && (
        <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5 text-sm text-graphite-200">
          <p className="font-semibold text-white">TRI Full Length Tests: live rank lists</p>
          <p className="mt-1 text-graphite-300">
            200 questions, 3 hours, 1/4 negative marking, on the GS paper pattern (no General Hindi). Your first attempt
            enters the rank list; retests are practice.
          </p>
          <ul className="mt-3 divide-y divide-graphite-800">
            {rows.map(({ test, ranks }) => (
              <li key={test.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <span className="text-white">{test.test_name}</span>
                <span className="flex items-center gap-3">
                  <span className="text-xs text-graphite-300">
                    {ranks.length > 0 ? `${ranks.length} ranked · top ${ranks[0].score}/${ranks[0].totalMarks}` : "No ranks yet"}
                  </span>
                  <Link href={rankListHref(test.id)} className="text-xs font-semibold text-saffron-300 hover:underline">
                    Rank list
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ExamPage>
  );
}
