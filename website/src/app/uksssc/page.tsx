import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/Link";
import { ArrowRight, Check, ClipboardList, FileText, PlayCircle } from "lucide-react";
import T from "@/components/T";
import SiteLangToggle from "@/components/SiteLangToggle";
import FreeSampleLessons, { getSampleLessons } from "@/components/FreeSampleLessons";
import { formatINR, getActivePackages, isOnSale, type Package } from "@/lib/packages";
import { getPriceInfo } from "@/lib/pricing";

export const metadata: Metadata = {
  alternates: { canonical: "/uksssc" },
  title: "UKSSSC Group C 2027: Course, Test Series & Exam Pattern",
  description:
    "UKSSSC Group C (Graduate level, Inter level, Uniformed posts): exam pattern (40 Uttarakhand + 40 GS + 20 Hindi), eligibility, and a course and test series built on 78 UKSSSC papers from 2014 to 2025, with Garhwali-Kumaoni Hindi, PYQ papers and full mocks.",
};

/** Section ids, in page order: the in-page menu links to them. */
const SECTIONS = [
  { id: "courses", en: "Courses", hi: "कोर्स" },
  { id: "tests", en: "68 Tests", hi: "68 टेस्ट" },
  { id: "free", en: "Free videos", hi: "फ्री वीडियो" },
  { id: "about", en: "Exam pattern", hi: "परीक्षा पैटर्न" },
  { id: "faq", en: "FAQ", hi: "सवाल-जवाब" },
];

/** What the UKSSSC Complete Course opens (schema-phase58, -60, -61). */
const COMPLETE_ITEMS: [string, string][] = [
  ["Uttarakhand video lessons with notes", "उत्तराखंड के वीडियो लेक्चर, नोट्स के साथ"],
  ["India GS video lessons with notes (history, polity, geography, economy, science)", "भारत GS के वीडियो लेक्चर, नोट्स के साथ (इतिहास, राजव्यवस्था, भूगोल, अर्थव्यवस्था, विज्ञान)"],
  ["Reasoning (CSAT) classes for the 10 reasoning questions", "10 रीज़निंग प्रश्नों के लिए रीज़निंग (CSAT) क्लास"],
  ["5 General Hindi classes, with Garhwali-Kumaoni", "5 सामान्य हिंदी क्लास, गढ़वाली-कुमाऊँनी सहित"],
  ["Current affairs, land revenue and computer classes", "करेंट अफेयर्स, भूमि राजस्व और कंप्यूटर क्लास"],
  ["Uttarakhand special classes (most repeated themes)", "उत्तराखंड स्पेशल क्लास (सबसे ज़्यादा पूछे गए टॉपिक)"],
  ["The full UKSSSC Test Series: all 68 tests", "पूरी UKSSSC टेस्ट सीरीज़: सभी 68 टेस्ट"],
];

/** uksssc-tests by kind (test_order 1-68). */
const TEST_GROUPS: { n: number; en: string; hi: string; noteEn: string; noteHi: string }[] = [
  { n: 10, en: "Full Mocks", hi: "फुल मॉक टेस्ट", noteEn: "100 Q, 2 h, 2025 pattern: 40 UK + 30 GS + 10 reasoning + 20 Hindi", noteHi: "100 प्रश्न, 2 घंटे, 2025 पैटर्न: 40 उत्तराखंड + 30 GS + 10 रीज़निंग + 20 हिंदी" },
  { n: 10, en: "PYQ Papers", hi: "पिछले वर्षों के पेपर (PYQ)", noteEn: "Real UKSSSC papers 2021-2025 (Graduate, Inter, VPDO, Patwari and more), answers checked by us", noteHi: "UKSSSC के असली पेपर 2021-2025 (स्नातक, इंटर, VPDO, पटवारी आदि), उत्तर हमारे द्वारा जाँचे गए" },
  { n: 8, en: "GS Tests", hi: "सामान्य अध्ययन (GS) टेस्ट", noteEn: "History, polity, geography, economy, science & computer, environment, 2 mixed", noteHi: "इतिहास, राजव्यवस्था, भूगोल, अर्थव्यवस्था, विज्ञान व कंप्यूटर, पर्यावरण, 2 मिश्रित" },
  { n: 6, en: "Hindi Tests", hi: "हिंदी टेस्ट", noteEn: "Grammar, vocabulary, literature, Garhwali-Kumaoni words, muhavare-lokoktiyan", noteHi: "व्याकरण, शब्द भंडार, साहित्य, गढ़वाली-कुमाऊँनी शब्द, मुहावरे-लोकोक्तियाँ" },
  { n: 16, en: "Uttarakhand Tests", hi: "उत्तराखंड टेस्ट", noteEn: "Chapter-wise: history, geography, polity, culture, economy, current affairs", noteHi: "अध्यायवार: इतिहास, भूगोल, राजव्यवस्था, संस्कृति, अर्थव्यवस्था, करेंट अफेयर्स" },
  { n: 10, en: "Reasoning Tests", hi: "रीज़निंग टेस्ट", noteEn: "Series, coding, blood relations, ranking, arithmetic and 2 full aptitude tests", noteHi: "श्रृंखला, कोडिंग, रक्त संबंध, क्रम, अंकगणित और 2 पूर्ण एप्टीट्यूड टेस्ट" },
  { n: 8, en: "Current Affairs Tests", hi: "करेंट अफेयर्स टेस्ट", noteEn: "National, economy, science, environment, sports, 2025-2026 revision, Uttarakhand CA", noteHi: "राष्ट्रीय, अर्थव्यवस्था, विज्ञान, पर्यावरण, खेल, 2025-2026 रिवीजन, उत्तराखंड करेंट अफेयर्स" },
];

