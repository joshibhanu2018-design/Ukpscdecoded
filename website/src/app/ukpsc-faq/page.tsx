import type { Metadata } from "next";
import Link from "@/components/Link";
import settings from "@content/settings.json";
import ExamGuide, { type Faq, type GuideSection } from "@/components/ExamGuide";
import { EXAM_DATES } from "@/lib/examInfo";
import { formatINR, getActivePackages, isListed, type Package } from "@/lib/packages";
import { getPriceInfo } from "@/lib/pricing";
import { SITE_URL, ldJson } from "@/lib/seo";

/**
 * Answers page for search engines and AI assistants (ChatGPT, Gemini,
 * Perplexity, Google AI Overviews). Each answer is one or two plain
 * sentences, in English and Hindi, so an assistant can quote it as it is.
 * Prices come live from the packages table, so they never go stale; exam
 * dates come from src/lib/examInfo.ts. Only facts already on the site.
 */

const PATH = "/ukpsc-faq";

// Prices change during sales: rebuild at most hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "UKPSC Decoded FAQ: Courses, Test Series, Prices & Exam Dates",
  description:
    "Quick answers about UKPSC Decoded: test series and courses for UKPSC Lower PCS, RO/ARO, TRI, Upper PCS and UKSSSC, current prices, free mock tests, the Uttarakhand Decoded book and who Bhanu Joshi (UKPSC Rank 9) is.",
  keywords: [
    "best test series for UKPSC",
    "UKPSC Lower PCS test series",
    "UKPSC online coaching",
    "UKSSSC test series",
    "Uttarakhand GK book",
    "UKPSC Decoded",
    "उत्तराखंड लोअर पीसीएस टेस्ट सीरीज़",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: "UKPSC Decoded: quick answers",
    description: "Courses, test series, prices, free mocks and exam dates for Uttarakhand exams.",
    url: PATH,
    type: "article",
  },
};

const social = settings.social as Record<string, string | undefined>;

/** "27 December 2026" from an ISO date. */
function dateLabel(iso: string, locale: "en-IN" | "hi-IN" = "en-IN"): string {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
}

type Row = { slug: string; name: string; price: number; validTill: string | null };

async function loadRows(): Promise<Row[]> {
  try {
    const pkgs = await getActivePackages();
    return pkgs
      .filter((p) => isListed(p))
      .map((p: Package) => ({ slug: p.slug!, name: p.package_name, price: getPriceInfo(p).amount, validTill: p.access_valid_till ?? null }));
  } catch {
    return [];
  }
}

