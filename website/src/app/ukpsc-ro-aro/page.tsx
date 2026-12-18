import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import Link from "@/components/Link";
import ExamGuide, { type Faq, type Fact, type GuideSection } from "@/components/ExamGuide";

/**
 * Free guide: UKPSC RO/ARO (Review Officer / Assistant Review Officer).
 * As of 10 Dec 2026 the advertisement is not out; the proposed dates, pattern,
 * pay and eligibility are as given by the owner (revised UKPSC calendar, see
 * src/lib/examInfo.ts). Add posts and fee when UKPSC publishes the advertisement.
 */

const PATH = "/ukpsc-ro-aro";

export const metadata: Metadata = {
  title: "UKPSC RO/ARO 2026-27: Exam Pattern, Syllabus, Notification & Preparation",
  description:
    "UKPSC Review Officer / Assistant Review Officer (RO/ARO) 2026-27 in Hindi and English: prelims 30 May 2027 (tentative), 150 questions in 2 hours, mains 400 marks, typing test, pay, age limit and how to prepare.",
  keywords: [
    "UKPSC RO ARO",
    "UKPSC RO ARO 2026",
    "UKPSC RO ARO syllabus",
    "UKPSC RO ARO exam pattern",
    "Uttarakhand Review Officer exam",
    "समीक्षा अधिकारी सहायक समीक्षा अधिकारी उत्तराखंड",
    "UKPSC आरओ एआरओ सिलेबस",
  ],
  alternates: { canonical: PATH },
  openGraph: { images: [OG_IMAGE],
    title: "UKPSC RO/ARO 2026-27: Pattern, Syllabus & Preparation",
    description: "Same prelims syllabus as Lower PCS: 150 questions, 2 hours. Guide in Hindi and English.",
    url: PATH,
    type: "article",
  },
};

const facts: Fact[] = [
  { label: "Exam", labelHi: "परीक्षा", value: "Review Officer / Assistant Review Officer (RO/ARO)", valueHi: "समीक्षा अधिकारी / सहायक समीक्षा अधिकारी" },
  { label: "Conducted by", labelHi: "आयोजक", value: "Uttarakhand Public Service Commission (UKPSC)", valueHi: "उत्तराखंड लोक सेवा आयोग" },
  {
    label: "2026 notification",
    labelHi: "2026 अधिसूचना",
    value: "Not released yet (as of 10 Dec 2026)",
    valueHi: "अभी जारी नहीं (10 दिसंबर 2026 तक)",
  },
  { label: "Prelims", labelHi: "प्रारंभिक परीक्षा", value: "Proposed 30 May 2027 (Sunday), tentative; RO/ARO Accounts prelims 06 June 2027", valueHi: "30 मई 2027 (रविवार) प्रस्तावित, संभावित; RO/ARO लेखा प्रारंभिक 06 जून 2027" },
  { label: "Prelims paper", labelHi: "प्रारंभिक प्रश्नपत्र", value: "150 questions in 2 hours: 100 General Studies + 50 General Aptitude", valueHi: "2 घंटे में 150 प्रश्न: 100 सामान्य अध्ययन + 50 सामान्य बुद्धि" },
  { label: "Mains", labelHi: "मुख्य परीक्षा", value: "400 marks: General Studies (objective, 200) + Hindi Composition (descriptive, 100) + Essay Writing (descriptive, 100), 3 hours each", valueHi: "400 अंक: सामान्य अध्ययन (वस्तुनिष्ठ, 200) + हिंदी रचना (वर्णनात्मक, 100) + निबंध लेखन (वर्णनात्मक, 100), प्रत्येक 3 घंटे" },
  { label: "Skill test", labelHi: "कौशल परीक्षा", value: "Computer basic knowledge test (100 marks, 1 hour) + typing test (10 minutes), both qualifying; Hindi typing at least 4,000 KDPH", valueHi: "कंप्यूटर बेसिक ज्ञान परीक्षा (100 अंक, 1 घंटा) + टाइपिंग टेस्ट (10 मिनट), दोनों क्वालिफाइंग; हिंदी टाइपिंग न्यूनतम 4,000 KDPH" },
  { label: "Pay scale", labelHi: "वेतनमान", value: "RO: Level-7 (₹44,900 – ₹1,42,400); ARO: Level-6 (₹35,400 – ₹1,12,400)", valueHi: "RO: लेवल-7 (₹44,900 – ₹1,42,400); ARO: लेवल-6 (₹35,400 – ₹1,12,400)" },
  { label: "Eligibility", labelHi: "पात्रता", value: "Bachelor’s degree in any stream (B.Com/Accountancy for Accounts posts); age 21 to 42 years", valueHi: "किसी भी विषय में स्नातक (लेखा पदों के लिए B.Com/लेखाशास्त्र); आयु 21 से 42 वर्ष" },
  { label: "Same as", labelHi: "किसके समान", value: <Link href="/ukpsc-lower-pcs-2026" className="text-saffron-300 underline">Lower PCS prelims syllabus</Link>, valueHi: "लोअर पीसीएस प्रारंभिक पाठ्यक्रम" },
];

