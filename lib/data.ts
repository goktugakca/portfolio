export const profile = {
  name: "Göktuğ Akça",
  role: "Software Developer",
  location: "Ankara, Turkey",
  relocation: "Open to relocation",
  email: "a.goktugakca@gmail.com",
  github: "https://github.com/goktugakca",
  linkedin: "https://linkedin.com/in/goktugakca",
  cv: "/GoktugAkca-CV.pdf",
  photo: "/profile.jpg",
  summary:
    "Computer Engineering graduate from TOBB ETÜ with 2+ years of professional experience across Java/Spring Boot and React production systems — defense industry software, kindergarten management systems, and high-traffic data architectures. Recently building IMU-based motion estimation with PyTorch and a Unity-based 3D drone simulator at Ayrota Software.",
};

export const education = {
  school: "TOBB Economy and Technology University",
  degree: "Bachelor's Degree, Computer Engineering",
  period: "Sep 2019 – Apr 2025",
};

export const languages = [
  { name: "English", level: "B2" },
  { name: "German", level: "A2" },
];

export const hobbies = ["Volleyball", "Football", "Swimming"];

export const experience = [
  {
    company: "Ayrota Software",
    role: "Software Engineer",
    period: "Aug 2025 – Dec 2025",
    location: "Ankara",
    bullets: [
      "Designed and prototyped user-facing screens for an industry-focused interface tailored to operational workflows.",
      "Built an IMU-based motion estimation pipeline — prepared 10GB+ datasets and trained TLIO-style models in PyTorch.",
      "Created a Unity-based 3D drone flight simulator visualizing real flight trajectories with multiple camera modes, path rendering, and file-driven playback.",
      "Built automated tooling to compare model predictions against ground truth in 3D, streamlining the data processing workflow.",
    ],
  },
  {
    company: "Ekinoks Software",
    role: "Software Engineer",
    period: "Sep 2024 – Apr 2025",
    location: "Ankara",
    bullets: [
      "Implemented front-end features for a Kindergarten Management System in React, designing 15+ reusable UI components used daily by teachers and administrators.",
      "Joined a defense industry team and built map-based system functionality in Java — radio communication management, geospatial map operations, and tactical analysis features.",
      "Partnered with the project team to optimize system performance and deliver critical software for the defense sector.",
    ],
  },
  {
    company: "Ekinoks Software",
    role: "Part-time Software Engineer",
    period: "Apr 2023 – Sep 2024",
    location: "Ankara",
    bullets: [
      "Transitioned from intern to part-time engineer after a successful 3-month internship, continuing for 18 months across multiple projects.",
      "Designed data analysis components within event-driven architectures, processing real-time streams and integrating with multiple downstream services.",
      "Navigated large codebases to identify bugs and ship fixes without affecting other parts of the system.",
    ],
  },
  {
    company: "Ekinoks Software",
    role: "Long-term Internship",
    period: "Jan 2023 – Apr 2023",
    location: "Ankara",
    bullets: [
      "Designed a user interface for a high-traffic data architecture in Java.",
      "Participated in ongoing projects and team workflows, gaining hands-on experience in a professional development environment.",
      "Strong performance secured a part-time job offer upon completion.",
    ],
  },
];

export type ProjectImage = { src: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  href: string;
  role: string;
  architecture: string[];
  challenges: string[];
  images: ProjectImage[];
};

