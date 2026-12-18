import type { Metadata } from "next";
import Link from "@/components/Link";
import ExamGuide, { Hi, type Faq, type Fact, type GuideSection } from "@/components/ExamGuide";
import AnswerKeyTool, { type KeyPaper } from "@/app/answer-key/AnswerKeyTool";
import answerKey from "@content/answerKeyLowerPcs.json";
import { OG_IMAGE } from "@/lib/seo";

/**
 * UKPSC Lower PCS Prelims 2026 answer key + score calculator.
 * Live before the exam so Google finds it in time; until the key is filled in it
 * collects WhatsApp numbers (Admin → Mock Registrations, source "answer-key",
 * page "/ukpsc-lower-pcs-answer-key-2026").
 * On exam evening: fill content/answerKeyLowerPcs.json, set "published": true,
 * update `updated`/`updatedIso` below and the "Answer key" fact, then merge.
 * Never write a cut-off or official-key date here until it is actually known.
 */

const PATH = "/ukpsc-lower-pcs-answer-key-2026";

export const metadata: Metadata = {
  title: "UKPSC Lower PCS Answer Key 2026 (27 Dec) & Score Calculator",
  description:
    "UKPSC Lower PCS Prelims 2026 answer key for all booklet sets, with a score calculator (¼ negative marking). Key on exam evening, 27 December. Get it on WhatsApp.",
  keywords: [
    "UKPSC Lower PCS answer key 2026",
    "Lower PCS answer key",
    "UKPSC Lower PCS answer key 27 December",
    "Uttarakhand Lower PCS answer key",
    "UKPSC Lower PCS score calculator",
    "UKPSC Lower PCS paper solution",
    "यूकेपीएससी लोअर पीसीएस उत्तर कुंजी 2026",
    "लोअर पीसीएस आंसर की",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    images: [OG_IMAGE],
    title: "UKPSC Lower PCS Answer Key 2026 & Score Calculator",
    description: "Answer key for every booklet set on exam evening (27 Dec), with a score calculator. Hindi and English.",
    url: PATH,
    type: "article",
  },
};

const facts: Fact[] = [
  { label: "Exam", labelHi: "परीक्षा", value: "UKPSC Lower PCS (Combined Lower Subordinate Services) Prelims 2026", valueHi: "UKPSC लोअर पीसीएस (सम्मिलित अवर अधीनस्थ सेवा) प्रारंभिक परीक्षा 2026" },
  { label: "Exam date", labelHi: "परीक्षा तिथि", value: "Sunday 27 December 2026 (as in UKPSC's calendar; check your admit card)", valueHi: "रविवार 27 दिसंबर 2026 (UKPSC कैलेंडर के अनुसार; अपना प्रवेश पत्र देखें)" },
  { label: "Paper", labelHi: "प्रश्नपत्र", value: "150 questions, 150 marks, 2 hours: 100 General Studies + 50 General Aptitude", valueHi: "150 प्रश्न, 150 अंक, 2 घंटे: 100 सामान्य अध्ययन + 50 सामान्य बुद्धि" },
  { label: "Negative marking", labelHi: "ऋणात्मक अंकन", value: "¼ mark cut for each wrong answer; none for a blank", valueHi: "हर गलत उत्तर पर ¼ अंक कटेगा; खाली छोड़े प्रश्न पर नहीं" },
  { label: "Our answer key", labelHi: "हमारी उत्तर कुंजी", value: "On exam evening, 27 December, on this page and on WhatsApp", valueHi: "परीक्षा की शाम, 27 दिसंबर, इसी पेज पर और WhatsApp पर" },
  { label: "Official answer key", labelHi: "आधिकारिक उत्तर कुंजी", value: "Published by UKPSC on psc.uk.gov.in after the exam", valueHi: "परीक्षा के बाद UKPSC द्वारा psc.uk.gov.in पर जारी" },
];

