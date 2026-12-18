import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import Link from "@/components/Link";
import ExamGuide, { type Faq, type Fact, type GuideSection } from "@/components/ExamGuide";
import { TRI_PAPER2_UNITS } from "@/lib/examInfo";

/**
 * Free guide: UKPSC Tax & Revenue Inspector (TRI) 2026-27.
 * Facts are as given by the owner (10 and 11 Dec 2026, revised UKPSC calendar
 * and the 2026 syllabus; see src/lib/examInfo.ts) and the 2023 Paper II
 * header (EO/TRI 2023: 200 questions, 200 marks, 3 hours). Add posts, fee and
 * dates when UKPSC publishes the advertisement.
 */

const PATH = "/ukpsc-tri";
const link = "text-saffron-300 underline";

export const metadata: Metadata = {
  title: "UKPSC TRI 2026-27: Tax & Revenue Inspector Exam Pattern, Syllabus & Preparation",
  description:
    "UKPSC Tax & Revenue Inspector (TRI) 2026-27 in Hindi and English: exam 25 April 2027 (tentative), 300 marks (General Hindi 100 + General Studies 200), unit-wise Paper II marks, eligibility, pay and how to prepare.",
  keywords: [
    "UKPSC TRI",
    "UKPSC Tax and Revenue Inspector",
    "UKPSC TRI syllabus",
    "UKPSC TRI exam pattern",
    "UKPSC TRI 2026",
    "UKPSC TRI exam date",
    "कर एवं राजस्व निरीक्षक उत्तराखंड",
    "UKPSC टीआरआई सिलेबस",
  ],
  alternates: { canonical: PATH },
  openGraph: { images: [OG_IMAGE],
    title: "UKPSC TRI 2026-27: Pattern, Syllabus & Preparation",
    description: "Tax & Revenue Inspector: 300 marks, one-stage objective exam, 25 April 2027 (tentative). Guide in Hindi and English.",
    url: PATH,
    type: "article",
  },
};

const facts: Fact[] = [
  { label: "Exam", labelHi: "परीक्षा", value: "Tax & Revenue Inspector (TRI)", valueHi: "कर एवं राजस्व निरीक्षक" },
  { label: "Conducted by", labelHi: "आयोजक", value: "Uttarakhand Public Service Commission (UKPSC)", valueHi: "उत्तराखंड लोक सेवा आयोग" },
  {
    label: "Department",
    labelHi: "विभाग",
    value: "Urban Development Department (Uttarakhand Palika Centralised Revenue Service)",
    valueHi: "शहरी विकास विभाग (Uttarakhand Palika Centralised Revenue Service)",
  },
  {
    label: "Exam date",
    labelHi: "परीक्षा तिथि",
    value: "Proposed 25 April 2027 (Sunday), tentative as per the revised UKPSC calendar",
    valueHi: "25 अप्रैल 2027 (रविवार) प्रस्तावित, संशोधित UKPSC कैलेंडर के अनुसार संभावित",
  },
  {
    label: "Selection",
    labelHi: "चयन प्रक्रिया",
    value: "One objective written exam + document verification (no mains, no interview)",
    valueHi: "एक वस्तुनिष्ठ लिखित परीक्षा + दस्तावेज़ सत्यापन (कोई मुख्य परीक्षा या साक्षात्कार नहीं)",
  },
  {
    label: "Papers",
    labelHi: "प्रश्नपत्र",
    value: "Paper I General Hindi (100 questions, 100 marks, 2 hours) + Paper II General Studies & Uttarakhand GK (200 questions, 200 marks, 3 hours)",
    valueHi: "प्रश्नपत्र I सामान्य हिंदी (100 प्रश्न, 100 अंक, 2 घंटे) + प्रश्नपत्र II सामान्य अध्ययन व उत्तराखंड GK (200 प्रश्न, 200 अंक, 3 घंटे)",
  },
  { label: "Negative marking", labelHi: "ऋणात्मक अंकन", value: "1/4 (0.25) mark for each wrong answer", valueHi: "प्रत्येक गलत उत्तर पर 1/4 (0.25) अंक" },
  { label: "Pay scale", labelHi: "वेतनमान", value: "Level-5 (₹29,200 – ₹92,300, Grade Pay ₹2,800)", valueHi: "लेवल-5 (₹29,200 – ₹92,300, ग्रेड पे ₹2,800)" },
  {
    label: "Eligibility",
    labelHi: "पात्रता",
    value: "Bachelor’s degree in any discipline; age 21 to 42 years (relaxation for Uttarakhand reserved categories as per state rules)",
    valueHi: "किसी भी विषय में स्नातक; आयु 21 से 42 वर्ष (उत्तराखंड आरक्षित वर्गों को राज्य नियमों के अनुसार छूट)",
  },
];

