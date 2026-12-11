import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, FileText, Flame, Sparkles, Trophy } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { EXAM_BADGES } from "@/components/ExamCatalog";
import { LOWER_COMPLETE_SLUG, THREE_EXAM_SLUG, FREE_MOCK_TEST_ID, examProducts } from "@/lib/catalog";
import { getPriceInfo } from "@/lib/pricing";
import { formatINR } from "@/lib/format";
import { getActivePackages } from "@/lib/packages";
import { getTest } from "@/lib/tests";
import T from "@/components/T";
import ExamDetails from "@/components/ExamDetails";
import { RO_ARO_INFO } from "@/lib/examInfo";
import { ORG_ID, SITE_URL, breadcrumbJsonLd, faqJsonLd, ldJson } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/lower-pcs" },
  title: "UKPSC Lower PCS & RO/ARO 2026-27 Course, Test Series and Free Mock",
  description:
    "UKPSC Lower PCS (27 Dec 2026) and RO/ARO prelims, same syllabus: 65+ video lessons with PDF notes, 67 tests with 10 full-length mocks, CSAT classes and 12 CSAT sectionals, and a free 150-question mock. By Bhanu Joshi, UKPSC Rank 9.",
  keywords: [
    "UKPSC Lower PCS course",
    "Lower PCS test series",
    "UKPSC RO ARO course",
    "Lower PCS mock test",
    "Uttarakhand Lower PCS online coaching",
    "लोअर पीसीएस टेस्ट सीरीज़",
  ],
};

const FAQS = [
  {
    q: "Is one course enough for both Lower PCS and RO/ARO?",
    a: "Yes. The RO/ARO prelims has the same pattern and syllabus as Lower PCS: 150 questions in 2 hours, 100 General Studies and 50 General Aptitude. Everything here stays valid till 30 June 2027.",
  },
  {
    q: "What is in the Lower PCS + RO/ARO Complete course?",
    a: "65+ video lessons with PDF notes, 67 tests including 10 full-length mocks, CSAT classes, 12 CSAT sectional tests and 3 essay classes for the RO/ARO mains, valid till 30 June 2027.",
  },
  {
    q: "Is there a free Lower PCS mock test?",
    a: "Yes. A 150-question, 2-hour mock on the exact Lower PCS pattern, with explanations in English and Hindi, is free for every registered student.",
  },
  {
    q: "Who teaches the course?",
    a: "Bhanu Joshi, UKPSC Rank 9, who cleared 7 UKPSC Mains and 5 interviews and wrote the book Uttarakhand Decoded.",
  },
];


