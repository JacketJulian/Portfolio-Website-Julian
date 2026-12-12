export const portfolioData = {
  name: "Julian Mangual",
  title: "🧑🏻‍💻 Software Engineer | Data | Infrastructure",
  profileImage: "https://i.imgur.com/P4RN7Fb.png", // Add your profile image URL here
  navLinks: [
    {
      name: "About",
      url: "about"
    },
    {
      name: "Experience",
      url: "experience"
    },
    {
      name: "Education",
      url: "education"
    },
    {
      name: "Projects",
      url: "projects"
    }
  ],
  about: {
    title: "About Me",
    description: "Building scalable backend systems, AI products, and tools.",
    resumeLink: "https://drive.google.com/uc?export=download&id=1cMso5a9kgt-pFG5xa7Qe2LItPR-dsXue", // Direct download link to your resume
    downloadText: "Download Resume",
    status: "Open for Interviews"
  },
  projects: {
    title: "My Projects 🧑🏻‍💻",
    projects: [
      {
        title: 'MyndHaven - Mental Wellness Platform',
        description: `MyndHaven is a full mental wellness platform I designed and built end to end. The SwiftUI iOS app (iOS 17+) covers journaling with offline drafts, eight validated screenings (PHQ-9, GAD-7, ASRS, PCL-5, PSS-10, ISI, MDQ, OCI-R) with scored history, mood tracking, community posts and groups, wellness events, therapist appointments, and a streaming AI companion. Behind it sits a Go microservice backend: a stateless gateway that authenticates every request at the edge, a JWT auth service with rotating refresh sessions, and a PostgreSQL core API that owns all product data. AI runs locally through a FastAPI + Ollama (Gemma 3) ReACT agent with a crisis safety gate and tools that can read journals, log moods, and find therapists. A Next.js + TypeScript therapist dashboard and the myndhaven.com waitlist site round out the platform.`,
        demoLink: 'https://myndhaven.com',
        videoUrl: 'https://i.imgur.com/Vyjihls.mp4',
        image: '/assets/myndhaven-card.svg',
        liveDemoText: "Visit MyndHaven.com"
      },
      {
        title: 'Skipper - Cozy Jump Rope Fitness App',
        description: `Skipper is an iPhone jump-rope fitness app built with Swift 6, SwiftUI, MetalKit, and SwiftData, with a Swift server package alongside it. One persisted character configuration drives two interchangeable renderers: a layered 2D SwiftUI scene and a procedural Metal 3D scene with a constrained camera, soft shadows, and a GPU particle system on a memory-pressure-aware resource pool. Sessions run through a single state machine behind a pluggable tracker factory, so the simulated tracker can be swapped for a physical-motion path that reads Core Motion from compatible AirPods and a companion watchOS capture app, which streams samples into append-only JSONL fixtures for observer-labeled validation. Rhythm Garden scores beat-matched routines against the player's Apple Music library through MusicKit, Guided Flow coaches self-relative cadence zones rather than a universal target, and every sound is synthesized live through an AVAudioEngine voice pool instead of mixed from samples. On the server side, a Hummingbird and PostgreSQL economy service enforces earning rules from a shared pure-Swift package: idempotent session ingest, an append-only token ledger whose double-credit defense is a database constraint, attestation verdicts recorded as scored at the time, and SQL migrations verified by a GitHub Actions Postgres job. Roughly 1,400 tests run across the package and hosted suites, next to a full accessibility pass covering Dynamic Type, VoiceOver scene descriptions, and Reduce Motion.`,
        githubLink: '#',
        videoUrl: '/assets/skipper-demo.mp4',
        image: '/assets/skipper-card.svg',
        githubText: "GitHub"
      },
      {
        title: 'Mobile Shopping App (Target-Inspired UI)',
        description: 'E-commerce mobile app built with React Native and Typescript simulating a real-world storefront with cart tracking, sessions, and RESTful APIs',
        demoLink: 'https://youtu.be/6tOS1sOhP3M',
        videoUrl: 'https://i.imgur.com/HUIV022.mp4',
        githubLink: '#',
        image: 'https://i.imgur.com/WKiT4yX.png',
        liveDemoText: "Live Demo",
        githubText: "GitHub"
      },
      {
        title: 'Cross-Platform Music Streaming App (Spotify-Inspired UI)',
        description: 'Real-time music streaming app front end built with React Native, simulating Spotify-like playback, dynamic queueing, and backend security features with a responsive, accessible UI',
        demoLink: 'https://youtu.be/szzBixBjnZo',
        videoUrl: 'https://i.imgur.com/MrYuKr9.mp4',
        githubLink: '#',
        image: 'https://i.imgur.com/HUjnB7j.png',
        liveDemoText: "Live Demo",
        githubText: "GitHub"
      },
      {
        title: 'Weather App',
        description: 'Cross-platform weather application built with React Native and TypeScript, featuring real-time forecast data, modular components, and mobile-optimized UI.',
        demoLink: 'https://youtu.be/WGAw3S2-gz0?si=OQ9VnJ1Rp6OB33JP',
        videoUrl: 'https://i.imgur.com/JZE2reh.mp4',
        githubLink: '#',
        image: 'https://i.imgur.com/Ml36i08.png',
        liveDemoText: "Live Demo",
        githubText: "GitHub"
      },
      {
        title: 'Personal Portfolio Website',
        description: 'Responsive portfolio website built with React.js, showcasing projects, experience, and education with smooth scrolling and modern design.',
        demoLink: 'https://youtu.be/VB9gK5rEgqU',
        videoUrl: 'https://i.imgur.com/kWEdpun.mp4',
        githubLink: 'https://github.com/JacketJulian/Portfolio-Website-Julian-.git',
        image: 'https://i.imgur.com/d43g2EV.jpeg',
        liveDemoText: "Live Demo",
        githubText: "GitHub",
      },
      ]
    },
    headings: {
      projects: "My Projects 🧑🏻‍💻",
      experience: "My Experience 💼",
      education: "My Education 👨🏻‍🎓",
  },
  experience: {
    jobs: [
      {
        companyName: "Target Corporation",
        jobTitle: "Software Engineer",
        date: "September 2025 - Present",
        location: "Minneapolis, MN",
        logo: "/assets/target-logo.svg",
        techStack: ["React", "Java", "Spring Boot", "SQL", "Agile Methologies", "Git", "CI/CD Pipelines", "JUnit", "APIs", "Microservices", "Docker", "Kubernetes", "Apache Spark", "Apache Hive", "Hadoop", "Apache Kafka", "GCP", "HDFS", "Vue", " JavaScript", "TypeScript", "Node.js", "HBase", "Cassandra", "NoSQL","YAML"]
      },
      {
        companyName: "The Dev Effect",
        jobTitle: "Software Engineer Intern/Research Engineer Intern",
        date: "June 2023 - August 2023",
        location: "New Haven, CT",
        logo: "https://images.squarespace-cdn.com/content/v1/5d233359babc7000011ff097/c817fff0-6751-4de0-8666-e9a49cca6cc4/3color_Dev_Effect_logo_ondark_1000px_wide_800px_tall.png?format=1500w", // Placeholder for company logo
        techStack: ["Python", "Flask", "Generative AI", "NLP", "APIs", "CI/CD Pipelines", "PyTest", "Git"]
      },
      {
        companyName: "Southern Connecticut State University",
        jobTitle: "Data Structures & Algorithms Tutor",
        date: "August 2022 - May 2023",
        location: "New Haven, CT",
        logo: "https://southernctowls.com/images/2019/7/10/1000_sc_with_talon.jpg", // Placeholder for company logo
        techStack: ["Python", "Data Structures", "Algorithms", "Problem Solving"]
      },
    ]
  },
  education: {
    title: "My Education 👨🏻‍🎓",
    coursesTitle: "Relevant Coursework",
    courses: ["Data Structures", "Algorithms", "Object-Oriented Programming", "Web Development", "Database Management"],
    degrees: [
      {
        institutionName: "Southern Connecticut State University",
        degree: "Bachelor of Science in Computer Science",
        date: "2019 - 2023",
        location: "New Haven, CT",
        logo: "https://southernctowls.com/images/2019/7/10/1000_sc_with_talon.jpg"
      }
    ]
  },
  socialLinks: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/julian-mangual-949a0622b/"
    },
    {
      name: "GitHub",
      url: "https://github.com/JacketJulian/"
    }
  ],
  footer: {
    text: `TERMS, CONDITIONS, AND LEGALESE (v2.7.1-stable)

1. Trade-in values vary based on the condition, year, and Git blame history of your legacy codebase. Not all node_modules folders are eligible for credit, and null is not a valid age. We reserve the right to refuse, cancel, or git revert any transaction for any reason.

2. Bill credits apply over 36 sprints, subject to peer code review, a clean npm install, and a pinky-promise not to push directly to main. Down payment may vary by console.log("here") count; cancelling early incurs interest at O(n²). undefined is not a valid payment method.

3. Offer requires a feature branch in good standing—or "almost ready"—for 30 days. Calling a reset a "clean architecture rewrite" does not extend credits, and git stash does not pause the timer. Switching from tabs to spaces mid-project voids eligibility. sudo will not help you here.

A subscription is required for Apple Arcade, Apple TV+, and maintaining the illusion that your technical debt is "manageable." Features are subject to change without deprecation notice and may not be available in all regions or any version of Internet Explorer. Void where prohibited by compiler errors.`
  },
  colors: {
    primary: '#3B3B3B',
    bubbleBlue: '#2294fb',
    tertiary: '#191970',
    white: '#fff',
    skyBlue: '#87CEEB',
    lavender: '#E6E6FA',
    lightBlue: '#ADD8E6'
  }
};