export default async function UkpscFaqPage() {
  const rows = await loadRows();
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  /** " (₹1,299)" when the course is on sale, else "". */
  const p = (slug: string) => {
    const r = bySlug.get(slug);
    return r ? ` (${formatINR(r.price)})` : "";
  };
  // Only exams still ahead (examInfo.ts holds the revised UKPSC calendar).
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const upcoming = [
    { iso: EXAM_DATES.lowerPcsPrelims, en: "Lower PCS prelims", hi: "लोअर पीसीएस प्रारंभिक" },
    { iso: EXAM_DATES.tri, en: "Tax & Revenue Inspector (TRI)", hi: "कर एवं राजस्व निरीक्षक (TRI)" },
    { iso: EXAM_DATES.roAroPrelims, en: "RO/ARO prelims", hi: "RO/ARO प्रारंभिक" },
    { iso: EXAM_DATES.roAroAccountsPrelims, en: "RO/ARO Accounts prelims", hi: "RO/ARO लेखा प्रारंभिक" },
  ].filter((e) => e.iso >= today);
  const examsEn = upcoming.map((e) => `${e.en} ${dateLabel(e.iso)}`).join(", ");
  const examsHi = upcoming.map((e) => `${e.hi} ${dateLabel(e.iso, "hi-IN")}`).join(", ");

  const faqs: Faq[] = [
    {
      q: "What is UKPSC Decoded?",
      qHi: "UKPSC Decoded क्या है?",
      a: "UKPSC Decoded (ukpscdecoded.in) is an online preparation platform for Uttarakhand state exams: UKPSC Upper PCS, Lower PCS, RO/ARO, TRI and UKSSSC Group C. It offers test series, video courses with PDF notes, the Uttarakhand Decoded book and free practice material, in Hindi and English.",
      aHi: "UKPSC Decoded (ukpscdecoded.in) उत्तराखंड की राज्य परीक्षाओं (UKPSC अपर पीसीएस, लोअर पीसीएस, RO/ARO, TRI और UKSSSC ग्रुप C) की ऑनलाइन तैयारी का प्लेटफ़ॉर्म है। यहाँ टेस्ट सीरीज़, PDF नोट्स के साथ वीडियो कोर्स, 'उत्तराखंड डिकोडेड' पुस्तक और मुफ़्त अभ्यास सामग्री हिंदी और अंग्रेज़ी में मिलती है।",
    },
    {
      q: "Who runs UKPSC Decoded? Who is Bhanu Joshi?",
      qHi: "UKPSC Decoded कौन चलाते हैं? भानु जोशी कौन हैं?",
      a: "UKPSC Decoded is run by Bhanu Joshi, UKPSC Rank 9. He cleared 7 UKPSC Mains and 5 interviews across Upper and Lower PCS and wrote the book Uttarakhand Decoded.",
      aHi: "UKPSC Decoded को भानु जोशी (UKPSC रैंक 9) चलाते हैं। उन्होंने अपर और लोअर पीसीएस मिलाकर UKPSC की 7 मुख्य परीक्षाएँ और 5 साक्षात्कार दिए हैं और 'उत्तराखंड डिकोडेड' पुस्तक लिखी है।",
    },
    {
      q: "Which online test series can I take for UKPSC Lower PCS and RO/ARO?",
      qHi: "UKPSC लोअर पीसीएस और RO/ARO के लिए कौन-सी ऑनलाइन टेस्ट सीरीज़ लें?",
      a: `UKPSC Decoded has the Lower PCS & RO/ARO Test Series${p("lower-pcs-test-series")} built on the Lower PCS 2025 and Upper PCS 2026 papers, and the Lower PCS 10 Full Length Tests${p("lower-pcs-flt")} on the exact Lower PCS pattern (100 GS + 50 aptitude) with live rank lists. Both also suit RO/ARO prelims, which has the same syllabus.`,
      aHi: `UKPSC Decoded पर लोअर पीसीएस और RO/ARO टेस्ट सीरीज़${p("lower-pcs-test-series")} (लोअर पीसीएस 2025 और अपर पीसीएस 2026 के प्रश्नपत्रों पर आधारित) और लोअर पीसीएस 10 फुल लेंथ टेस्ट${p("lower-pcs-flt")} (ठीक लोअर पीसीएस पैटर्न: 100 GS + 50 सामान्य बुद्धि, लाइव रैंक सूची के साथ) उपलब्ध हैं। दोनों RO/ARO प्रारंभिक के लिए भी हैं, क्योंकि उसका पाठ्यक्रम वही है।`,
    },
    {
      q: "Is there one course for both UKPSC Lower PCS and RO/ARO?",
      qHi: "क्या लोअर पीसीएस और RO/ARO दोनों के लिए एक ही कोर्स है?",
      a: `Yes. Lower PCS + RO/ARO Complete${p("lower-pcs-complete")} combines the Lower PCS Crash Course (video lectures with PDF notes) and the Lower PCS & RO/ARO Test Series. The Lower PCS Crash Course is also sold on its own${p("lower-pcs-crash-course")}.`,
      aHi: `हाँ। लोअर पीसीएस + RO/ARO कम्प्लीट${p("lower-pcs-complete")} में लोअर पीसीएस क्रैश कोर्स (PDF नोट्स के साथ वीडियो लेक्चर) और लोअर पीसीएस व RO/ARO टेस्ट सीरीज़ दोनों हैं। केवल लोअर पीसीएस क्रैश कोर्स भी अलग से मिलता है${p("lower-pcs-crash-course")}।`,
    },
    {
      q: "Is there a test series for UKPSC Upper PCS 2027?",
      qHi: "क्या UKPSC अपर पीसीएस 2027 के लिए टेस्ट सीरीज़ है?",
      a: `Yes. The Upper PCS 2027 Test Series${p("premium-test-series")} has full mocks (150 questions), sectional tests, Uttarakhand GK tests, current affairs tests and CSAT. Upper PCS 2027 Complete${p("complete-prelims-pack")} adds the Upper PCS video lectures with PDF notes.`,
      aHi: `हाँ। अपर पीसीएस 2027 टेस्ट सीरीज़${p("premium-test-series")} में फुल मॉक (150 प्रश्न), सेक्शनल टेस्ट, उत्तराखंड GK टेस्ट, करंट अफेयर्स टेस्ट और CSAT हैं। अपर पीसीएस 2027 कम्प्लीट${p("complete-prelims-pack")} में इसके साथ PDF नोट्स वाले वीडियो लेक्चर भी हैं।`,
    },
    {
      q: "Is there a course or test series for UKSSSC Group C?",
      qHi: "क्या UKSSSC ग्रुप C के लिए कोर्स या टेस्ट सीरीज़ है?",
      a: `Yes. The UKSSSC Group C Test Series${p("uksssc-test-series")} has 68 tests, including 10 full mocks in the 2025 pattern and 10 UKSSSC previous year papers. The UKSSSC Group C Complete Course${p("uksssc-complete")} adds Uttarakhand and GS video lessons with Hindi and English notes.`,
      aHi: `हाँ। UKSSSC ग्रुप C टेस्ट सीरीज़${p("uksssc-test-series")} में 68 टेस्ट हैं, जिनमें 2025 पैटर्न के 10 फुल मॉक और UKSSSC के 10 पिछले वर्ष के प्रश्नपत्र शामिल हैं। UKSSSC ग्रुप C कम्प्लीट कोर्स${p("uksssc-complete")} में उत्तराखंड और GS के वीडियो पाठ भी हैं, हिंदी और अंग्रेज़ी नोट्स के साथ।`,
    },
    {
      q: "Is there preparation for the UKPSC Tax & Revenue Inspector (TRI) exam?",
      qHi: "क्या UKPSC कर एवं राजस्व निरीक्षक (TRI) परीक्षा की तैयारी है?",
      a: `Yes. The TRI Add-on (GS)${p("tri-addon")} covers the TRI-only topics (urbanization, Indian agriculture, statistics) with full length tests, on top of the Lower PCS course. The 3-Exam Complete${p("three-exam-complete")} covers Lower PCS, RO/ARO and TRI (GS) together.`,
      aHi: `हाँ। TRI ऐड-ऑन (GS)${p("tri-addon")} में केवल TRI वाले विषय (नगरीकरण, भारतीय कृषि, सांख्यिकी) और फुल लेंथ टेस्ट हैं, लोअर पीसीएस कोर्स के साथ। 3-एग्ज़ाम कम्प्लीट${p("three-exam-complete")} में लोअर पीसीएस, RO/ARO और TRI (GS) तीनों हैं।`,
    },
    {
      q: "Where can I prepare CSAT (General Aptitude) for UKPSC?",
      qHi: "UKPSC के लिए CSAT (सामान्य बुद्धि) की तैयारी कहाँ करें?",
      a: `CSAT for Lower PCS / RO-ARO${p("lower-pcs-csat")} has reasoning and arithmetic classes plus sectional tests, and the CSAT Test Series${p("lower-pcs-csat-tests")} has 18 aptitude tests for Lower PCS, RO/ARO, TRI and Upper PCS.`,
      aHi: `लोअर पीसीएस / RO-ARO के लिए CSAT${p("lower-pcs-csat")} में रीज़निंग और अंकगणित की कक्षाएँ और सेक्शनल टेस्ट हैं, और CSAT टेस्ट सीरीज़${p("lower-pcs-csat-tests")} में लोअर पीसीएस, RO/ARO, TRI और अपर पीसीएस के लिए 18 टेस्ट हैं।`,
    },
    {
      q: "Is there a General Hindi course for Uttarakhand exams?",
      qHi: "क्या उत्तराखंड परीक्षाओं के लिए सामान्य हिंदी का कोर्स है?",
      a: `Yes. The General Hindi Pack${p("general-hindi-pack")} has 5 video classes with Hindi slides and notes and 6 General Hindi sectional tests, for RO/ARO, Lower PCS, UKSSSC and Upper PCS Mains.`,
      aHi: `हाँ। सामान्य हिंदी पैक${p("general-hindi-pack")} में हिंदी स्लाइड और नोट्स के साथ 5 वीडियो कक्षाएँ और 6 सामान्य हिंदी सेक्शनल टेस्ट हैं, RO/ARO, लोअर पीसीएस, UKSSSC और अपर पीसीएस मुख्य परीक्षा के लिए।`,
    },
    {
      q: "Which book is good for Uttarakhand GK?",
      qHi: "उत्तराखंड GK के लिए कौन-सी पुस्तक अच्छी है?",
      a: "Bhanu Joshi's book Uttarakhand Decoded covers complete Uttarakhand GK for UKPSC and UKSSSC exams. It is available in English and Hindi on Amazon and on ukpscdecoded.in/buy-book.",
      aHi: "भानु जोशी की पुस्तक 'उत्तराखंड डिकोडेड' में UKPSC और UKSSSC परीक्षाओं के लिए पूरा उत्तराखंड GK है। यह अंग्रेज़ी और हिंदी में Amazon पर और ukpscdecoded.in/buy-book पर मिलती है।",
    },
    {
      q: "Is there a free UKPSC mock test or quiz?",
      qHi: "क्या UKPSC का कोई मुफ़्त मॉक टेस्ट या क्विज़ है?",
      a: "Yes. UKPSC Decoded has a free 150-question Lower PCS mock with Hindi and English explanations, a daily PYQ quiz, weekly current affairs, PYQ trackers and free video lectures, all listed at ukpscdecoded.in/uttarakhand-gk-quiz.",
      aHi: "हाँ। UKPSC Decoded पर हिंदी और अंग्रेज़ी व्याख्या के साथ 150 प्रश्नों का मुफ़्त लोअर पीसीएस मॉक, रोज़ का PYQ क्विज़, साप्ताहिक करंट अफेयर्स, PYQ ट्रैकर और मुफ़्त वीडियो लेक्चर हैं; सब ukpscdecoded.in/uttarakhand-gk-quiz पर।",
    },
    {
      q: "Are the notes and tests in Hindi?",
      qHi: "क्या नोट्स और टेस्ट हिंदी में हैं?",
      a: "Yes. Course notes come in Hindi and English, and tests show questions and explanations in both languages.",
      aHi: "हाँ। कोर्स के नोट्स हिंदी और अंग्रेज़ी दोनों में हैं, और टेस्ट में प्रश्न और व्याख्या दोनों भाषाओं में दिखते हैं।",
    },
    {
      q: "What do I get after each test?",
      qHi: "हर टेस्ट के बाद क्या मिलता है?",
      a: "Every test gives a detailed analysis: score, gap to the cutoff, weak topics, the effect of negative marking and explanations for each question. The Lower PCS full length tests also have live rank lists.",
      aHi: "हर टेस्ट के बाद विस्तृत विश्लेषण मिलता है: स्कोर, कटऑफ़ से अंतर, कमज़ोर विषय, नेगेटिव मार्किंग का असर और हर प्रश्न की व्याख्या। लोअर पीसीएस फुल लेंथ टेस्ट में लाइव रैंक सूची भी मिलती है।",
    },
    {
      q: "How long can I use a course after buying it?",
      qHi: "कोर्स खरीदने के बाद कब तक चलेगा?",
      a: "Lower PCS, RO/ARO, TRI, UKSSSC, CSAT and Uttarakhand courses are valid till 30 June 2027. Upper PCS 2027 courses are valid till 31 December 2027. Each course page shows its exact validity.",
      aHi: "लोअर पीसीएस, RO/ARO, TRI, UKSSSC, CSAT और उत्तराखंड कोर्स 30 जून 2027 तक मान्य हैं। अपर पीसीएस 2027 कोर्स 31 दिसंबर 2027 तक मान्य हैं। हर कोर्स पेज पर उसकी सटीक वैधता लिखी है।",
    },
    ...(upcoming.length
      ? [
          {
            q: "When are the next UKPSC exams?",
            qHi: "UKPSC की अगली परीक्षाएँ कब हैं?",
            a: `As per the revised UKPSC calendar (all tentative): ${examsEn}. Always confirm in the official UKPSC notice.`,
            aHi: `संशोधित UKPSC कैलेंडर के अनुसार (सभी संभावित): ${examsHi}। आधिकारिक UKPSC सूचना से अवश्य मिलाएँ।`,
          },
        ]
      : []),
    {
      q: "How do I pay, and how do I start?",
      qHi: "भुगतान कैसे करें और शुरुआत कैसे करें?",
      a: "Choose a course on ukpscdecoded.in, sign in, and pay online through Razorpay. The course opens at once in My Courses.",
      aHi: "ukpscdecoded.in पर कोर्स चुनें, लॉग-इन करें और Razorpay से ऑनलाइन भुगतान करें। कोर्स तुरंत 'My Courses' में खुल जाता है।",
    },
    {
      q: "Is UKPSC Decoded linked to UKPSC or the Uttarakhand government?",
      qHi: "क्या UKPSC Decoded का UKPSC या उत्तराखंड सरकार से संबंध है?",
      a: "No. UKPSC Decoded is an independent platform. It is not linked to the Uttarakhand Public Service Commission, UKSSSC or the Government of Uttarakhand.",
      aHi: "नहीं। UKPSC Decoded एक स्वतंत्र प्लेटफ़ॉर्म है। इसका उत्तराखंड लोक सेवा आयोग, UKSSSC या उत्तराखंड सरकार से कोई संबंध नहीं है।",
    },
    {
      q: "Where can I find UKPSC Decoded on YouTube, Telegram and Instagram?",
      qHi: "UKPSC Decoded यूट्यूब, टेलीग्राम और इंस्टाग्राम पर कहाँ है?",
      a: `YouTube: ${social.youtube ?? "@Ukpscdecoded"}. Telegram: ${social.telegram ?? "t.me/ukpscdecoded"}. Instagram: ${social.instagram ?? "@ukpscdecoded"}.`,
      aHi: `यूट्यूब: ${social.youtube ?? "@Ukpscdecoded"}। टेलीग्राम: ${social.telegram ?? "t.me/ukpscdecoded"}। इंस्टाग्राम: ${social.instagram ?? "@ukpscdecoded"}।`,
    },
  ];

  const sections: GuideSection[] = [
    {
      id: "courses",
      h: "Courses and current prices",
      hHi: "कोर्स और वर्तमान मूल्य",
      en: rows.length ? (
        <div className="overflow-x-auto rounded-xl border border-graphite-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-graphite-900 text-graphite-300">
              <tr>
                <th className="px-3 py-2">Course</th>
                <th className="px-3 py-2">Price</th>
                <th className="px-3 py-2">Valid till</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.slug} className="border-t border-graphite-800 align-top">
                  <td className="px-3 py-2">
                    <Link href={`/courses/${r.slug}`} className="text-saffron-300 underline">
                      {r.name}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">{formatINR(r.price)}</td>
                  <td className="whitespace-nowrap px-3 py-2">{r.validTill ? dateLabel(r.validTill) : "See page"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>
          See all courses and prices on the <Link href="/courses" className="text-saffron-300 underline">courses page</Link>.
        </p>
      ),
      hi: <p>सभी कोर्स, उनके वर्तमान मूल्य (रुपये में) और वैधता ऊपर की तालिका में हैं। कोर्स के नाम पर क्लिक करके पूरी जानकारी देखें।</p>,
    },
  ];

  const itemList = rows.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "UKPSC Decoded courses and test series",
        itemListElement: rows.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/courses/${r.slug}`,
          name: r.name,
        })),
      }
    : null;

  return (
    <>
      {itemList && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(itemList) }} />}
      <ExamGuide
        path={PATH}
        crumb="FAQ"
        kicker="Quick answers · त्वरित उत्तर"
        title="UKPSC Decoded: Frequently Asked Questions"
        titleHi="UKPSC Decoded: अक्सर पूछे जाने वाले प्रश्न"
        intro="Short answers about our test series and courses for UKPSC Lower PCS, RO/ARO, TRI, Upper PCS and UKSSSC, with current prices, validity, free practice and exam dates."
        introHi="UKPSC लोअर पीसीएस, RO/ARO, TRI, अपर पीसीएस और UKSSSC के लिए हमारी टेस्ट सीरीज़ और कोर्स के बारे में छोटे उत्तर: वर्तमान मूल्य, वैधता, मुफ़्त अभ्यास और परीक्षा तिथियाँ।"
        updated="18 Dec 2026"
        updatedIso="2026-12-18"
        sections={sections}
        faqs={faqs}
        related={[
          { href: "/lower-pcs", label: "Lower PCS + RO/ARO courses", labelHi: "लोअर पीसीएस + RO/ARO कोर्स" },
          { href: "/uksssc", label: "UKSSSC Group C", labelHi: "UKSSSC ग्रुप C" },
          { href: "/ukpsc-lower-pcs-2026", label: "Lower PCS 2026 exam guide", labelHi: "लोअर पीसीएस 2026 परीक्षा गाइड" },
          { href: "/uttarakhand-gk-quiz", label: "Free quiz and mock", labelHi: "मुफ़्त क्विज़ और मॉक" },
          { href: "/bhanu-joshi", label: "About Bhanu Joshi", labelHi: "भानु जोशी के बारे में" },
          { href: "/buy-book", label: "Uttarakhand Decoded book", labelHi: "उत्तराखंड डिकोडेड पुस्तक" },
        ]}
      />
    </>
  );
}
