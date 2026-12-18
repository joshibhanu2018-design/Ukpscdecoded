import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import Link from "@/components/Link";
import ExamGuide, { type Faq, type GuideSection } from "@/components/ExamGuide";
import { PYQ_PAPERS } from "@/lib/pyqPapers";

const SERIES = "/courses/pyq-test-series";

function PaperTable() {
  return (
    <div className="not-prose -mx-1 overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-graphite-700 text-xs uppercase tracking-wide text-graphite-400">
            <th className="px-2 py-2">Exam</th>
            <th className="px-2 py-2">Year</th>
            <th className="px-2 py-2">Paper</th>
            <th className="px-2 py-2">Official PDF</th>
            <th className="px-2 py-2">Online test</th>
          </tr>
        </thead>
        <tbody>
          {PYQ_PAPERS.map((p) => (
            <tr key={p.paperUrl} className="border-b border-graphite-800 align-top">
              <td className="px-2 py-2 text-graphite-100">{p.exam}</td>
              <td className="px-2 py-2 text-graphite-300">{p.year}</td>
              <td className="px-2 py-2 text-graphite-300">{p.paper} · {p.questions} Q</td>
              <td className="px-2 py-2">
                <a href={p.paperUrl} target="_blank" rel="noopener noreferrer" className="text-saffron-300 underline">Paper</a>
                {p.keyUrl ? (
                  <>
                    {" · "}
                    <a href={p.keyUrl} target="_blank" rel="noopener noreferrer" className="text-saffron-300 underline">{p.keyLabel ?? "Key"}</a>
                  </>
                ) : (
                  <span className="text-graphite-400"> · {p.keyLabel}</span>
                )}
              </td>
              <td className="px-2 py-2">
                <Link href={SERIES} className={p.free ? "font-semibold text-success-300" : "text-graphite-300"}>
                  {p.free ? "Free" : "Theme-wise (₹599)"}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Free hub: UKPSC previous year papers. Links to the official UKPSC site for
 * the question papers and answer keys, and to our own free PYQ material.
 * When solved Lower PCS / RO-ARO paper PDFs are ready, add them under "papers".
 */

const PATH = "/ukpsc-previous-year-papers";

export const metadata: Metadata = {
  title: "UKPSC Previous Year Papers: Free PYQ Tests with Official Keys",
  description:
    "Every Upper PCS and Lower PCS paper (2021-2025) free as an online test with the official key, plus 1,500+ RO/ARO, SEC RO, AG Office and High Court ARO PYQs theme-wise. Official PDF links and topic-wise PYQ analysis.",
  keywords: [
    "UKPSC previous year papers",
    "UKPSC previous year question paper PDF",
    "UKPSC Lower PCS previous year paper",
    "UKPSC RO ARO previous year paper",
    "UKPSC PYQ",
    "UKPSC answer key",
    "UKPSC पिछले वर्ष के प्रश्न पत्र",
  ],
  alternates: { canonical: PATH },
  openGraph: { images: [OG_IMAGE],
    title: "UKPSC Previous Year Papers & PYQ Analysis",
    description: "Official papers and answer keys, plus free topic-wise PYQ analysis and mocks.",
    url: PATH,
    type: "article",
  },
};

const sections: GuideSection[] = [
  {
    id: "free-tests",
    h: "Free PYQ tests: every Upper PCS and Lower PCS paper",
    hHi: "फ्री PYQ टेस्ट: अपर और लोअर पीसीएस का हर प्रश्नपत्र",
    en: (
      <>
        <p>
          Every Upper PCS paper (2021, 2024, 2025: GS and GAT) and every Lower PCS paper (2021, 2024) is free as a timed online test
          with the official answer key. Log in and start them from the <Link href={SERIES} className="text-saffron-300 underline">UKPSC PYQ Test Series</Link> page.
          The 2026 Upper PCS papers join when UKPSC publishes its key.
        </p>
        <p>
          All the other official papers (RO/ARO 2023 prelims and mains, RO/ARO Accounts 2021 and 2024, State Election Commission RO 2024,
          AG Office RO/ARO 2021 and 2024, High Court ARO 2025), about 1,500 questions, are sorted into theme-wise tests (Uttarakhand GK,
          History, Polity, Geography, Science, Computer, Economy, Current Affairs, Reasoning, Hindi) in the paid series, with UKSSSC
          past questions too: ₹599, valid 1 year, online only.
        </p>
        <PaperTable />
      </>
    ),
    hi: (
      <p>
        अपर पीसीएस (2021, 2024, 2025) और लोअर पीसीएस (2021, 2024) का हर प्रश्नपत्र आधिकारिक उत्तर कुंजी के साथ फ्री ऑनलाइन टेस्ट के रूप में उपलब्ध है।
        लॉग इन करके UKPSC PYQ टेस्ट सीरीज़ पेज से शुरू करें। बाकी सभी आधिकारिक प्रश्नपत्रों (RO/ARO, RO/ARO लेखा, राज्य निर्वाचन आयोग RO, महाधिवक्ता कार्यालय, उच्च न्यायालय ARO) के लगभग 1,500 प्रश्न और UKSSSC के पिछले प्रश्न विषयवार पेड सीरीज़ में हैं: ₹599, 1 वर्ष, केवल ऑनलाइन।
      </p>
    ),
  },
  {
    id: "official",
    h: "Official question papers and answer keys",
    hHi: "आधिकारिक प्रश्नपत्र और उत्तर कुंजी",
    en: (
      <>
        <p>
          UKPSC publishes the answer key of each exam on its website, psc.uk.gov.in, with a short window for objections. Download the
          paper and the final key from there, and solve the paper in 2 hours before you look at the answers.
        </p>
        <p>
          For the 2026 Upper PCS prelims, see the <Link href="/ukpsc-upper-pcs-2026-question-paper" className="text-saffron-300 underline">full question paper with our answer key</Link> and the <Link href="/answer-key" className="text-saffron-300 underline">score calculator</Link>.
        </p>
      </>
    ),
    hi: (
      <p>
        UKPSC हर परीक्षा की उत्तर कुंजी अपनी वेबसाइट psc.uk.gov.in पर आपत्ति के समय के साथ जारी करता है। प्रश्नपत्र और अंतिम उत्तर कुंजी वहीं से लें,
        और उत्तर देखने से पहले प्रश्नपत्र 2 घंटे में हल करें। 2026 अपर पीसीएस प्रारंभिक के लिए हमारा उत्तर कुंजी और स्कोर कैलकुलेटर देखें।
      </p>
    ),
  },
  {
    id: "analysis",
    h: "Topic-wise PYQ analysis (free)",
    hHi: "विषयवार PYQ विश्लेषण (फ्री)",
    en: (
      <>
        <p>
          Reading papers year by year hides the pattern. Our free <Link href="/pyq-tracker" className="text-saffron-300 underline">PYQ Tracker</Link>{" "}
          groups past UKPSC questions by topic for Uttarakhand and National subjects, with a priority tag for each topic and a 60-day plan.
          Uttarakhand and National PYQ tracker PDFs are on the <Link href="/free-content" className="text-saffron-300 underline">free resources</Link> page.
        </p>
      </>
    ),
    hi: (
      <p>
        साल-दर-साल प्रश्नपत्र पढ़ने से पैटर्न नहीं दिखता। हमारा फ्री PYQ ट्रैकर उत्तराखंड और राष्ट्रीय विषयों के पिछले प्रश्नों को विषयवार, प्राथमिकता
        के साथ दिखाता है, और 60 दिन की योजना भी देता है। PDF ट्रैकर फ्री संसाधन पेज पर हैं।
      </p>
    ),
  },
  {
    id: "practice",
    h: "Practise on the Lower PCS pattern",
    hHi: "लोअर पीसीएस पैटर्न पर अभ्यास",
    en: (
      <>
        <p>
          After the past papers, take the <Link href="/lower-pcs" className="text-saffron-300 underline">free Lower PCS mock</Link>: 150 questions
          in 2 hours with explanations in Hindi and English, and a report of your weak topics. It is the same pattern as the RO/ARO prelims.
        </p>
      </>
    ),
    hi: (
      <p>
        पिछले प्रश्नपत्रों के बाद फ्री लोअर पीसीएस मॉक दें: 2 घंटे में 150 प्रश्न, हिंदी और अंग्रेज़ी में व्याख्या, और कमज़ोर विषयों की रिपोर्ट। यही
        पैटर्न RO/ARO प्रारंभिक का भी है।
      </p>
    ),
  },
];

const faqs: Faq[] = [
  {
    q: "Where can I download UKPSC previous year question papers?",
    qHi: "UKPSC के पिछले वर्ष के प्रश्नपत्र कहाँ से डाउनलोड करें?",
    a: "From the official UKPSC website, psc.uk.gov.in. This page links every objective paper and its official key from 2021 onwards, and every Upper PCS and Lower PCS paper is also a free online test on our PYQ Test Series page.",
    aHi: "UKPSC की आधिकारिक वेबसाइट psc.uk.gov.in से, जहाँ आयोग हर परीक्षा के बाद उत्तर कुंजी जारी करता है। हमारा फ्री PYQ ट्रैकर प्रश्नों को विषयवार दिखाता है।",
  },
  {
    q: "Are UKPSC previous year questions repeated?",
    qHi: "क्या UKPSC के पिछले प्रश्न दोहराए जाते हैं?",
    a: "Topics come back often, especially in Uttarakhand GK. Use the PYQ Tracker to see which topics are asked most and revise those first.",
    aHi: "विषय अक्सर दोहराए जाते हैं, ख़ासकर उत्तराखंड GK में। PYQ ट्रैकर से देखें कौन से विषय सबसे ज़्यादा पूछे गए, और पहले उन्हें दोहराएँ।",
  },
];

export default function PreviousPapersPage() {
  return (
    <ExamGuide
      path={PATH}
      crumb="UKPSC previous year papers"
      kicker="Lower PCS · RO/ARO · Upper PCS"
      title="UKPSC Previous Year Papers and PYQ Analysis"
      titleHi="UKPSC पिछले वर्ष के प्रश्नपत्र और PYQ विश्लेषण"
      intro="Where to get the official UKPSC papers and answer keys, how to use them, and free topic-wise analysis of past questions for Lower PCS, RO/ARO and Upper PCS."
      introHi="UKPSC के आधिकारिक प्रश्नपत्र और उत्तर कुंजी कहाँ मिलेंगी, उनका सही उपयोग कैसे करें, और लोअर पीसीएस, RO/ARO व अपर पीसीएस के पिछले प्रश्नों का फ्री विषयवार विश्लेषण।"
      updated="18 Dec 2026"
      updatedIso="2026-12-18"
      sections={sections}
      faqs={faqs}
      cta={{
        href: SERIES,
        label: "Start the free PYQ tests",
        labelHi: "फ्री PYQ टेस्ट शुरू करें",
        text: "All 9 Upper PCS and Lower PCS papers as free timed tests with official keys. 1,500+ more UKPSC PYQs plus UKSSSC, theme-wise, for ₹599 (1 year).",
        textHi: "अपर और लोअर पीसीएस के सभी 9 प्रश्नपत्र फ्री टाइम्ड टेस्ट के रूप में। 1,500+ और UKPSC PYQ तथा UKSSSC, विषयवार ₹599 (1 वर्ष) में।",
      }}
      related={[
        { href: "/ukpsc-lower-pcs-2026", label: "Lower PCS 2026 guide", labelHi: "लोअर पीसीएस 2026 गाइड" },
        { href: "/ukpsc-ro-aro", label: "RO/ARO guide", labelHi: "RO/ARO गाइड" },
        { href: "/ukpsc-tri", label: "TRI guide", labelHi: "TRI गाइड" },
        { href: "/pyq-tracker", label: "PYQ Tracker", labelHi: "PYQ ट्रैकर" },
        { href: "/uttarakhand-gk-quiz", label: "Free Uttarakhand GK practice", labelHi: "फ्री उत्तराखंड GK अभ्यास" },
      ]}
      sources={[{ href: "https://psc.uk.gov.in", label: "Uttarakhand Public Service Commission (psc.uk.gov.in)", note: "papers, answer keys, results" }]}
    />
  );
}