export default async function LowerPcsPage() {
  const [all, paper] = await Promise.all([getActivePackages(), getTest(FREE_MOCK_TEST_ID).catch(() => null)]);
  const products = examProducts(all, "lower");
  const complete = products.find((p) => p.slug === LOWER_COMPLETE_SLUG);
  const others = products.filter((p) => p !== complete);
  const paperReady = !!paper && paper.question_ids.length > 0;
  // Early-bird offers running now (founding price in the database, phase 47).
  const earlyBird = [
    [LOWER_COMPLETE_SLUG, "Lower PCS + RO/ARO Complete"],
    [THREE_EXAM_SLUG, "3-Exam Complete (+ TRI)"],
  ].flatMap(([slug, name]) => {
    const p = all.find((x) => x.slug === slug);
    if (!p) return [];
    const info = getPriceInfo(p);
    if (!info.isFounding || !info.regularPrice || info.regularPrice <= info.amount || !info.foundingEndsAt) return [];
    const ends = new Date(info.foundingEndsAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
    return [{ slug, name, price: formatINR(info.amount), was: formatINR(info.regularPrice), ends }];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd([{ name: "Lower PCS & RO/ARO", path: "/lower-pcs" }]),
      faqJsonLd(FAQS),
      {
        "@type": "ItemList",
        name: "UKPSC Lower PCS & RO/ARO courses",
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: p.package_name,
            description: p.description ?? p.package_name,
            url: `${SITE_URL}/courses/${p.slug}`,
            provider: { "@id": ORG_ID },
            offers: { "@type": "Offer", price: getPriceInfo(p).amount, priceCurrency: "INR", category: "Paid" },
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-graphite-950 px-4 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <div className="container-custom mx-auto space-y-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-400">UKPSC Lower PCS 2026 · RO/ARO 2027</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">UKPSC Lower PCS &amp; RO/ARO</h1>
          <p className="mt-2 font-display text-xl font-semibold text-saffron-300 sm:text-2xl">एक course, दो exams</p>
          <div className="mx-auto mt-4 flex max-w-2xl flex-col items-center gap-2 text-sm text-graphite-200 sm:flex-row sm:justify-center sm:gap-5">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-saffron-400" /> Lower PCS Prelims: Sun 27 Dec 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-saffron-400" /> RO/ARO Prelims: 30 May 2027 (tentative)
            </span>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-graphite-300">
            <T
              en="RO/ARO Prelims has the same pattern and syllabus as Lower PCS: 150 questions in 2 hours, 100 General Studies + 50 General Aptitude. Everything here stays valid till 30 June 2027, so one course covers both."
              hi="RO/ARO प्रीलिम्स का पैटर्न और सिलेबस लोअर PCS जैसा ही है: 2 घंटे में 150 प्रश्न, 100 सामान्य अध्ययन + 50 सामान्य बुद्धि। यहाँ सब कुछ 30 जून 2027 तक मान्य है, इसलिए एक कोर्स से दोनों परीक्षाएँ।"
            />
          </p>
          <p className="mt-2 text-sm">
            <a href="#ro-aro-exam" className="text-saffron-300 underline underline-offset-2">
              <T en="RO/ARO exam pattern, eligibility & syllabus" hi="RO/ARO परीक्षा पैटर्न, पात्रता और पाठ्यक्रम" />
            </a>
          </p>
        </div>

        {earlyBird.length > 0 && (
          <section className="web-only rounded-2xl border border-saffron-400/60 bg-gradient-to-r from-saffron-400/15 to-transparent p-4 sm:p-5">
            <p className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Flame className="h-5 w-5 flex-shrink-0 text-saffron-400" aria-hidden />
              <T en={<>Early bird offer · till {earlyBird[0].ends}</>} hi={<>अर्ली बर्ड ऑफर · {earlyBird[0].ends} तक</>} />
            </p>
            <ul className="mt-2 space-y-1 text-sm text-graphite-200">
              {earlyBird.map((o) => (
                <li key={o.slug}>
                  <Link href={`/courses/${o.slug}`} className="hover:underline">
                    {o.name}: <span className="font-bold text-saffron-300">{o.price}</span>{" "}
                    <span className="text-graphite-400 line-through">{o.was}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-graphite-300">
              <T en="Join early: the price goes up after the offer ends." hi="जल्दी जुड़ें: ऑफर खत्म होने के बाद कीमत बढ़ जाएगी।" />
            </p>
          </section>
        )}

        {complete && (
          <CourseCard pkg={complete} size="lg" wide badge={EXAM_BADGES[LOWER_COMPLETE_SLUG]} />
        )}

        <Link
          href="/lower-pcs/full-length-tests"
          className="web-only flex items-center justify-between gap-3 rounded-2xl border border-saffron-400/50 bg-saffron-400/10 p-4 hover:bg-saffron-400/15 sm:p-5"
        >
          <span>
            <span className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Trophy className="h-5 w-5 flex-shrink-0 text-saffron-400" aria-hidden />
              <T en="10 Full Length Tests: one a day, live rank list" hi="10 फुल लेंथ टेस्ट: रोज़ एक, लाइव रैंक लिस्ट" />
            </span>
            <span className="mt-1 block text-sm text-graphite-300">
              <T
                en="Built on the latest pattern (Lower PCS 2025 + Upper PCS 2026 papers). FLT 1 opens 10 Dec, FLT 10 on 19 Dec. See your rank among all students. Timetable and toppers →"
                hi="नवीनतम पैटर्न (लोअर PCS 2025 + अपर PCS 2026 पेपर) पर आधारित। FLT 1 10 दिसंबर को, FLT 10 19 दिसंबर को। सभी छात्रों में अपनी रैंक देखें। समय सारणी और टॉपर्स →"
              />
            </span>
          </span>
          <ArrowRight className="h-5 w-5 flex-shrink-0 text-saffron-400" aria-hidden />
        </Link>

        {others.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {others.map((pkg) => (
              <CourseCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        )}

        {products.length === 0 && (
          <p className="rounded-2xl border border-dashed border-graphite-700 p-8 text-center text-sm text-graphite-300">
            The Lower PCS courses are being set up. Please check again in a few minutes.
          </p>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-saffron-400/30 bg-saffron-400/5 p-5">
            <p className="flex items-center gap-2 font-semibold text-white">
              <FileText className="h-5 w-5 text-saffron-400" /> Free Lower PCS Mock Test
            </p>
            <p className="mt-1.5 text-sm text-graphite-300">
              150 questions, 2 hours, on the exact Lower PCS pattern, with explanations in English and Hindi. Free for every registered student.
            </p>
            {paperReady ? (
              <Link
                href={`/test-platform/tests/${FREE_MOCK_TEST_ID}`}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-saffron-400 px-4 py-2 text-sm font-bold text-graphite-900 hover:bg-saffron-300"
              >
                Attempt free <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <p className="mt-3 inline-block rounded-full bg-saffron-400/10 px-3 py-1 text-xs font-semibold text-saffron-300">Coming soon</p>
            )}
          </section>

          <section className="web-only rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5">
            <p className="flex items-center gap-2 font-semibold text-white">
              <Sparkles className="h-5 w-5 text-saffron-400" /> Already bought an Upper PCS course?
            </p>
            <p className="mt-1.5 text-sm text-graphite-300">
              If you have the Upper PCS Complete Prelims Pack or Premium Test Series, you already have the GS videos and most
              tests. Add only what Lower PCS needs extra:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-graphite-200">
              <li>
                <Link href="/courses/lower-pcs-topics-pack" className="text-saffron-300 underline underline-offset-2">
                  Lower PCS Special Topics Pack
                </Link>{" "}
                at ₹999 for you: 10 Full Length Tests, CSAT classes &amp; tests, CA 2026 videos, land revenue &amp; computer
                (the price shows at checkout when you are logged in)
              </li>
              <li>
                <Link href="/courses/tri-addon" className="text-saffron-300 underline underline-offset-2">
                  TRI Add-on
                </Link>{" "}
                (₹599) if you are also writing TRI
              </li>
            </ul>
          </section>
        </div>

        <section aria-label="Free exam guides" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { href: "/ukpsc-lower-pcs-2026", en: "Lower PCS 2026: posts, syllabus, pattern", hi: "लोअर पीसीएस 2026 गाइड" },
            { href: "/ukpsc-ro-aro", en: "RO/ARO: pattern and syllabus", hi: "RO/ARO गाइड" },
            { href: "/ukpsc-previous-year-papers", en: "Previous year papers", hi: "पिछले वर्ष के प्रश्नपत्र" },
          ].map((g) => (
            <Link key={g.href} href={g.href} className="rounded-2xl border border-graphite-800 p-4 hover:border-saffron-400/50">
              <span className="block text-sm font-semibold text-white">{g.en}</span>
              <span lang="hi" className="block text-xs text-graphite-300">
                {g.hi}
              </span>
            </Link>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">Questions students ask</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-xl border border-graphite-800 bg-graphite-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-white">{f.q}</summary>
              <p className="mt-2 text-sm text-graphite-300">{f.a}</p>
            </details>
          ))}
        </section>

        <ExamDetails info={RO_ARO_INFO} />

        <Link
          href="/tri"
          className="flex items-center justify-between gap-3 rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5 hover:border-saffron-400/50"
        >
          <span>
            <span className="block font-semibold text-white">Also writing TRI (25 April 2027, tentative)?</span>
            <span className="text-sm text-graphite-300">The 3-Exam Complete adds the TRI-only GS topics and 3 TRI Full Length Tests.</span>
          </span>
          <ArrowRight className="h-5 w-5 flex-shrink-0 text-saffron-400" />
        </Link>
      </div>
    </div>
  );
}
