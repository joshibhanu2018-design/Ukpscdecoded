/**
 * Official UKPSC objective papers and answer keys (links to psc.uk.gov.in, checked 18 Dec 2026).
 * Used by /ukpsc-previous-year-papers. The tests themselves are in the PYQ Test Series
 * (package pyq-test-series, schema-phase65/66/67): every Upper + Lower PCS paper is free;
 * the other papers are paid, split theme-wise.
 */
const P = "https://psc.uk.gov.in/public/uploads/oldquestionpaper/";
const R = "https://psc.uk.gov.in/public/uploads/results/";
const K = "https://psc.uk.gov.in/public/uploads/answerkey/";

export type PyqPaper = {
  exam: string;
  examHi: string;
  year: number;
  paper: string;
  questions: number;
  paperUrl: string;
  keyUrl?: string;
  keyLabel?: string;
  free: boolean;
};

export const PYQ_PAPERS: PyqPaper[] = [
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2026, paper: "GS Paper I", questions: 150, paperUrl: `${P}578537499.pdf`, keyLabel: "Official key awaited", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2026, paper: "GAT Paper II", questions: 100, paperUrl: `${P}907488726.pdf`, keyLabel: "Official key awaited", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2025, paper: "GS Paper I", questions: 150, paperUrl: `${P}207612864.pdf`, keyUrl: `${R}1308710210.pdf`, keyLabel: "Key after High Court order", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2025, paper: "GAT Paper II", questions: 100, paperUrl: `${P}147859612.pdf`, keyUrl: `${R}2090330953.pdf`, keyLabel: "Final key", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2025, paper: "GAT Paper II (re-exam 10 Sep 2025)", questions: 100, paperUrl: `${P}1666609604.pdf`, keyUrl: `${R}2090330953.pdf`, keyLabel: "Final key", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2024, paper: "GS Paper I", questions: 150, paperUrl: `${P}1629588479.pdf`, keyUrl: `${R}1771958087.pdf`, keyLabel: "Final key", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2024, paper: "GAT Paper II", questions: 100, paperUrl: `${P}1151579226.pdf`, keyUrl: `${R}1771958087.pdf`, keyLabel: "Final key", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2021, paper: "GS Paper I", questions: 150, paperUrl: `${P}1733207239.pdf`, keyUrl: `${R}1098523298.pdf`, keyLabel: "Revised key", free: true },
  { exam: "Upper PCS Prelims", examHi: "अपर पीसीएस प्रारंभिक", year: 2021, paper: "GAT Paper II", questions: 100, paperUrl: `${P}988464283.pdf`, keyUrl: `${R}1098523298.pdf`, keyLabel: "Revised key", free: true },
  { exam: "Lower PCS Prelims", examHi: "लोअर पीसीएस प्रारंभिक", year: 2024, paper: "GS + GAT", questions: 150, paperUrl: `${P}1894143971.pdf`, keyUrl: `${R}181030787.pdf`, keyLabel: "Final key", free: true },
  { exam: "Lower PCS Prelims", examHi: "लोअर पीसीएस प्रारंभिक", year: 2021, paper: "GS + GAT", questions: 150, paperUrl: `${P}160693402.pdf`, keyUrl: `${R}1167938336.pdf`, keyLabel: "Revised key", free: true },
  { exam: "RO/ARO Prelims", examHi: "RO/ARO प्रारंभिक", year: 2023, paper: "GS + GAT", questions: 150, paperUrl: `${P}2073617473.pdf`, keyUrl: `${R}16500364.pdf`, keyLabel: "Final key", free: false },
  { exam: "RO/ARO Mains", examHi: "RO/ARO मुख्य", year: 2023, paper: "General Studies (objective)", questions: 200, paperUrl: `${P}459425364.pdf`, keyUrl: `${K}1917503115.pdf`, keyLabel: "Amended key", free: false },
  { exam: "RO/ARO (Accounts) Prelims", examHi: "RO/ARO (लेखा) प्रारंभिक", year: 2024, paper: "GS, GI & General Hindi", questions: 150, paperUrl: `${P}982492828.pdf`, keyUrl: `${R}1266688834.pdf`, keyLabel: "Final key", free: false },
  { exam: "RO/ARO (Accounts) Prelims", examHi: "RO/ARO (लेखा) प्रारंभिक", year: 2021, paper: "GS, GI & General Hindi", questions: 150, paperUrl: `${P}1521977255.pdf`, keyUrl: `${R}1008331025.pdf`, keyLabel: "Revised key", free: false },
  { exam: "State Election Commission RO", examHi: "राज्य निर्वाचन आयोग RO", year: 2024, paper: "Prelims", questions: 150, paperUrl: `${P}423157025.pdf`, keyUrl: `${R}531948753.pdf`, keyLabel: "Final key", free: false },
  { exam: "State Election Commission RO", examHi: "राज्य निर्वाचन आयोग RO", year: 2024, paper: "Mains General Studies (objective)", questions: 200, paperUrl: `${P}1068346244.pdf`, keyUrl: `${R}621559947.pdf`, keyLabel: "Final key", free: false },
  { exam: "AG Office RO/ARO", examHi: "महाधिवक्ता कार्यालय RO/ARO", year: 2024, paper: "General Knowledge", questions: 200, paperUrl: `${P}160330642.pdf`, keyUrl: `${K}956306142.pdf`, keyLabel: "Amended key", free: false },
  { exam: "AG Office RO/ARO", examHi: "महाधिवक्ता कार्यालय RO/ARO", year: 2021, paper: "General Knowledge", questions: 200, paperUrl: `${P}1628504389.pdf`, keyUrl: `${R}95795072.pdf`, keyLabel: "Final key", free: false },
  { exam: "High Court ARO", examHi: "उच्च न्यायालय ARO", year: 2025, paper: "General Knowledge", questions: 200, paperUrl: `${P}1047449373.pdf`, keyUrl: `${K}345848352.pdf`, keyLabel: "Provisional key", free: false },
];