const sections: GuideSection[] = [
  {
    id: "pattern",
    h: "RO/ARO exam pattern",
    hHi: "RO/ARO परीक्षा पैटर्न",
    en: (
      <>
        <p>
          The RO/ARO prelims has the same pattern and syllabus as the Lower PCS prelims: 150 questions in 2 hours, 100 from General
          Studies and 50 from General Aptitude (reasoning and maths), with negative marking for wrong answers.
        </p>
        <p>
          The prelims is a qualifying screening test (0.25 negative marking). Candidates who clear it write the 400-mark mains, which decides the merit, followed by a qualifying computer and typing test. In the 2023 cycle, 2,285
          candidates qualified the prelims for the mains, and UKPSC held a typing test after the mains result.
        </p>
      </>
    ),
    hi: (
      <>
        <p>
          RO/ARO प्रारंभिक परीक्षा का पैटर्न और पाठ्यक्रम लोअर पीसीएस प्रारंभिक जैसा ही है: 2 घंटे में 150 प्रश्न, 100 सामान्य अध्ययन और 50 सामान्य
          बुद्धि (रीज़निंग और गणित), गलत उत्तर पर ऋणात्मक अंकन।
        </p>
        <p>
          प्रारंभिक परीक्षा क्वालिफाइंग (स्क्रीनिंग) है, 0.25 ऋणात्मक अंकन के साथ। इसे पास करने वाले 400 अंकों की मुख्य परीक्षा देते हैं, जिससे मेरिट बनती है, फिर क्वालिफाइंग कंप्यूटर और टाइपिंग टेस्ट होता है। 2023 की भर्ती में 2,285 अभ्यर्थी मुख्य परीक्षा के लिए
          सफल हुए थे, और मुख्य परिणाम के बाद UKPSC ने टाइपिंग टेस्ट लिया था।
        </p>
      </>
    ),
  },
  {
    id: "syllabus",
    h: "RO/ARO prelims syllabus",
    hHi: "RO/ARO प्रारंभिक पाठ्यक्रम",
    en: (
      <>
        <p>
          General Studies covers Indian history and the freedom movement, Indian polity and economy, geography of India, general science,
          current events, and the history, culture, geography and economy of Uttarakhand. General Aptitude covers reasoning, number series
          and arithmetic.
        </p>
        <p>
          The full topic list is on our <Link href="/ukpsc-lower-pcs-2026#syllabus" className="text-saffron-300 underline">Lower PCS 2026 guide</Link>.
        </p>
      </>
    ),
    hi: (
      <p>
        सामान्य अध्ययन में भारत का इतिहास और स्वतंत्रता आंदोलन, भारतीय राजव्यवस्था और अर्थव्यवस्था, भारत का भूगोल, सामान्य विज्ञान, समसामयिकी
        तथा उत्तराखंड का इतिहास, संस्कृति, भूगोल और अर्थव्यवस्था आते हैं। सामान्य बुद्धि में रीज़निंग, संख्या श्रृंखला और अंकगणित।
      </p>
    ),
  },
  {
    id: "prepare",
    h: "Prepare for Lower PCS and RO/ARO together",
    hHi: "लोअर पीसीएस और RO/ARO की तैयारी साथ में",
    en: (
      <>
        <p>
          Lower PCS prelims comes first (proposed for 27 December 2026), and the RO/ARO prelims is proposed for 30 May 2027 (tentative). Because the syllabus is the same, everything you prepare for it
          carries straight into RO/ARO. After Lower PCS, spend the extra months on full mocks, General Aptitude speed and Uttarakhand
          current affairs. The <Link href="/ukpsc-tri" className="text-saffron-300 underline">TRI exam</Link> (25 April 2027, tentative) shares most of this General Studies too.
        </p>
        <p>
          Practise for free: the <Link href="/lower-pcs" className="text-saffron-300 underline">free Lower PCS mock</Link> follows the same
          150-question pattern.
        </p>
      </>
    ),
    hi: (
      <p>
        पहले लोअर पीसीएस प्रारंभिक (27 दिसंबर 2026 प्रस्तावित) है, और RO/ARO प्रारंभिक 30 मई 2027 (संभावित) को प्रस्तावित है। पाठ्यक्रम एक होने से उसकी पूरी तैयारी RO/ARO में काम आती है। लोअर पीसीएस के बाद
        के महीनों में फुल मॉक, सामान्य बुद्धि की गति और उत्तराखंड समसामयिकी पर ध्यान दें।
      </p>
    ),
  },
];

