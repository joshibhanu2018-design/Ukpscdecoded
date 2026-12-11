/**
 * Exam details for TRI and RO/ARO, as given by the owner on 10 Dec 2026
 * (revised UKPSC calendar). Shown on /tri, /lower-pcs and /ukpsc-ro-aro;
 * the dates also drive the Telegram countdowns (src/lib/telegramMcq.ts).
 * When UKPSC changes a date, change it here (and the guide page text).
 */

/** Exam dates, YYYY-MM-DD (IST). All tentative until UKPSC confirms. */
export const EXAM_DATES = {
  lowerPcsPrelims: "2026-12-27",
  tri: "2027-04-25",
  roAroPrelims: "2027-05-30",
  roAroAccountsPrelims: "2027-06-06",
} as const;

export type InfoItem = { label?: string; text: string; sub?: string[] };
export type InfoTable = { head: string[]; rows: string[][] };
export type InfoStage = { title: string; points?: InfoItem[]; table?: InfoTable; after?: InfoItem[] };
export type ExamInfo = {
  id: string;
  title: string;
  highlights: InfoItem[];
  eligibility: InfoItem[];
  patternTitle: string;
  patternIntro?: string;
  stages: InfoStage[];
  syllabus: InfoItem[];
  /** What our courses cover for this exam (owner-confirmed). */
  course: InfoItem[];
};

/**
 * TRI Paper II (General Studies, 200 marks): unit-wise marks, as given by the
 * owner on 11 Dec 2026 from the 2026 syllabus. The three groups add up to
 * 135 + 55 + 10 = 200.
 */
export const TRI_PAPER2_UNITS: InfoTable = {
  head: ["Part", "Unit", "Marks"],
  rows: [
    ["A. National", "Current events (state, national, global; schemes; appointments)", "20"],
    ["", "Science & environment (everyday science, digital technology, ecology)", "20"],
    ["", "Urbanization (74th Amendment, municipal finance, smart cities, solid & plastic waste rules, urban livelihood schemes, citizen IT tools)", "20"],
    ["", "Indian history (ancient, medieval, modern, reform movements, freedom struggle)", "15"],
    ["", "Indian Constitution (basics, fundamental rights & duties, union & state institutions)", "15"],
    ["", "Indian geography (physical, rivers, climate, resources, population)", "15"],
    ["", "Polity & economy (governance, planning, budget, development policy)", "10"],
    ["", "Indian agriculture (crops, land reforms, soil health, organic farming, safe pesticide use)", "10"],
    ["", "Sports & games (tournaments, awards, athletes)", "10"],
    ["B. Uttarakhand", "Administration & economy (state polity, local self-government, Thokdari, Van Panchayat, Nayabad, Nazul, land reforms)", "15"],
    ["", "History (Katyuri, Chand, Parmar, Gorkha and British rule, statehood movement)", "10"],
    ["", "Culture (castes, tribes, Jagar, folk songs & dances, fairs, festivals, crafts, literature)", "10"],
    ["", "Geography (Himalaya, river basins, climate, forests, horticulture, irrigation, hydropower, census)", "10"],
    ["", "State resources (human resources, education, herbs, minerals, tourism, small industries, GSDP, budget)", "10"],
    ["C. Data", "Statistical analysis (tables, charts, graphs, diagrams; conclusions and inconsistencies)", "10"],
    ["Total", "15 units", "200"],
  ],
};

export const TRI_INFO: ExamInfo = {
  id: "tri-exam",
  title: "UKPSC Tax & Revenue Inspector (TRI) Exam 2026–27",
  highlights: [
    { label: "Conducting Body", text: "Uttarakhand Public Service Commission (UKPSC)" },
    { label: "Department", text: "Urban Development Department (Uttarakhand Palika Centralised Revenue Service)" },
    { label: "Proposed Exam Date", text: "25 April 2027 (Sunday) (Tentative, as per revised UKPSC calendar)" },
    { label: "Pay Scale", text: "Level-5 (₹29,200 – ₹92,300 / Grade Pay ₹2,800)" },
    {
      label: "Selection Process",
      text: "Single-Stage Objective Written Exam + Document Verification (No Mains, No Interview)",
    },
  ],
  eligibility: [
    { label: "Educational Qualification", text: "Bachelor’s degree in any discipline from a recognized university." },
    {
      label: "Age Limit",
      text: "21 to 42 years (Age relaxation applicable for Uttarakhand reserved categories as per state rules).",
    },
  ],
  patternTitle: "Exam Pattern (300 Marks)",
  patternIntro:
    "The selection is based solely on a single-day objective written examination consisting of two papers:",
  stages: [
    {
      title: "",
      table: {
        head: ["Paper", "Subject", "Questions", "Marks", "Duration"],
        rows: [
          ["Paper I", "General Hindi (Objective)", "100", "100", "2 Hours"],
          ["Paper II", "General Studies & Uttarakhand GK (Objective)", "200", "200", "3 Hours"],
          ["Total", "", "300", "300", "5 Hours"],
        ],
      },
      after: [{ label: "Negative Marking", text: "1/4th (0.25) mark deducted for each wrong answer." }],
    },
    { title: "Paper II (General Studies): unit-wise marks", table: TRI_PAPER2_UNITS },
  ],
  syllabus: [
    {
      label: "General Hindi",
      text: "Varnamala, Sandhi, Samas, Tatsam-Tadbhav, Paryayvachi, Vilom, Muhavare & Lokoktiyan, Idioms, and Sentence Correction.",
    },
    {
      label: "General Studies",
      text: "Indian History & National Movement, Indian Polity & Constitution, Indian & World Geography, Economy, General Science & Environment, and National/International Current Affairs.",
    },
    {
      label: "Uttarakhand Special",
      text: "History, Geography, Culture, Economy, and Government Schemes of Uttarakhand.",
    },
  ],
  course: [
    {
      label: "General Studies & Uttarakhand GK (Paper II)",
      text: "The Lower PCS course (65+ video lessons with PDF notes, 67 tests) plus the TRI Add-on for the topics Lower PCS doesn’t cover (urbanization, agriculture, statistics & graphs, environment, sports) and 3 TRI Full Length Tests (200 questions each, with live rank lists). The 3-Exam Complete has both.",
    },
    { label: "Not included", text: "General Hindi (Paper I)." },
  ],
};

