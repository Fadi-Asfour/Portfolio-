export interface EducationItem {
  degree: string;
  specialization?: string;
  institution: string;
  period: string;
  details: string;
}

export interface AwardItem {
  title: string;
  year: string;
  description: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export const aboutBio = {
  headline: "Software Engineer, AI Researcher & Educator",
  paragraphs: [
    "I am a Software Engineer and Teaching Assistant at Damascus University with industry experience building scalable mobile and web systems using Flutter and Next.js. I have led cross-functional development teams and delivered production applications grounded in clean architecture and Agile workflows.",
    "Beyond engineering, I teach Python, algorithms, AI, and web development, and sharpen my algorithmic thinking through ICPC/ACPC competitive programming.",

    //     "I am a Software Engineer and Teaching Assistant at Damascus University with industry experience building scalable mobile and web systems using Flutter and Next.js. I have led cross-functional development teams and delivered production applications grounded in clean architecture and Agile workflows.",
    // "Beyond engineering, I collaborate on Arabic micro-dialect speech research (UBC CINNAMON Project), teach Python, algorithms, AI, and web development, and sharpen my algorithmic thinking through ICPC/ACPC competitive programming.",
  ],
  resume: {
    title: "View Resume",
    link: "/Fadi-Asfour-CV.pdf",
  },
};

export const aboutHighlights: AboutHighlight[] = [
  { label: "English Proficiency", value: "IELTS Band 7 (C1)" },
  { label: "Egypt Scholars 2026", value: "1 of 29 / 934 Applicants" },
  { label: "Al-Khwarizmi 2026", value: "Top 100 Finalist" },
  { label: "Competitive Coding", value: "ACPC & DCPC (2020–2022)" },
];

export const educationList: EducationItem[] = [
  {
    degree: "B.Sc. in Information Technology Engineering",
    specialization: "Software Engineering & Information Systems",
    institution: "Damascus University, Syria",
    period: "Oct 2019 – Sep 2024",
    details: "",
  },
  {
    degree: "High School Diploma",
    institution: "Alsaade Private School, Damascus, Syria",
    period: "Sep 2018 – Aug 2019",
    details: "Final Grade: 92.66%",
  },
];

export const awardsList: AwardItem[] = [
  {
    title: "Egypt Scholars Student Support",
    year: "2026",
    description:
      "Selected 1 of 29 from 934 applicants for postgraduate support, international test fees, and mentoring.",
  },
  {
    title: "Al-Khwarizmi Fellowship",
    year: "2026",
    description:
      "Selected among the Top 100 Syrian talents to reach the final stages in algorithms and AI.",
  },
  {
    title: "Competitive Programming Contestant",
    year: "2020 – 2022",
    description:
      "Participant and problem solver in ACPC (2020, 2021, 2022) and DCPC (2020, 2021).",
  },
];

export const languagesList: LanguageItem[] = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Full Professional (IELTS Band 7 · C1)" },
  { name: "French", level: "Limited Proficiency (A2)" },
  { name: "German", level: "Basic (A2)" },
];

export const extraInfo = {
  conference: {
    title: "SYNC 25: Bridging Silicon Valley & Syria",
    meta: "Damascus, Syria · Aug – Sep 2025",
    description:
      "Attended sessions with global tech professionals covering emerging technologies, innovation, and industry growth.",
  },
  hobby: {
    title: "Oud & Singing (Since Aug 2017)",
    description:
      "Musician and vocalist; performed at a ceremony honoring outstanding high school graduates, among whom I was recognized.",
  },
};