const FINDINGS: [string, string][] = [
  ["Both 2025 papers: 40 Uttarakhand + 30 GS + 10 reasoning + 20 Hindi.", "2025 के दोनों पेपर: 40 उत्तराखंड + 30 GS + 10 रीज़निंग + 20 हिंदी।"],
  ["About 1 in 3 Hindi questions is on Garhwali-Kumaoni words, proverbs and folk forms.", "हिंदी के लगभग हर 3 में से 1 प्रश्न गढ़वाली-कुमाऊँनी शब्दों, लोकोक्तियों और लोक विधाओं पर।"],
  ["Most repeated Uttarakhand themes: Panch Prayag and rivers, fairs, Nanda Devi, Char Dham, Gorkha, Katyuri and Panwar dynasties, Jaunsar, tribes.", "उत्तराखंड के सबसे ज़्यादा दोहराए गए टॉपिक: पंच प्रयाग और नदियाँ, मेले, नंदा देवी, चार धाम, गोरखा, कत्यूरी और पंवार वंश, जौनसार, जनजातियाँ।"],
  ["2025 Uttarakhand questions went deep: statements, matching and rare facts, not just one-liners.", "2025 में उत्तराखंड के प्रश्न गहरे थे: कथन, सुमेलन और कम सुने तथ्य, सिर्फ वन-लाइनर नहीं।"],
];

const FAQ: { qEn: string; qHi: string; aEn: string; aHi: string }[] = [
  {
    qEn: "Which UKSSSC exams is this for?",
    qHi: "यह किन UKSSSC परीक्षाओं के लिए है?",
    aEn: "Graduate level (Patwari, Lekhpal, VPDO, Supervisor), Inter level (Junior Assistant, Computer Operator and more) and the written paper of uniformed posts. All have the same Uttarakhand, GS and Hindi base.",
    aHi: "स्नातक स्तर (पटवारी, लेखपाल, VPDO, सुपरवाइज़र), इंटर स्तर (कनिष्ठ सहायक, कंप्यूटर ऑपरेटर आदि) और वर्दीधारी पदों की लिखित परीक्षा। सबका आधार एक ही है: उत्तराखंड, GS और हिंदी।",
  },
  {
    qEn: "Complete Course or Test Series: which one should I buy?",
    qHi: "कम्प्लीट कोर्स लूँ या टेस्ट सीरीज़?",
    aEn: "Starting preparation or weak in Uttarakhand / Hindi: the Complete Course (videos + notes + all 68 tests). Already prepared and want practice: the Test Series.",
    aHi: "तैयारी शुरू कर रहे हैं या उत्तराखंड / हिंदी कमज़ोर है: कम्प्लीट कोर्स (वीडियो + नोट्स + सभी 68 टेस्ट)। तैयारी हो चुकी है और सिर्फ अभ्यास चाहिए: टेस्ट सीरीज़।",
  },
  {
    qEn: "Are the notes in Hindi?",
    qHi: "क्या नोट्स हिंदी में हैं?",
    aEn: "Yes. Lessons come with Hindi and English PDF notes, and the Hindi classes are fully in Hindi.",
    aHi: "हाँ। लेक्चर के साथ हिंदी और अंग्रेज़ी दोनों में PDF नोट्स हैं, और हिंदी क्लास पूरी तरह हिंदी में हैं।",
  },
  {
    qEn: "Are all 68 tests ready?",
    qHi: "क्या सभी 68 टेस्ट तैयार हैं?",
    aEn: "Yes, all 68 tests are live the day you buy. Take them in any order, as many times as you like.",
    aHi: "हाँ, खरीदते ही सभी 68 टेस्ट खुल जाते हैं। किसी भी क्रम में, जितनी बार चाहें दें।",
  },
  {
    qEn: "How long is my access?",
    qHi: "एक्सेस कब तक रहेगा?",
    aEn: "Until 30 June 2027, on phone and computer.",
    aHi: "30 जून 2027 तक, मोबाइल और कंप्यूटर दोनों पर।",
  },
];