export const projects: Project[] = [
  {
    slug: "wallet",
    name: "Wallet",
    description:
      "A payments / digital wallet backend built with Java and Spring Boot on top of a double-entry ledger. Solves core fintech problems: transfers between accounts, concurrency control, and idempotency.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    href: "https://github.com/goktugakca/wallet",
    role: "Solo project — designed and built the entire backend.",
    architecture: [
      "Double-entry ledger as the source of truth: every transfer writes a balanced debit/credit pair instead of mutating a single balance field, so account state is always reconstructable and auditable.",
      "Layered Spring Boot architecture (Controller → Service → Repository) with transactional boundaries drawn around each transfer.",
      "Optimistic/pessimistic locking at the account level to keep concurrent transfers consistent under load.",
      "Idempotency keys on transfer requests so retried client requests (network timeouts, duplicate submits) can't double-spend.",
    ],
    challenges: [
      "Making concurrent transfers between the same two accounts safe without serializing all traffic through a single lock.",
      "Designing the ledger schema so balances can always be derived from history, instead of trusting a mutable running total.",
    ],
    images: [
      {
        src: "/projects/wallet-demo.png",
        caption:
          "Real request/response transcript from the running API: a transfer with an Idempotency-Key, retried — balances stay identical, proving no double-spend.",
      },
    ],
  },
  {
    slug: "librarysystem",
    name: "LibrarySystem",
    description:
      "A Spring Boot REST API with 10+ endpoints following a layered architecture (Controller/Service/Repository), JPA + PostgreSQL, custom exception handling, and unit tests with JUnit 5 + Mockito.",
    tags: ["Java", "Spring Boot", "JPA", "JUnit"],
    href: "https://github.com/goktugakca/LibrarySystem",
    role: "Solo project.",
    architecture: [
      "Classic layered REST architecture: Controllers handle HTTP concerns, Services hold business rules, Repositories handle persistence via Spring Data JPA.",
      "PostgreSQL as the persistence layer, mapped through JPA entities.",
      "Centralized exception handling (e.g. custom 404s) via a global exception handler instead of scattering try/catch across controllers.",
    ],
    challenges: [
      "Keeping the layers honestly separated so business logic doesn't leak into controllers as the endpoint count grew past 10.",
      "Getting meaningful unit test coverage (JUnit 5 + Mockito) on the service layer without hitting a real database.",
    ],
    images: [
      {
        src: "/projects/librarysystem-demo.png",
        caption:
          "Real request/response transcript from the running API — add/list/search endpoints and the custom 404 handler.",
      },
    ],
  },
  {
    slug: "bitirme",
    name: "Bitirme — Job Search Platform",
    description:
      "Capstone project built with three friends: a full-stack job matching platform that scrapes 500+ daily listings from Indeed and matches them to user profiles via NLP semantic similarity. Uses GPT-3.5 to extract structured preferences from free-form text and uploaded CVs, and Sentence Transformers + cosine similarity to rank matches. Backend in Python/Flask, frontend in React.",
    tags: ["Python", "Flask", "React", "NLP", "OpenAI"],
    href: "https://github.com/GorkemEcer/Bitirme",
    role: "Team of 4 (with Görkem Ecer and two other classmates) — university capstone/graduation project.",
    architecture: [
      "A scraping pipeline pulling 500+ daily job listings from Indeed into a shared store.",
      "An NLP matching layer: Sentence Transformers embed job postings and user profiles, then cosine similarity ranks the best matches per user.",
      "GPT-3.5 integration to turn free-form text and uploaded CVs (via PDF parsing) into structured job preferences the matching layer can consume.",
      "Python/Flask backend serving a React frontend.",
    ],
    challenges: [
      "Ranking thousands of postings against a user profile fast enough to feel interactive, not batch.",
      "Extracting reliable structured preferences from messy free-form CV text before it ever reaches the matching step.",
      "Coordinating a 4-person team across scraping, ML matching, and frontend work on a shared repo and deadline.",
    ],
    images: [
      {
        src: "/projects/bitirme-login.png",
        caption: "The real login screen from the app.",
      },
    ],
  },
  {
    slug: "nextpatient",
    name: "NextPatient",
    description:
      "A Unity-based 3D educational game helping medical students prepare for the TUS exam through gamified diagnosis. Players act as clinicians, using 5+ mini-games to gather diagnostic clues across 20+ disease scenarios under time pressure.",
    tags: ["Unity", "C#", "Game Design"],
    href: "https://github.com/goktugakca/NextPatient",
    role: "Built together with friends as a group project.",
    architecture: [
      "Unity/C# game built around a scenario system: each of the 20+ disease cases is data-driven, feeding the same set of mini-game and dialogue mechanics.",
      "5+ mini-games implemented as interchangeable modules that each surface a different type of diagnostic clue (symptoms, history, test results).",
      "A time-pressure layer on top of the diagnosis flow to keep the exam-prep framing (TUS) realistic.",
    ],
    challenges: [
      "Keeping the mini-game/scenario system generic enough that adding a new disease case didn't mean writing new game code each time.",
      "Balancing difficulty and time pressure so the game stayed educational rather than just frustrating.",
    ],
    images: [],
  },
  {
    slug: "brickbreaker",
    name: "BrickBreaker",
    description:
      "A classic Breakout-style arcade game clone — paddle, ball physics, and brick collision logic built from scratch as a game-loop practice project.",
    tags: ["Game Dev"],
    href: "https://github.com/goktugakca/BrickBreaker",
    role: "Solo side project.",
    architecture: [
      "A core game loop driving paddle input, ball movement, and collision detection each frame.",
      "Brick grid represented as destructible state, checked against ball position every tick.",
    ],
    challenges: [
      "Getting ball/brick/paddle collision response to feel right (angles, speed-up) without physics jank.",
    ],
    images: [],
  },
  {
    slug: "emotion-recognition",
    name: "Emotion Recognition",
    description:
      "A facial emotion recognition system using TensorFlow and CNN-based deep learning, trained on 35,000+ facial images across 7 emotion categories.",
    tags: ["Python", "TensorFlow", "CNN"],
    href: "https://github.com/MGurcan/FaceEmotionRecognition",
    role: "Built together with friends as a group project.",
    architecture: [
      "CNN-based image classifier built in TensorFlow, trained on a 35,000+ image facial dataset spanning 7 emotion categories.",
      "Image preprocessing pipeline (normalization, augmentation) feeding the training loop.",
    ],
    challenges: [
      "Getting the model to generalize across lighting/angle variation in the dataset rather than overfitting to it.",
    ],
    images: [
      {
        src: "/projects/emotion-confusion-matrix.png",
        caption: "Confusion matrix from the trained model's test evaluation.",
      },
      {
        src: "/projects/emotion-training-history.png",
        caption: "Training/validation accuracy and loss over training epochs.",
      },
    ],
  },
];

export const skills = {
  Languages: ["Java", "Python", "C", "TypeScript"],
  "Frameworks & Libraries": ["Spring Boot", "React", "Flask"],
  Databases: ["PostgreSQL", "MySQL"],
  "ML / Data": ["PyTorch", "TensorFlow"],
  Tools: ["Unity", "Git", "REST APIs", "JUnit"],
};