const sections: GuideSection[] = [
  {
    id: "how-to-check",
    h: "How to check your score",
    hHi: "अपना स्कोर कैसे जांचें",
    en: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Keep your question booklet and note your booklet series (set) printed on it.</li>
        <li>On exam evening, open this page, pick your set and tap the answer you marked for each question.</li>
        <li>The calculator shows right, wrong and blank answers and your score after ¼ negative marking.</li>
      </ol>
    ),
    hi: (
      <Hi>
        <ol className="list-decimal space-y-2 pl-5">
          <li>अपनी प्रश्न पुस्तिका संभाल कर रखें और उस पर छपी बुकलेट सीरीज़ (सेट) नोट करें।</li>
          <li>परीक्षा की शाम यह पेज खोलें, अपना सेट चुनें और हर प्रश्न का अपना उत्तर दबाएं।</li>
          <li>कैलकुलेटर सही, गलत और खाली उत्तर तथा ¼ नेगेटिव मार्किंग के बाद आपका स्कोर दिखाएगा।</li>
        </ol>
      </Hi>
    ),
  },
  {
    id: "marking",
    h: "How the marks are counted",
    hHi: "अंक कैसे गिने जाते हैं",
    en: (
      <p>
        Each question carries 1 mark. A wrong answer loses ¼ mark, a blank loses nothing. Example: 100 right, 30 wrong and 20
        blank gives 100 − (30 × 0.25) = <strong className="text-white">92.5 marks</strong>.
      </p>
    ),
    hi: (
      <Hi>
        <p>
          हर प्रश्न 1 अंक का है। गलत उत्तर पर ¼ अंक कटता है, खाली छोड़ने पर कुछ नहीं। उदाहरण: 100 सही, 30 गलत और 20 खाली =
          100 − (30 × 0.25) = <strong>92.5 अंक</strong>।
        </p>
      </Hi>
    ),
  },
  {
    id: "official-key",
    h: "Official answer key and objections",
    hHi: "आधिकारिक उत्तर कुंजी और आपत्ति",
    en: (
      <p>
        Our key is unofficial and prepared by our team. UKPSC publishes its own provisional answer key on psc.uk.gov.in and
        gives a window to file objections; the final result is based on the Commission&apos;s final key. If our key and the
        official key differ on a question, go by the official key.
      </p>
    ),
    hi: (
      <Hi>
        <p>
          हमारी उत्तर कुंजी अनौपचारिक है और हमारी टीम ने तैयार की है। UKPSC अपनी अनंतिम उत्तर कुंजी psc.uk.gov.in पर जारी करता
          है और आपत्ति दर्ज करने का समय देता है; अंतिम परिणाम आयोग की अंतिम उत्तर कुंजी पर आधारित होता है। किसी प्रश्न पर अंतर हो
          तो आधिकारिक कुंजी ही मानें।
        </p>
      </Hi>
    ),
  },
  {
    id: "after-prelims",
    h: "After the prelims: start mains and RO/ARO",
    hHi: "प्रीलिम्स के बाद: मुख्य परीक्षा और RO/ARO",
    en: (
      <p>
        Lower PCS mains is a written exam of 600 marks: General Hindi 100, Essay 100, General Studies I 200 and General
        Studies II 200, then a 75-mark interview. The RO/ARO prelims has the same 150-question syllabus, so your preparation
        carries straight over. See the <Link href="/ukpsc-lower-pcs-2026" className="text-saffron-300 underline">Lower PCS guide</Link>{" "}
        and the <Link href="/ukpsc-ro-aro" className="text-saffron-300 underline">RO/ARO guide</Link>.
      </p>
    ),
    hi: (
      <Hi>
        <p>
          लोअर पीसीएस मुख्य परीक्षा 600 अंकों की लिखित परीक्षा है: सामान्य हिंदी 100, निबंध 100, सामान्य अध्ययन I 200 और
          सामान्य अध्ययन II 200, फिर 75 अंकों का साक्षात्कार। RO/ARO प्रारंभिक परीक्षा का पाठ्यक्रम भी यही 150 प्रश्नों वाला है,
          इसलिए आपकी तैयारी सीधे काम आएगी।
        </p>
      </Hi>
    ),
  },
];

const faqs: Faq[] = [
  {
    q: "When will the UKPSC Lower PCS 2026 answer key come?",
    qHi: "UKPSC लोअर पीसीएस 2026 की उत्तर कुंजी कब आएगी?",
    a: "Our unofficial answer key comes on this page on exam evening, 27 December 2026. UKPSC publishes the official provisional key on psc.uk.gov.in after the exam.",
    aHi: "हमारी अनौपचारिक उत्तर कुंजी परीक्षा की शाम, 27 दिसंबर 2026 को इसी पेज पर आएगी। आधिकारिक अनंतिम कुंजी परीक्षा के बाद UKPSC psc.uk.gov.in पर जारी करता है।",
  },
  {
    q: "Is there negative marking in the Lower PCS prelims?",
    qHi: "क्या लोअर पीसीएस प्रीलिम्स में नेगेटिव मार्किंग है?",
    a: "Yes. One quarter of a question's mark is cut for each wrong answer. A question left blank gets zero, with no penalty.",
    aHi: "हाँ। हर गलत उत्तर पर प्रश्न के अंक का एक चौथाई कटता है। खाली छोड़े प्रश्न पर शून्य, कोई कटौती नहीं।",
  },
  {
    q: "How do I calculate my Lower PCS score?",
    qHi: "लोअर पीसीएस में अपना स्कोर कैसे निकालें?",
    a: "Score = right answers − (wrong answers × 0.25). Use the calculator on this page: pick your booklet set and tap your answers.",
    aHi: "स्कोर = सही उत्तर − (गलत उत्तर × 0.25)। इस पेज के कैलकुलेटर में अपना बुकलेट सेट चुनें और उत्तर दबाएं।",
  },
  {
    q: "Is this the official answer key?",
    qHi: "क्या यह आधिकारिक उत्तर कुंजी है?",
    a: "No. It is an unofficial key prepared by UKPSC Decoded to help you estimate your score. The result is based on UKPSC's final official key.",
    aHi: "नहीं। यह UKPSC Decoded की अनौपचारिक कुंजी है, ताकि आप अपने स्कोर का अनुमान लगा सकें। परिणाम UKPSC की अंतिम आधिकारिक कुंजी पर आधारित होता है।",
  },
];