export const RO_ARO_INFO: ExamInfo = {
  id: "ro-aro-exam",
  title: "UKPSC Review Officer (RO) & Assistant Review Officer (ARO) Exam 2026–27",
  highlights: [
    { label: "Conducting Body", text: "Uttarakhand Public Service Commission (UKPSC)" },
    {
      label: "Offices",
      text: "Uttarakhand Secretariat, UKPSC, State Election Commission, Revenue Council & Advocate General Office",
    },
    {
      label: "Proposed Prelims Exam Date",
      text: "30 May 2027 (Sunday) (RO/ARO Accounts Prelims: 06 June 2027) (Tentative)",
    },
    {
      label: "Pay Scale",
      text: "",
      sub: ["Review Officer (RO): Level-7 (₹44,900 – ₹1,42,400)", "Assistant Review Officer (ARO): Level-6 (₹35,400 – ₹1,12,400)"],
    },
    {
      label: "Selection Process",
      text: "Prelims (Objective) → Mains (Objective + Descriptive) → Practical Skill Test (Typing & Computer Knowledge)",
    },
  ],
  eligibility: [
    {
      label: "Educational Qualification",
      text: "Bachelor’s degree in any stream from a recognized university (B.Com/Accountancy required for RO/ARO Accounts posts).",
    },
    {
      label: "Typing & Computer Skills",
      text: "Minimum 4,000 key depressions per hour (KDPH) in Hindi typing on computer (English typing at 8,000–9,000 KDPH is preferential for Secretariat/Commission posts and mandatory for certain offices). Working knowledge of Windows, Internet, MS Word, and MS Excel is required.",
    },
    { label: "Age Limit", text: "21 to 42 years (Upper age relaxation applicable as per Uttarakhand government norms)." },
  ],
  patternTitle: "Exam Pattern",
  stages: [
    {
      title: "Stage 1: Preliminary Examination (Screening – 150 Marks)",
      points: [
        { label: "Paper", text: "General Studies & General Intelligence (Objective)" },
        { label: "Questions & Marks", text: "150 Questions | 150 Marks | Duration: 2 Hours" },
        { label: "Note", text: "Qualifying in nature; 0.25 negative marking applies." },
      ],
    },
    {
      title: "Stage 2: Main Examination (400 Marks – Merit Determining)",
      table: {
        head: ["Paper", "Subject", "Type", "Marks", "Duration"],
        rows: [
          ["Paper I", "General Studies", "Objective", "200", "3 Hours"],
          ["Paper II", "Hindi Composition", "Descriptive", "100", "3 Hours"],
          ["Paper III", "Essay Writing", "Descriptive", "100", "3 Hours"],
          ["Total", "", "", "400", ""],
        ],
      },
    },
    {
      title: "Stage 3: Practical Skill Test (Qualifying)",
      points: [
        { label: "Computer Basic Knowledge Test", text: "100 Marks (1 Hour – Qualifying)" },
        { label: "Typing Test", text: "10 Minutes (Qualifying)" },
      ],
    },
  ],
  syllabus: [
    {
      label: "Prelims & Mains GS",
      text: "History, Polity, Geography, Economy, Science & Tech, Current Affairs, Reasoning/Aptitude, and comprehensive Uttarakhand GK.",
    },
    {
      label: "Mains Descriptive (Paper II & III)",
      text: "Official letter writing (Shaskiya/Ardh-Shaskiya Patra), tabular summaries, administrative glossary (Hindi-English/English-Hindi), and structured essay writing on Uttarakhand & national issues.",
    },
  ],
  course: [
    {
      label: "Prelims",
      text: "65+ video lessons with PDF notes, 67 tests including 10 full-length tests, General Aptitude (CSAT) classes and 12 CSAT sectional tests.",
    },
    {
      label: "Mains",
      text: "The same GS lessons and tests prepare you for Paper I (General Studies), and 3 essay classes cover Paper III (Essay Writing).",
    },
  ],
};
