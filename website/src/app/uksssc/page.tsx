import type { Metadata } from "next";
import ExamPage from "@/components/ExamPage";
import ExamDetails from "@/components/ExamDetails";
import { UKSSSC_INFO } from "@/lib/examInfo";

export const metadata: Metadata = {
  alternates: { canonical: "/uksssc" },
  title: "UKSSSC Group C 2027: Course, Test Series & Exam Pattern",
  description:
    "UKSSSC Group C (Graduate level, Inter level, Uniformed posts): exam pattern (40 Uttarakhand + 40 GS + 20 Hindi), eligibility, and a course and test series built on 78 UKSSSC papers from 2014 to 2025, with Garhwali-Kumaoni Hindi, PYQ tests and full mocks.",
};

const FINDINGS = [
  "Both 2025 papers: 40 Uttarakhand + 30 GS + 10 reasoning + 20 Hindi.",
  "About 1 in 3 Hindi questions is on Garhwali-Kumaoni words, proverbs and folk forms.",
  "Most repeated Uttarakhand themes: Panch Prayag and rivers, fairs, Nanda Devi, Char Dham, Gorkha, Katyuri and Panwar dynasties, Jaunsar, tribes.",
  "2025 Uttarakhand questions went deep: statements, matching and rare facts, not just one-liners.",
];

export default function UkssscPage() {
  return (
    <ExamPage
      tab="uksssc"
      kicker="UKSSSC Group C · Graduate · Inter · Uniformed"
      title="UKSSSC Group C"
      titleHi="UKSSSC समूह ग"
      intro={
        <>
          One course for the UKSSSC Graduate level (Patwari, Lekhpal, VPDO, Supervisor), Inter level and uniformed posts:
          Uttarakhand in depth, GS, reasoning and General Hindi with Garhwali-Kumaoni.{" "}
          <a href="#about" className="text-saffron-300 underline underline-offset-2">
            Exam pattern, eligibility &amp; notices
          </a>
        </>
      }
      after={<ExamDetails info={UKSSSC_INFO} />}
    >
      <div className="mx-auto max-w-2xl rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5 text-sm leading-relaxed text-graphite-200">
        <p className="font-semibold text-white">What 78 past papers (2014 to 2025) tell us</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {FINDINGS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-graphite-400">Our own count of UKSSSC/UBTER papers. Numbers are approximate.</p>
      </div>
    </ExamPage>
  );
}