export default function LowerPcsAnswerKeyPage() {
  const papers = (answerKey.papers as KeyPaper[]).filter((p) => p.questions > 0);
  // Published only when at least one set of one paper is actually filled in.
  const ready = papers.some((p) => Object.values(p.sets).some((s) => s.trim().length > 0));
  const published = answerKey.published === true && ready;

  return (
    <ExamGuide
      path={PATH}
      crumb="Lower PCS Answer Key 2026"
      kicker="Answer key · Score calculator · 27 December 2026"
      title="UKPSC Lower PCS Answer Key 2026"
      titleHi="UKPSC लोअर पीसीएस उत्तर कुंजी 2026"
      intro={
        published
          ? "Our answer key for the Lower PCS Prelims of 27 December 2026 is up. Pick your booklet set, tap your answers and see your score with ¼ negative marking."
          : "Our answer key and score calculator for the Lower PCS Prelims of 27 December 2026 come on this page on exam evening. Leave your WhatsApp number and we will send it to you."
      }
      introHi={
        published
          ? "27 दिसंबर 2026 की लोअर पीसीएस प्रारंभिक परीक्षा की हमारी उत्तर कुंजी आ गई है। अपना बुकलेट सेट चुनें, उत्तर दबाएं और ¼ नेगेटिव मार्किंग के साथ स्कोर देखें।"
          : "27 दिसंबर 2026 की लोअर पीसीएस प्रारंभिक परीक्षा की हमारी उत्तर कुंजी और स्कोर कैलकुलेटर परीक्षा की शाम इसी पेज पर आएंगे। अपना WhatsApp नंबर दें, हम आपको भेज देंगे।"
      }
      updated="18 Dec 2026"
      updatedIso="2026-12-18"
      top={
        <AnswerKeyTool
          published={published}
          papers={published ? papers : []}
          page={PATH}
          leadKey="ukd-answer-key-lead-lower-2026"
        />
      }
      facts={facts}
      factsNote="Pattern as in UKPSC's Lower PCS 2026 advertisement. Our key is unofficial; the official key is on psc.uk.gov.in."
      sections={sections}
      faqs={faqs}
      cta={{
        href: "/lower-pcs",
        label: "Lower PCS + RO/ARO course",
        labelHi: "कोर्स देखें",
        text: "Going for mains or RO/ARO next? One course covers both: video lessons with PDF notes, full-length tests and CSAT. Made by Bhanu Joshi, UKPSC Rank 9.",
        textHi: "आगे मुख्य परीक्षा या RO/ARO? एक कोर्स दोनों के लिए: PDF नोट्स के साथ वीडियो, फुल लेंथ टेस्ट और CSAT।",
      }}
      related={[
        { href: "/ukpsc-lower-pcs-2026", label: "UKPSC Lower PCS 2026 guide", labelHi: "लोअर पीसीएस 2026 गाइड" },
        { href: "/lower-pcs/full-length-tests", label: "Lower PCS full-length tests", labelHi: "लोअर पीसीएस फुल लेंथ टेस्ट" },
        { href: "/ukpsc-ro-aro", label: "UKPSC RO/ARO exam guide", labelHi: "RO/ARO परीक्षा गाइड" },
        { href: "/ukpsc-previous-year-papers", label: "Previous year papers", labelHi: "पिछले वर्ष के प्रश्नपत्र" },
        { href: "/answer-key", label: "Upper PCS 2026 answer key", labelHi: "अपर पीसीएस 2026 उत्तर कुंजी" },
      ]}
      sources={[{ href: "https://psc.uk.gov.in", label: "Uttarakhand Public Service Commission (psc.uk.gov.in)", note: "admit cards, official answer keys, results" }]}
    />
  );
}
