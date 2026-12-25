import { Project } from "@/app/projects/types";

export const projectsData: Project[] = [
  // {
  //   title: "CINNAMON: Arabic Micro-Dialect Speech Corpus",
  //   description:
  //     "International research collaboration at the University of British Columbia building a multi-domain Arabic micro-dialect speech dataset by curating dialectal corpora, documenting phonological variations, and annotating audio segments in Label Studio.",
  //   technologies: ["Label Studio", "NLP", "Speech Processing", "Arabic Corpora"],
  //   projectLink: "",
  //   demoLink: "",
  //   image: "/projects/cinnamon.png",
  //   category: "AI & Research",
  // },
  // {
  //   title: "Fast-Fix Store Management & CRM System",
  //   description:
  //     "Led a 4-member team to engineer a customized store management platform for repair tracking, reporting, and CRM for Fast-Fix (Christiana Mall, USA), streamlining store operations and boosting customer satisfaction by 20%.",
  //   technologies: ["CRM", "Repair Tracking", "Reporting", "Agile Methodology"],
  //   projectLink: "",
  //   demoLink: "",
  //   image: "/projects/fast-fix.png",
  //   category: "Professional",
  // },
  // {
  //   title: "ShamCash: E-Payment Mobile App",
  //   description:
  //     "High-performance electronic payment mobile application built at SandLogix Company using Flutter and Clean Architecture, focused on scalability, state management, security, and smooth user experience.",
  //   technologies: ["Flutter", "Dart", "Clean Architecture", "Agile"],
  //   projectLink: "https://shamcash.sy/en",
  //   demoLink: "",
  //   image: "/projects/shamcash.png",
  //   category: "Mobile",
  // },
  {
    title: "Central Bank of Syria: National Financial Platform",
    description:
      "Private / Confidential. Official digital platform supporting digital transformation across financial, regulatory, and administrative workflows for the Central Bank of Syria. Built as Front-End Developer with high security standards, multilingual support, and scalable interfaces for managing requests and transactions, tracking financial operations, generating official documents, and handling attachments.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Clean Architecture",
      "Multilingual",
    ],
    projectLink: "",
    demoLink: "",
    image: "/projects/cbs.png",
    category: "Government Systems",
  },
  {
    title: "RTGS: Real-Time Gross Settlement System",
    description:
      "Private / Confidential. Mission-critical interbank payment infrastructure developed for the Central Bank of Syria to enable immediate settlement of high-value transactions. Provides central bank operators and participating financial institutions with real-time visibility into payment flows, transaction queues, liquidity positions, payment initiation, and end-of-day settlement procedures through a secure, data-intensive interface.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Clean Architecture",
      "Real-Time Monitoring",
    ],
    projectLink: "",
    demoLink: "",
    image: "/projects/rtgs.jpeg",
    category: "Government Systems",
  },
  {
    title: "General Budget System: National Budget Management",
    description:
      "Private / Confidential. Digital government platform designed to manage and present the General Budget of the Syrian Arab Republic. Organizes financial data, tracks budget items, and generates reliable reports with clear data visualization, role-based access control, and strict data consistency to support transparent financial planning.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Data Visualization",
      "RBAC",
    ],
    projectLink: "",
    demoLink: "",
    image: "/projects/general_budget.png",
    category: "Government Systems",
  },
  {
    title: "Kafo: Freelancing Platform",
    description:
      "Full-ecosystem freelancing platform supervised by Peak Link Company for Syrian freelancers and stakeholders across mobile, web, and operations dashboard apps. Led a 5-member team in project management, system analysis, and Flutter mobile/dashboard development.",
    technologies: ["Flutter", "React", "Laravel", "System Analysis"],
    projectLink: "",
    demoLink:
      "https://drive.google.com/file/d/1pwi9dcrxoqPwY83vcwi9ECcshRlLDh4E/view?usp=sharing",
    image: "/projects/kafo.jpg",
    category: "Mobile & Web",
  },
  {
    title: "Modular Information Retrieval Search Engine",
    description:
      "End-to-end search engine evaluated across Clinical and Antique benchmark datasets. Built a modular pipeline handling text preprocessing, vector embeddings, and TF-IDF cosine similarity ranking to serve top-10 search results via an API gateway.",
    technologies: ["Python", "FastAPI", "ChromaDB", "NLTK", "Gensim", "TF-IDF"],
    projectLink: "https://github.com/Fadi-Asfour/Search-Engine",
    demoLink: "",
    image: "/projects/search_engine.png",
    category: "AI & Research",
  },
  {
    title: "Secure Multi-Threaded Client-Server System",
    description:
      "Encrypted TCP/IP client-server platform connecting universities, students, and professors with multi-threading. Enforces authentication, confidentiality, and data integrity using PGP, digital signatures, and certificate-based verification.",
    technologies: ["Python", "SQLite", "TCP/IP", "PGP", "Digital Signatures"],
    projectLink:
      "https://github.com/Fadi-Asfour/University-Server-ISS-Implementation-",
    demoLink: "",
    image: "/projects/secure_multi_threaded_client_server_system.jpeg",
    category: "Systems & Security",
  },
  {
    title: "Blind Care Association Apps",
    description:
      "Two accessible applications (Admin Web & Mobile and User Mobile) supporting TalkBack to manage association operations, donations, and beneficiaries while connecting benefactors and beneficiaries. Reduced required staff from 10 to 3 on normal days and from 25 to 7 on peak days.",
    technologies: [
      "Flutter",
      "Dart",
      "Flavors",
      "TalkBack Accessibility",
      "Provider",
      "Dio",
    ],
    projectLink: "",
    demoLink:
      "https://drive.google.com/drive/folders/1D4OnB3csdvahaV4rxXUzCj4AklwiKZyR?usp=sharing",
    image: "/projects/blind_care_association.jpeg",
    category: "Mobile",
  },
  {
    title: "Odoo ERP System",
    description:
      "Implemented a full Arabic ERP solution in Spring 2024 using Odoo covering CRM, Accounting, Point of Sale, Sales, Project, Invoicing, Inventory, Purchase, and Dashboard modules.",
    technologies: ["Odoo", "Python", "ERP", "CRM"],
    projectLink:
      "https://docs.google.com/document/d/1G5nmCDXLc9_G2dXEHRxfQn-KzPMiJEywNIrniLMxfCI/edit?usp=sharing",
    demoLink: "",
    image: "/projects/odoo.svg",
    category: "ERP",
  },
  {
    title: "Caroleen Store Management App",
    description:
      "Flutter mobile application built in Summer 2023 to manage sales and rental operations for Caroleen stores in Homs, Syria. Reduced operational staff by 63%, increased parallel work capacity by 70%, and cut lost inventory to 13%.",
    technologies: ["Flutter", "Flavors", "Provider", "HTTP API"],
    projectLink: "",
    demoLink:
      "https://drive.google.com/drive/folders/1IlheEASXW1UArCvY192noO0BvBA04mXL?usp=sharing",
    image: "/projects/caroleen.png",
    category: "Mobile",
  },
  {
    title: "Red Swap Blue Game",
    description:
      "Mobile puzzle game built with Flutter and intelligent search algorithms in late 2022. Solves puzzles in under one minute using Greedy and A* algorithms on mid-range mobile hardware.",
    technologies: [
      "Flutter",
      "BFS",
      "DFS",
      "Dijkstra",
      "Hill Climbing",
      "Greedy",
      "A*",
    ],
    projectLink: "",
    demoLink:
      "https://drive.google.com/drive/folders/1UW6gJCSES7RSjaUWFrO3rsipPMRDpRpg?usp=sharing",
    image: "/projects/red_swap_blue.jpg",
    category: "Mobile & AI",
  },
  {
    title: "Anti-Ants: 3D OpenGL Game",
    description:
      "Third-year university Computer Graphics 3D game developed in C++ using the legacy OpenGL library. Players grab a weapon and defend their PC against an invading swarm of chaotic ants before they take over the system.",
    technologies: ["C++", "OpenGL", "3D Graphics", "Game Development"],
    projectLink: "https://github.com/Fadi-Asfour/Anti_Ants",
    demoLink:
      "https://drive.google.com/file/d/1N_8MIqcpQumNlzjL3NdyCSM9h26cpkU1/view?usp=sharing",
    image: "/projects/anti_ants.jpg",
    category: "3D & Graphics",
  },
  {
    title: "Space Rocket Simulation",
    description:
      "Interactive 3D space rocket simulation built with the Three.js library, rendering 3D environments and rocket launch mechanics directly in the browser.",
    technologies: ["Three.js", "JavaScript", "WebGL", "3D Simulation"],
    projectLink: "https://github.com/Fadi-Asfour/Space-Rocket-Simulation",
    demoLink: "",
    image: "/projects/space_rocket.png",
    category: "3D & Graphics",
  },
  {
    title: "Vigor: Home Workout App",
    description:
      "Home workout mobile application developed with Flutter in mid-2022 featuring workout planning, exercise tracking, and device sensor integration.",
    technologies: [
      "Flutter",
      "Device Sensors",
      "Provider",
      "HTTP API",
      "Real-Time",
    ],
    projectLink: "https://github.com/Fadi-Asfour/Home-workout-app",
    demoLink:
      "https://drive.google.com/drive/folders/1M9wU5VxmCOb9101HA7CGO8VJppKsUG5J?usp=sharing",
    image: "/projects/vigor.jpg",
    category: "Mobile",
  },
  {
    title: "Shop App: E-Commerce Mobile App",
    description:
      "E-store mobile application built with Flutter in late 2021 featuring product browsing, shopping workflows, and clean mobile UI patterns.",
    technologies: ["Flutter", "Dart", "REST API"],
    projectLink: "https://github.com/Fadi-Asfour/Shop-App",
    demoLink:
      "https://drive.google.com/file/d/1TKoFNp0mYwx24vnXQ0VXYA0I-XW1RJIb/view?usp=sharing",
    image: "/projects/online-shopping.png",
    category: "Mobile",
  },
  // {
  //   title: "Relational Database Systems",
  //   description:
  //     "Collection of database engineering projects covering schema design, stored procedures, triggers, and query optimization across Oracle and SQLite.",
  //   technologies: ["SQL", "PL/SQL", "Oracle", "SQLite"],
  //   projectLink: "",
  //   demoLink: "",
  //   image: "/projects/database-projects.png",
  //   category: "Databases",
  // },
];