const faqs: Faq[] = [
  {
    q: "Is the UKPSC RO/ARO 2026 notification out?",
    qHi: "क्या UKPSC RO/ARO 2026 की अधिसूचना आ गई है?",
    a: "Not yet, as of 10 December 2026. The revised UKPSC calendar proposes the prelims on 30 May 2027 (RO/ARO Accounts on 06 June 2027), both tentative. This page will be updated when UKPSC publishes the advertisement on psc.uk.gov.in.",
    aHi: "10 दिसंबर 2026 तक नहीं। संशोधित UKPSC कैलेंडर में प्रारंभिक परीक्षा 30 मई 2027 (RO/ARO लेखा 06 जून 2027) प्रस्तावित है, दोनों संभावित। UKPSC द्वारा psc.uk.gov.in पर विज्ञापन जारी होते ही यह पेज अपडेट होगा।",
  },
  {
    q: "Is the RO/ARO syllabus the same as Lower PCS?",
    qHi: "क्या RO/ARO का पाठ्यक्रम लोअर पीसीएस जैसा है?",
    a: "Yes, for the prelims: 150 questions in 2 hours, 100 General Studies and 50 General Aptitude. One preparation covers both exams.",
    aHi: "हाँ, प्रारंभिक परीक्षा के लिए: 2 घंटे में 150 प्रश्न, 100 सामान्य अध्ययन और 50 सामान्य बुद्धि। एक तैयारी से दोनों परीक्षाएँ।",
  },
  {
    q: "Is there a typing test for UKPSC RO/ARO?",
    qHi: "क्या UKPSC RO/ARO में टाइपिंग टेस्ट होता है?",
    a: "Yes. After the mains there is a qualifying practical skill test: a computer basic knowledge test (100 marks, 1 hour) and a 10-minute typing test. Hindi typing of at least 4,000 key depressions per hour is needed (English at 8,000–9,000 KDPH is preferred for Secretariat/Commission posts and needed for certain offices). Check the exact rule in the new advertisement.",
    aHi: "हाँ। मुख्य परीक्षा के बाद क्वालिफाइंग कौशल परीक्षा होती है: कंप्यूटर बेसिक ज्ञान परीक्षा (100 अंक, 1 घंटा) और 10 मिनट का टाइपिंग टेस्ट। हिंदी टाइपिंग में न्यूनतम 4,000 की-डिप्रेशन प्रति घंटा चाहिए (सचिवालय/आयोग पदों के लिए अंग्रेज़ी 8,000–9,000 KDPH को वरीयता, कुछ कार्यालयों में अनिवार्य)। सटीक नियम नए विज्ञापन में देखें।",
  },
];

export default function RoAroGuidePage() {
  return (
    <ExamGuide
      path={PATH}
      crumb="UKPSC RO/ARO"
      kicker="Review Officer · Assistant Review Officer"
      title="UKPSC RO/ARO 2026-27: Exam Pattern, Syllabus and Preparation"
      titleHi="UKPSC RO/ARO 2026-27: परीक्षा पैटर्न, पाठ्यक्रम और तैयारी"
      intro="The UKPSC Review Officer and Assistant Review Officer prelims has the same syllabus as Lower PCS. Here is the pattern, the notification status and how to prepare for both exams together."
      introHi="UKPSC समीक्षा अधिकारी और सहायक समीक्षा अधिकारी प्रारंभिक परीक्षा का पाठ्यक्रम लोअर पीसीएस जैसा है। यहाँ पैटर्न, अधिसूचना की स्थिति और दोनों परीक्षाओं की साथ तैयारी का तरीका है।"
      updated="10 Dec 2026"
      updatedIso="2026-12-10"
      facts={facts}
      sections={sections}
      faqs={faqs}
      cta={{
        href: "/lower-pcs",
        label: "Lower PCS + RO/ARO course",
        labelHi: "कोर्स देखें",
        text: "One course, two exams: 65+ video lessons with PDF notes, 67 tests (10 full-length), CSAT classes, 12 CSAT sectional tests and 3 essay classes for the mains, valid till 30 June 2027.",
        textHi: "एक कोर्स, दो परीक्षाएँ: PDF नोट्स के साथ 65+ वीडियो, 67 टेस्ट (10 फुल लेंथ), CSAT क्लास, 12 CSAT सेक्शनल टेस्ट और मुख्य परीक्षा के लिए 3 निबंध क्लास, 30 जून 2027 तक मान्य।",
      }}
      related={[
        { href: "/ukpsc-lower-pcs-2026", label: "UKPSC Lower PCS 2026 guide", labelHi: "लोअर पीसीएस 2026 गाइड" },
        { href: "/ukpsc-tri", label: "UKPSC TRI exam guide", labelHi: "TRI परीक्षा गाइड" },
        { href: "/ukpsc-previous-year-papers", label: "Previous year papers", labelHi: "पिछले वर्ष के प्रश्नपत्र" },
        { href: "/uttarakhand-gk-quiz", label: "Free Uttarakhand GK practice", labelHi: "फ्री उत्तराखंड GK अभ्यास" },
        { href: "/current-affairs", label: "Daily current affairs", labelHi: "दैनिक समसामयिकी" },
      ]}
      sources={[{ href: "https://psc.uk.gov.in", label: "Uttarakhand Public Service Commission (psc.uk.gov.in)", note: "advertisements and results" }]}
    />
  );
}
