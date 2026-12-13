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
  /** Line under the box; default: the UKPSC calendar note. */
  note?: string;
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

/**
 * UKSSSC Group C (13 Dec 2026). Facts from advertisements 80/2026, 84/2026 and
 * 87/2026 as reported by exam portals on 11 Dec 2026 (the official PDFs are
 * scans), plus our own count of the 2025 papers. Not confirmed, so left out:
 * marks for computer/CA inside GS, the uniformed paper's section split.
 */
export const UKSSSC_INFO: ExamInfo = {
  id: "about",
  title: "UKSSSC Group C Exams 2026–27",
  highlights: [
    { label: "Conducting Body", text: "Uttarakhand Subordinate Service Selection Commission (UKSSSC)" },
    {
      label: "Graduate level (Advt 87/2026)",
      text: "293 posts: Gram Panchayat Vikas Adhikari 91, Supervisor 76, Patwari 60, Lekhpal 2 and more. Apply 11 Dec 2026 to 10 Jan 2027; written exam 23 May 2027 (tentative).",
    },
    {
      label: "Uniformed posts (Advt 84/2026)",
      text: "1,694 posts: Constable (Civil Police, PAC/IRB), Fireman, Forest Guard 171, Special Tiger Guard 75, Jail Guard and more. Apply 8 to 30 Dec 2026; written exam 4 April 2027 (tentative). Merit = written 75% + PET 25%.",
    },
    {
      label: "Inter level (Advt 80/2026)",
      text: "553 posts such as Junior Assistant and Computer Operator: 12th pass + Hindi typing (4,000 key depressions per hour).",
    },
    { label: "Always check", text: "Dates and conditions in the official UKSSSC notice before applying." },
  ],
  eligibility: [
    { label: "Graduate level age", text: "21 to 42 years (Patwari 21 to 28, Lekhpal 21 to 35), counted on 1 July 2026." },
    { label: "Uniformed age", text: "Mostly 18 to 25 years (Forest Guard and Tiger Guard 18 to 28, Jail Guard 21 to 35); PST + PET." },
    {
      label: "Age relaxation (Uttarakhand candidates)",
      text: "SC, ST, OBC and dependants of freedom fighters +5 years; Divyang +10 years.",
    },
    {
      label: "Skilled sportspersons",
      text: "4% horizontal reservation under Uttarakhand Act No. 9 of 2024 (amended 2025).",
    },
  ],
  patternTitle: "Written Exam Pattern (Graduate & Inter level)",
  patternIntro: "One objective OMR paper. 1/4 mark is deducted for each wrong answer.",
  stages: [
    {
      title: "",
      table: {
        head: ["Part", "Questions / Marks", "In the 2025 papers"],
        rows: [
          ["Uttarakhand General Knowledge", "40", "40"],
          ["General Knowledge & General Studies", "40", "30 GS (about 4 computer) + 10 reasoning"],
          ["General Hindi", "20", "20 (about 7-8 on Garhwali-Kumaoni)"],
          ["Total", "100 (2 hours)", ""],
        ],
      },
      after: [{ label: "Qualifying marks", text: "45% (UR, EWS, OBC), 35% (SC, ST)." }],
    },
  ],
  syllabus: [
    {
      label: "Uttarakhand",
      text: "Rivers and prayags, temples and Char Dham, dynasties (Kuninda to Gorkha), British rule and movements, tribes, fairs and dances, polity, census, economy, land revenue.",
    },
    {
      label: "General Studies",
      text: "Indian history, polity, geography, economy, science and environment, current affairs, basic computer, and about 10 reasoning and basic maths questions.",
    },
    {
      label: "General Hindi",
      text: "Grammar, Garhwali-Kumaoni words and proverbs, official letters and Rajbhasha, Hindi literature.",
    },
  ],
  course: [
    {
      label: "Built on the papers",
      text: "We studied 78 UKSSSC/UBTER papers from 2014 to 2025 (about 1,260 Uttarakhand questions) to plan the course and tests.",
    },
    {
      label: "In the course",
      text: "Uttarakhand and GS video lessons with Hindi + English notes, CSAT classes for reasoning, computer and land revenue classes, new General Hindi classes, and the 68-test UKSSSC test series (full mocks, PYQ papers, GS tests, Hindi sectionals, Uttarakhand, reasoning and current affairs tests).",
    },
  ],
  note: "Exam dates are tentative, as given in the UKSSSC advertisements. Check the official notice on sssc.uk.gov.in before applying.",
};
