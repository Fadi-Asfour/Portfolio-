export interface ExperienceItem {
  id: string;
  shortName: string;
  company: string;
  location: string;
  role: string;
  employmentType: string;
  date: string;
  tasks: string[];
  technologies?: string;
}

export const EXPERIENCES: ExperienceItem[] = [

  {
    id: "DamascusUniversity",
    shortName: "Damascus University",
    company: "Damascus University",
    location: "Damascus, Syria",
    role: "Teaching Assistant",
    employmentType: "Part-time",
    date: "April 2025 - Present",
    tasks: [
      "Instruct and lead lab sessions for Algorithms 1, and evaluate student assignments and exams.",
      "Previously mentored and assessed third-year undergraduate student project teams.",
    ],
    technologies: "Algorithms, Data Structures, Software Engineering",
  },
  //   {
  //   id: "UBC",
  //   shortName: "UBC",
  //   company: "University of British Columbia",
  //   location: "Canada (Remote)",
  //   role: "Research Collaborator & Co-Author (CINNAMON Project)",
  //   employmentType: "Part-time · Remote",
  //   date: "August 2026 - Present",
  //   tasks: [
  //     "Collaborate with an international research team to build a multi-domain Arabic micro-dialect speech dataset.",
  //     "Curate dialectal corpora, document phonological variations, and annotate audio segments using Label Studio.",
  //   ],
  //   technologies: "Label Studio, Speech Processing, NLP, Arabic Dialect Corpora",
  // },
  {
    id: "MiniCodeLeader",
    shortName: "MiniCodeLeader",
    company: "MiniCodeLeader Academy",
    location: "Netherlands (Remote)",
    role: "Programming Instructor (Python, AI & Web)",
    employmentType: "Part-time · Remote",
    date: "August 2026 - Present",
    tasks: [
      "Teach programming concepts and practical coding skills in Python, AI, and Web development to students.",
      "Plan and deliver engaging programming lessons tailored to different learning levels.",
      "Train, support, and provide feedback to fellow instructors to ensure effective teaching and a consistent learning experience.",
    ],
    technologies: "Python, AI, Web Development",
  },
  {
    id: "PaperAirplanes",
    shortName: "Paper Airplanes",
    company: "Paper Airplanes Organization",
    location: "USA (Remote)",
    role: "AI, Web & Python Mentor (WIT Program)",
    employmentType: "Part-time · Remote",
    date: "September 2024 - Present",
    tasks: [
      "Contribute to preparing course materials for the Women in Tech (WIT) program.",
      "Check in and meet with displaced students weekly to support their progress.",
      "Assist students with homework, challenges from course materials, and final capstone projects.",
    ],
    technologies: "Python, AI, Web Development",
  },
  {
    id: "FastFix",
    shortName: "Fast-Fix",
    company: "Fast-Fix, Christiana Mall",
    location: "USA (Remote)",
    role: "Technical Team Lead",
    employmentType: "Full-time · Remote",
    date: "January 2026 - August 2026",
    tasks: [
      "Led a 4-member team in developing a customized store management system for repair tracking, reporting, and CRM.",
      "Streamlined store operations and boosted customer satisfaction by 20%.",
    ],
    technologies: "Agile Methodology, CRM, Repair Tracking & Reporting",
  },
  {
    id: "SandLogix",
    shortName: "SandLogix",
    company: "SandLogix Company",
    location: "Syria",
    role: "Mobile & Web Software Engineer",
    employmentType: "Full-time",
    date: "May 2025 - January 2026",
    tasks: [
      "Delivered high-performance Flutter and Next.js solutions tailored to client specifications, enhancing user experience and security.",
      "Developed scalable applications ensuring clean architecture, Agile workflows, and effective state management.",
      "Worked on major systems including ShamCash (e-payment mobile app), General Budget (Web System for the Syrian Government), the Central Bank of Syria web system, and RTGS (Real-Time Gross Settlement web system).",
    ],
    technologies: "Flutter, Next.js, Clean Architecture, Agile Methodology",
  },
  {
    id: "PeakLink",
    shortName: "Peak Link",
    company: "Peak Link Company",
    location: "Syria",
    role: "Team Lead, System Analyst & Flutter Developer",
    employmentType: "Part-time",
    date: "September 2023 - August 2024",
    tasks: [
      "Supervised by Peak Link for the Kafo System: a freelancing platform built with Flutter, React, and Laravel providing mobile, web, and operations dashboard applications for Syrian freelancers and stakeholders.",
      "Led a team of 5 members, managing the project, analyzing the system, and developing the mobile and dashboard applications using Flutter.",
    ],
    technologies: "Flutter, React, Laravel, System Analysis",
  },
  {
    id: "BlindCareAssociation",
    shortName: "Blind Care Assoc.",
    company: "Blind Care Association",
    location: "Damascus, Syria",
    role: "Mobile Software Engineer",
    employmentType: "Part-time",
    date: "March 2023 - January 2024",
    tasks: [
      "Applied software engineering principles and Agile methodology to analyze the association's system and streamline internal operations.",
      "Built two accessible applications: an Admin app (Web and Mobile) managing operations, donations, and beneficiaries, and a User mobile app connecting benefactors and beneficiaries.",
    ],
    technologies: "Mobile & Web Development, Agile Methodology, Accessibility",
  },
  {
    id: "SparksFoundation",
    shortName: "Sparks Foundation",
    company: "The Sparks Foundation",
    location: "Remote",
    role: "Mobile App Development Intern",
    employmentType: "Internship",
    date: "October 2022 (1 month)",
    tasks: [
      "Completed a one-month mobile application development internship focused on building efficient mobile apps using Flutter.",
    ],
    technologies: "Flutter, Dart",
  },
];