function Section({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32">
      <h2 className="mb-4 font-display text-xl font-bold text-white sm:text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function BuyCard({
  pkg,
  featured,
  title,
  sub,
  items,
}: {
  pkg: Package;
  featured?: boolean;
  title: ReactNode;
  sub: ReactNode;
  items: [string, string][];
}) {
  const price = getPriceInfo(pkg).amount;
  const buyable = isOnSale(pkg);
  return (
    <div
      className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${
        featured ? "border-saffron-400/70 bg-saffron-400/5" : "border-graphite-800 bg-graphite-900/60"
      }`}
    >
      {featured && (
        <span className="mb-3 self-start rounded-full bg-saffron-400 px-2.5 py-0.5 text-[11px] font-bold text-graphite-950">
          <T en="Most complete" hi="सबसे पूरा" />
        </span>
      )}
      <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-graphite-300">{sub}</p>
      <p className="mt-4 font-display text-3xl font-bold text-white">{formatINR(price)}</p>
      <p className="text-xs text-graphite-400">
        <T en="One payment · access till 30 June 2027" hi="एक बार भुगतान · 30 जून 2027 तक" />
      </p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-graphite-200">
        {items.map(([en, hi]) => (
          <li key={en} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-saffron-400" />
            <T en={en} hi={hi} />
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-col gap-2">
        {buyable && (
          <Link
            href={`/checkout/${pkg.slug}`}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-saffron-400 px-4 text-sm font-bold text-graphite-950 hover:bg-saffron-300"
          >
            <T en="Buy Now" hi="अभी खरीदें" /> · {formatINR(price)}
          </Link>
        )}
        <Link
          href={`/courses/${pkg.slug}`}
          className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-graphite-700 px-4 text-sm text-graphite-200 hover:border-saffron-400 hover:text-saffron-300"
        >
          <T en="See full details" hi="पूरी जानकारी देखें" /> <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default async function UkssscPage() {
  const [packages, samples] = await Promise.all([getActivePackages(), getSampleLessons(["uksssc-hindi-classes"])]);
  const bySlug = (slug: string) => packages.find((p) => p.slug === slug);
  const complete = bySlug("uksssc-complete");
  const testSeries = bySlug("uksssc-test-series");
  const hindiPack = bySlug("general-hindi-pack");
  const mainBuy = complete ?? testSeries;

  return (
    <div className="bg-graphite-950">
      {/* Header */}
      <div className="px-4 pb-8 pt-10 sm:pt-14">
        <div className="container-custom mx-auto max-w-4xl text-center">
          <div className="mb-4 flex justify-center">
            <SiteLangToggle />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-400">
            <T en="UKSSSC Group C · Graduate · Inter · Uniformed" hi="UKSSSC समूह ग · स्नातक · इंटर · वर्दीधारी" />
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            <T en="UKSSSC Group C: Course & Test Series" hi="UKSSSC समूह ग: कोर्स और टेस्ट सीरीज़" />
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-graphite-300 sm:text-base">
            <T
              en="Built on 78 UKSSSC papers (2014-2025): Uttarakhand in depth, GS, reasoning and General Hindi with Garhwali-Kumaoni."
              hi="UKSSSC के 78 पेपरों (2014-2025) पर आधारित: उत्तराखंड गहराई से, GS, रीज़निंग और गढ़वाली-कुमाऊँनी सहित सामान्य हिंदी।"
            />
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs text-graphite-200">
            {[
              ["100 questions · 2 hours", "100 प्रश्न · 2 घंटे"],
              ["40 Uttarakhand + 40 GS + 20 Hindi", "40 उत्तराखंड + 40 GS + 20 हिंदी"],
              ["-1/4 for a wrong answer", "गलत उत्तर पर -1/4"],
            ].map(([en, hi]) => (
              <span key={en} className="rounded-full border border-graphite-700 bg-graphite-900 px-3 py-1">
                <T en={en} hi={hi} />
              </span>
            ))}
          </div>
          {mainBuy && isOnSale(mainBuy) && (
            <Link
              href="#courses"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-saffron-400 px-6 text-sm font-bold text-graphite-950 hover:bg-saffron-300"
            >
              <T en="See courses & prices" hi="कोर्स और फीस देखें" /> <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>

      {/* In-page menu, stays on top while scrolling */}
      <nav aria-label="On this page" className="sticky top-16 z-20 border-y border-graphite-800 bg-graphite-950/95 backdrop-blur">
        <div className="container-custom mx-auto flex gap-1 overflow-x-auto px-4 py-2 text-sm">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-graphite-200 hover:bg-graphite-800 hover:text-saffron-300"
            >
              <T en={s.en} hi={s.hi} />
            </a>
          ))}
        </div>
      </nav>

      <div className="container-custom mx-auto max-w-5xl space-y-14 px-4 py-10 sm:py-12">
        {/* Courses */}
        <Section id="courses" title={<T en="Choose your course" hi="अपना कोर्स चुनें" />}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {complete && (
              <BuyCard
                pkg={complete}
                featured
                title={<T en="UKSSSC Complete Course" hi="UKSSSC कम्प्लीट कोर्स" />}
                sub={<T en="Videos + notes + all 68 tests" hi="वीडियो + नोट्स + सभी 68 टेस्ट" />}
                items={COMPLETE_ITEMS}
              />
            )}
            {testSeries && (
              <BuyCard
                pkg={testSeries}
                title={<T en="UKSSSC Test Series" hi="UKSSSC टेस्ट सीरीज़" />}
                sub={<T en="All 68 tests, for practice" hi="सभी 68 टेस्ट, अभ्यास के लिए" />}
                items={TEST_GROUPS.map((g) => [`${g.n} ${g.en}`, `${g.n} ${g.hi}`])}
              />
            )}
          </div>
          {hindiPack && isOnSale(hindiPack) && (
            <p className="mt-4 rounded-xl border border-graphite-800 bg-graphite-900/60 p-4 text-sm text-graphite-200">
              <T
                en="Only need Hindi? The General Hindi Pack has the 5 Hindi classes + notes + 6 Hindi tests for "
                hi="सिर्फ हिंदी चाहिए? जनरल हिंदी पैक में 5 हिंदी क्लास + नोट्स + 6 हिंदी टेस्ट, सिर्फ "
              />
              <strong className="text-white">{formatINR(getPriceInfo(hindiPack).amount)}</strong>.{" "}
              <Link href={`/courses/${hindiPack.slug}`} className="text-saffron-300 underline underline-offset-2">
                <T en="See the Hindi Pack" hi="हिंदी पैक देखें" />
              </Link>
            </p>
          )}
        </Section>

        {/* Tests */}
        <Section id="tests" title={<T en="68 tests in the Test Series" hi="टेस्ट सीरीज़ के 68 टेस्ट" />}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {TEST_GROUPS.map((g) => (
              <div key={g.en} className="flex gap-3 rounded-xl border border-graphite-800 bg-graphite-900/60 p-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-saffron-400/10 font-display text-lg font-bold text-saffron-300">
                  {g.n}
                </span>
                <div>
                  <p className="font-semibold text-white">
                    <T en={g.en} hi={g.hi} />
                  </p>
                  <p className="mt-0.5 text-sm text-graphite-300">
                    <T en={g.noteEn} hi={g.noteHi} />
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-graphite-400">
            <ClipboardList className="h-4 w-4" />
            <T
              en="All 68 tests are in both the Test Series and the Complete Course, and open the day you buy."
              hi="सभी 68 टेस्ट टेस्ट सीरीज़ और कम्प्लीट कोर्स दोनों में हैं, और खरीदते ही खुल जाते हैं।"
            />
          </p>
        </Section>

        {/* Free videos */}
        <Section id="free" title={<T en="Free videos: start here" hi="फ्री वीडियो: यहाँ से शुरू करें" />}>
          {samples.length > 0 ? (
            <FreeSampleLessons samples={samples} />
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                ["UKSSSC Orientation: pattern, syllabus and how to prepare", "UKSSSC ओरिएंटेशन: पैटर्न, सिलेबस और तैयारी कैसे करें"],
                ["UKSSSC PYQ Analysis: what the past papers ask", "UKSSSC PYQ विश्लेषण: पिछले पेपरों में क्या पूछा गया"],
              ].map(([en, hi]) => (
                <div key={en} className="flex items-start gap-3 rounded-xl border border-graphite-800 bg-graphite-900/60 p-4">
                  <PlayCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-saffron-400" />
                  <div>
                    <p className="font-semibold text-white">
                      <T en={en} hi={hi} />
                    </p>
                    <p className="text-xs text-graphite-400">
                      <T en="Free · coming soon" hi="फ्री · जल्द आ रहा है" />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* What past papers tell us */}
        <section className="rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5 text-sm leading-relaxed text-graphite-200 sm:p-6">
          <p className="flex items-center gap-2 font-semibold text-white">
            <FileText className="h-4 w-4 text-saffron-400" />
            <T en="What 78 past papers (2014-2025) tell us" hi="78 पिछले पेपर (2014-2025) क्या बताते हैं" />
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            {FINDINGS.map(([en, hi]) => (
              <li key={en}>
                <T en={en} hi={hi} />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-graphite-400">
            <T en="Our own count of UKSSSC/UBTER papers. Numbers are approximate." hi="UKSSSC/UBTER पेपरों की हमारी अपनी गिनती। संख्याएँ लगभग हैं।" />
          </p>
        </section>

        {/* Exam pattern and notices */}
        <Section id="about" title={<T en="Exam pattern & current notices" hi="परीक्षा पैटर्न और वर्तमान विज्ञप्तियाँ" />}>
          <div className="overflow-x-auto rounded-xl border border-graphite-800">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-graphite-900 text-graphite-300">
                <tr>
                  <th className="px-4 py-2.5 font-semibold"><T en="Part" hi="भाग" /></th>
                  <th className="px-4 py-2.5 font-semibold"><T en="Questions" hi="प्रश्न" /></th>
                  <th className="px-4 py-2.5 font-semibold"><T en="In the 2025 papers" hi="2025 के पेपरों में" /></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-graphite-800 text-graphite-200">
                {[
                  ["Uttarakhand General Knowledge", "उत्तराखंड सामान्य ज्ञान", "40", "40", "40"],
                  ["General Knowledge & General Studies", "सामान्य ज्ञान एवं सामान्य अध्ययन", "40", "30 GS (about 4 computer) + 10 reasoning", "30 GS (लगभग 4 कंप्यूटर) + 10 रीज़निंग"],
                  ["General Hindi", "सामान्य हिंदी", "20", "20 (about 7-8 on Garhwali-Kumaoni)", "20 (लगभग 7-8 गढ़वाली-कुमाऊँनी पर)"],
                  ["Total", "कुल", "100 (2 hours)", "", ""],
                ].map(([en, hi, q, nEn, nHi]) => (
                  <tr key={en}>
                    <td className="px-4 py-2.5"><T en={en} hi={hi} /></td>
                    <td className="px-4 py-2.5">{q === "100 (2 hours)" ? <T en={q} hi="100 (2 घंटे)" /> : q}</td>
                    <td className="px-4 py-2.5">{nEn ? <T en={nEn} hi={nHi} /> : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-graphite-200">
            {[
              ["One objective OMR paper; 1/4 mark is deducted for each wrong answer.", "एक वस्तुनिष्ठ OMR पेपर; हर गलत उत्तर पर 1/4 अंक कटता है।"],
              ["Qualifying marks: 45% (UR, EWS, OBC), 35% (SC, ST).", "न्यूनतम अर्हक अंक: 45% (सामान्य, EWS, OBC), 35% (SC, ST)।"],
              [
                "Graduate level (Advt 87/2026): 293 posts (VPDO 91, Supervisor 76, Patwari 60, Lekhpal 2 and more). Apply 11 Dec 2026 to 10 Jan 2027; exam 23 May 2027 (tentative).",
                "स्नातक स्तर (विज्ञापन 87/2026): 293 पद (ग्राम पंचायत विकास अधिकारी 91, सुपरवाइज़र 76, पटवारी 60, लेखपाल 2 आदि)। आवेदन 11 दिसंबर 2026 से 10 जनवरी 2027; परीक्षा 23 मई 2027 (संभावित)।",
              ],
              [
                "Uniformed posts (Advt 84/2026): 1,694 posts (Constable, Fireman, Forest Guard, Jail Guard and more). Apply 8 to 30 Dec 2026; exam 4 April 2027 (tentative). Merit = written 75% + PET 25%.",
                "वर्दीधारी पद (विज्ञापन 84/2026): 1,694 पद (सिपाही, फायरमैन, वन आरक्षी, बंदी रक्षक आदि)। आवेदन 8 से 30 दिसंबर 2026; परीक्षा 4 अप्रैल 2027 (संभावित)। मेरिट = लिखित 75% + PET 25%।",
              ],
              [
                "Inter level (Advt 80/2026): 553 posts such as Junior Assistant and Computer Operator (12th pass + Hindi typing).",
                "इंटर स्तर (विज्ञापन 80/2026): 553 पद, जैसे कनिष्ठ सहायक और कंप्यूटर ऑपरेटर (12वीं पास + हिंदी टाइपिंग)।",
              ],
              [
                "Age (Graduate level): 21 to 42 years (Patwari 21 to 28, Lekhpal 21 to 35) on 1 July 2026. Uttarakhand SC, ST, OBC +5 years, Divyang +10 years.",
                "आयु (स्नातक स्तर): 1 जुलाई 2026 को 21 से 42 वर्ष (पटवारी 21 से 28, लेखपाल 21 से 35)। उत्तराखंड के SC, ST, OBC को +5 वर्ष, दिव्यांग को +10 वर्ष।",
              ],
            ].map(([en, hi]) => (
              <li key={en} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-saffron-400" />
                <T en={en} hi={hi} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-graphite-400">
            <T
              en="Always check dates and conditions in the official UKSSSC notice before applying."
              hi="आवेदन से पहले तिथियाँ और शर्तें UKSSSC की आधिकारिक विज्ञप्ति में ज़रूर देखें।"
            />
          </p>
        </Section>

        {/* FAQ */}
        <Section id="faq" title={<T en="Questions students ask" hi="छात्रों के सवाल" />}>
          <div className="space-y-2">
            {FAQ.map((f) => (
              <details key={f.qEn} className="group rounded-xl border border-graphite-800 bg-graphite-900/60 p-4">
                <summary className="cursor-pointer list-none font-semibold text-white">
                  <T en={f.qEn} hi={f.qHi} />
                </summary>
                <p className="mt-2 text-sm text-graphite-300">
                  <T en={f.aEn} hi={f.aHi} />
                </p>
              </details>
            ))}
          </div>
        </Section>

        {/* Last call */}
        {complete && isOnSale(complete) && (
          <div className="rounded-2xl border border-saffron-400/50 bg-saffron-400/5 p-6 text-center">
            <p className="font-display text-lg font-bold text-white">
              <T en="Ready to start?" hi="तैयारी शुरू करें?" />
            </p>
            <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
              <Link
                href={`/checkout/${complete.slug}`}
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-saffron-400 px-5 text-sm font-bold text-graphite-950 hover:bg-saffron-300"
              >
                <T en="Complete Course" hi="कम्प्लीट कोर्स" /> · {formatINR(getPriceInfo(complete).amount)}
              </Link>
              {testSeries && isOnSale(testSeries) && (
                <Link
                  href={`/checkout/${testSeries.slug}`}
                  className="flex min-h-[44px] items-center justify-center rounded-lg border border-saffron-400/70 px-5 text-sm font-bold text-saffron-200 hover:bg-saffron-400/10"
                >
                  <T en="Test Series" hi="टेस्ट सीरीज़" /> · {formatINR(getPriceInfo(testSeries).amount)}
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