function UnitTable() {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-graphite-800">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-graphite-800/60 text-white">
          <tr>
            {TRI_PAPER2_UNITS.head.map((h) => (
              <th key={h} className="px-2 py-2 font-semibold sm:px-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TRI_PAPER2_UNITS.rows.map((r) => (
            <tr key={r.join("|")} className={`border-t border-graphite-800 ${r[0] === "Total" ? "font-semibold text-white" : ""}`}>
              {r.map((c, j) => (
                <td key={j} className={`px-2 py-2 align-top sm:px-3 ${j === 2 ? "text-right" : ""}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const sections: GuideSection[] = [
  {
    id: "pattern",
    h: "TRI exam pattern",
    hHi: "TRI परीक्षा पैटर्न",
    en: (
      <>
        <p>
          TRI is a single-stage exam: one day, two objective papers, 300 marks in all. Paper I is General Hindi (100 questions, 2 hours)
          and Paper II is General Studies &amp; Uttarakhand GK (200 questions, 3 hours). Each wrong answer costs 0.25 mark. There is no
          mains and no interview; after the written exam comes document verification.
        </p>
        <p>
          In 2023 UKPSC held this exam together with Executive Officer (EO), and Paper II had 200 questions for 200 marks in 3 hours.
        </p>
      </>
    ),
    hi: (
      <p>
        TRI एक चरण की परीक्षा है: एक दिन, दो वस्तुनिष्ठ प्रश्नपत्र, कुल 300 अंक। प्रश्नपत्र I सामान्य हिंदी (100 प्रश्न, 2 घंटे) और प्रश्नपत्र II
        सामान्य अध्ययन व उत्तराखंड GK (200 प्रश्न, 3 घंटे)। प्रत्येक गलत उत्तर पर 0.25 अंक कटता है। कोई मुख्य परीक्षा या साक्षात्कार नहीं; लिखित
        परीक्षा के बाद दस्तावेज़ सत्यापन होता है। 2023 में UKPSC ने यह परीक्षा अधिशासी अधिकारी (EO) के साथ ली थी, और प्रश्नपत्र II में 3 घंटे
        में 200 अंकों के 200 प्रश्न थे।
      </p>
    ),
  },
  {
    id: "syllabus",
    h: "Paper II syllabus: unit-wise marks",
    hHi: "प्रश्नपत्र II पाठ्यक्रम: इकाईवार अंक",
    en: (
      <>
        <p>
          Paper II has 15 units. National and global topics carry 135 marks, Uttarakhand 55 marks and statistics (data interpretation)
          10 marks. Note the units that are not in the Lower PCS syllabus: urbanization (20 marks), agriculture, sports and statistics.
        </p>
        <UnitTable />
        <p className="mt-3">
          Paper I (General Hindi) covers varnamala, sandhi, samas, tatsam-tadbhav, paryayvachi, vilom, muhavare &amp; lokoktiyan and
          sentence correction.
        </p>
      </>
    ),
    hi: (
      <p>
        प्रश्नपत्र II में 15 इकाइयाँ हैं: राष्ट्रीय व वैश्विक विषय 135 अंक, उत्तराखंड 55 अंक और सांख्यिकी (आँकड़ों का विश्लेषण) 10 अंक। नगरीकरण
        (20 अंक: 74वाँ संशोधन, नगरीय वित्त, स्मार्ट सिटी, ठोस व प्लास्टिक अपशिष्ट नियम), कृषि, खेल और सांख्यिकी लोअर पीसीएस पाठ्यक्रम में नहीं हैं।
        उत्तराखंड प्रशासन में थोकदारी, वन पंचायत, नयाबाद और नजूल जैसी भू-राजस्व व्यवस्थाएँ भी आती हैं। प्रश्नपत्र I (सामान्य हिंदी) में वर्णमाला,
        संधि, समास, तत्सम-तद्भव, पर्यायवाची, विलोम, मुहावरे व लोकोक्तियाँ और वाक्य शुद्धि।
      </p>
    ),
  },
  {
    id: "prepare",
    h: "Prepare for TRI with Lower PCS and RO/ARO",
    hHi: "लोअर पीसीएस और RO/ARO के साथ TRI की तैयारी",
    en: (
      <>
        <p>
          Most of TRI General Studies (history, Constitution, geography, economy, science, current events and Uttarakhand) is the same as
          the Lower PCS and <Link href="/ukpsc-ro-aro" className={link}>RO/ARO</Link> General Studies, so one preparation serves all three.
          TRI comes first (25 April 2027, tentative), then the RO/ARO prelims (30 May 2027, tentative).
        </p>
        <p>
          For TRI, add the extra units: urbanization and municipal governance, agriculture, sports, and reading tables and graphs. Practise
          200 questions in 3 hours, since TRI has more questions than the 150-question Lower PCS and RO/ARO prelims.
        </p>
        <p>
          Our <Link href="/tri" className={link}>TRI Add-on</Link> covers exactly these extra units and has 3 full mocks on the TRI pattern.
          Start with the <Link href="/uttarakhand-gk-quiz" className={link}>free Uttarakhand GK practice</Link>.
        </p>
      </>
    ),
    hi: (
      <p>
        TRI सामान्य अध्ययन का अधिकांश भाग (इतिहास, संविधान, भूगोल, अर्थव्यवस्था, विज्ञान, समसामयिकी और उत्तराखंड) लोअर पीसीएस और RO/ARO जैसा
        ही है, इसलिए एक तैयारी तीनों में काम आती है। पहले TRI (25 अप्रैल 2027, संभावित), फिर RO/ARO प्रारंभिक (30 मई 2027, संभावित)। TRI के लिए
        अतिरिक्त इकाइयाँ जोड़ें: नगरीकरण व नगरीय शासन, कृषि, खेल, और तालिका व ग्राफ़ पढ़ना। 3 घंटे में 200 प्रश्न हल करने का अभ्यास करें। हमारा TRI
        Add-on यही अतिरिक्त इकाइयाँ और TRI पैटर्न के 3 फुल मॉक देता है।
      </p>
    ),
  },
];

const faqs: Faq[] = [
  {
    q: "When is the UKPSC TRI exam 2027?",
    qHi: "UKPSC TRI परीक्षा 2027 कब है?",
    a: "The revised UKPSC calendar proposes the Tax & Revenue Inspector exam on 25 April 2027 (Sunday). The date is tentative; this page will be updated when UKPSC confirms it on psc.uk.gov.in.",
    aHi: "संशोधित UKPSC कैलेंडर में कर एवं राजस्व निरीक्षक परीक्षा 25 अप्रैल 2027 (रविवार) को प्रस्तावित है। तिथि संभावित है; UKPSC द्वारा psc.uk.gov.in पर पुष्टि होते ही यह पेज अपडेट होगा।",
  },
  {
    q: "Is there a mains or interview in UKPSC TRI?",
    qHi: "क्या UKPSC TRI में मुख्य परीक्षा या साक्षात्कार है?",
    a: "No. Selection is by one objective written exam (General Hindi 100 marks + General Studies 200 marks) followed by document verification.",
    aHi: "नहीं। चयन एक वस्तुनिष्ठ लिखित परीक्षा (सामान्य हिंदी 100 अंक + सामान्य अध्ययन 200 अंक) और उसके बाद दस्तावेज़ सत्यापन से होता है।",
  },
  {
    q: "Is the TRI syllabus the same as Lower PCS or RO/ARO?",
    qHi: "क्या TRI का पाठ्यक्रम लोअर पीसीएस या RO/ARO जैसा है?",
    a: "Mostly. The history, polity, geography, economy, science, current events and Uttarakhand units overlap. TRI adds urbanization (20 marks), agriculture (10), sports (10) and statistics (10), has a General Hindi paper, and has no reasoning section.",
    aHi: "अधिकांशतः हाँ। इतिहास, राजव्यवस्था, भूगोल, अर्थव्यवस्था, विज्ञान, समसामयिकी और उत्तराखंड की इकाइयाँ समान हैं। TRI में नगरीकरण (20 अंक), कृषि (10), खेल (10) और सांख्यिकी (10) अतिरिक्त हैं, सामान्य हिंदी का प्रश्नपत्र है, और रीज़निंग खंड नहीं है।",
  },
  {
    q: "What is the negative marking in UKPSC TRI?",
    qHi: "UKPSC TRI में ऋणात्मक अंकन कितना है?",
    a: "One-fourth (0.25) of a mark is deducted for each wrong answer.",
    aHi: "प्रत्येक गलत उत्तर पर एक-चौथाई (0.25) अंक काटा जाता है।",
  },
];

export default function TriGuidePage() {
  return (
    <ExamGuide
      path={PATH}
      crumb="UKPSC TRI"
      kicker="Tax & Revenue Inspector · कर एवं राजस्व निरीक्षक"
      title="UKPSC TRI 2026-27: Tax & Revenue Inspector Exam Pattern, Syllabus and Preparation"
      titleHi="UKPSC TRI 2026-27: कर एवं राजस्व निरीक्षक परीक्षा पैटर्न, पाठ्यक्रम और तैयारी"
      intro="The UKPSC Tax & Revenue Inspector exam is one objective exam of 300 marks, proposed for 25 April 2027. Here is the pattern, the unit-wise Paper II marks, eligibility and how to prepare alongside Lower PCS and RO/ARO."
      introHi="UKPSC कर एवं राजस्व निरीक्षक परीक्षा 300 अंकों की एक वस्तुनिष्ठ परीक्षा है, जो 25 अप्रैल 2027 को प्रस्तावित है। यहाँ पैटर्न, प्रश्नपत्र II के इकाईवार अंक, पात्रता और लोअर पीसीएस व RO/ARO के साथ तैयारी का तरीका है।"
      updated="11 Dec 2026"
      updatedIso="2026-12-11"
      facts={facts}
      factsNote={
        <>
          Dates are tentative, as per the revised UKPSC calendar. Full details and our course options:{" "}
          <Link href="/tri#tri-exam" className={link}>
            TRI course page
          </Link>
          .
        </>
      }
      sections={sections}
      faqs={faqs}
      cta={{
        href: "/tri",
        label: "TRI Add-on and 3-Exam Complete",
        labelHi: "TRI कोर्स देखें",
        text: "The TRI Add-on covers the GS units beyond Lower PCS (urbanization, agriculture, statistics & graphs, environment, sports) with 3 mocks on the TRI pattern. The 3-Exam Complete adds the full Lower PCS + RO/ARO course. General Hindi is not included.",
        textHi: "TRI Add-on में लोअर पीसीएस से अलग GS इकाइयाँ (नगरीकरण, कृषि, सांख्यिकी व ग्राफ़, पर्यावरण, खेल) और TRI पैटर्न के 3 मॉक हैं। 3-Exam Complete में पूरा लोअर पीसीएस + RO/ARO कोर्स भी है। सामान्य हिंदी शामिल नहीं है।",
      }}
      related={[
        { href: "/ukpsc-ro-aro", label: "UKPSC RO/ARO exam guide", labelHi: "RO/ARO परीक्षा गाइड" },
        { href: "/ukpsc-lower-pcs-2026", label: "UKPSC Lower PCS 2026 guide", labelHi: "लोअर पीसीएस 2026 गाइड" },
        { href: "/lower-pcs", label: "Lower PCS + RO/ARO course", labelHi: "लोअर पीसीएस + RO/ARO कोर्स" },
        { href: "/uttarakhand-gk-quiz", label: "Free Uttarakhand GK practice", labelHi: "फ्री उत्तराखंड GK अभ्यास" },
        { href: "/current-affairs", label: "Daily current affairs", labelHi: "दैनिक समसामयिकी" },
      ]}
      sources={[{ href: "https://psc.uk.gov.in", label: "Uttarakhand Public Service Commission (psc.uk.gov.in)", note: "advertisements and results" }]}
    />
  );
}
