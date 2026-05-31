export const portfolioData = {
  profile: {
    name: "Charan Kurupudi",
    callSign: "CHARAN",
    title: "Computer Science Undergraduate",
    brief: "Computer Science undergraduate with expertise in data structures, backend systems, and full-stack development, focused on building scalable and performance-oriented applications. Experienced in working with APIs, databases, and real-time systems. Actively seeking a Software Engineering Internship to solve challenging problems and contribute to high-impact engineering solutions.",
    location: "KKD / Grid 533001",
    clearanceLevel: "Level 1 (First Officer - Undergrad)",
    flightTime: "2+ Years logged"
  },

  skills: {
    dials: [
      { id: "frontend", name: "Frontend / HUD", value: 85, status: "THRUST: 85%", icon: "Monitor", color: "cyan" },
      { id: "backend", name: "Backend Core", value: 80, status: "RPM: 8,000", icon: "Server", color: "blue" },
      { id: "mobile", name: "Mobile Cockpit", value: 88, status: "PITCH: STABLE", icon: "Smartphone", color: "emerald" },
      { id: "fundamentals", name: "CS / Navigation", value: 82, status: "GPS: LOCK", icon: "Compass", color: "orange" }
    ],
    categories: [
      {
        title: "Frontend & Mobile Systems",
        items: [
          { name: "Flutter & Dart (Mobile & Web)", level: 90 },
          { name: "HTML5 / CSS3", level: 85 },
          { name: "JavaScript (ES6+)", level: 75 },
          { name: "Responsive Layouts / UI", level: 82 }
        ]
      },
      {
        title: "Backend Propulsion Systems",
        items: [
          { name: "Node.js / Express.js", level: 88 },
          { name: "RESTful APIs", level: 85 },
          { name: "Mongoose / MongoDB", level: 82 },
          { name: "MySQL / Oracle SQL", level: 80 }
        ]
      },
      {
        title: "Avionics & Developer Tools",
        items: [
          { name: "VS Code / Android Studio", level: 90 },
          { name: "Postman API Suite", level: 88 },
          { name: "Git / Version Control", level: 85 },
          { name: "Google Cloud / Deployments", level: 70 }
        ]
      },
      {
        title: "Intelligent Guidance (CS Core)",
        items: [
          { name: "Data Structures & Algorithms", level: 85 },
          { name: "Complexity Analysis", level: 90 },
          { name: "Problem Solving (Arrays/Strings)", level: 85 },
          { name: "Recursion & Searching", level: 80 }
        ]
      }
    ]
  },

  projects: [
    {
      id: "voice-craft",
      title: "VoiceCraft: AI Powered Sign Language Translator",
      description: "Designed and implemented a real-time gesture-to-text translation system enabling accessible communication with ~90% gesture recognition accuracy. Integrated Gemini 2.5 Pro to perform high-accuracy gesture inference, achieving sub-500ms end-to-end translation latency. Built a responsive Flutter interface sustaining 20-25 FPS.",
      flightNo: "FL-251",
      from: "FLUTTER / DART",
      to: "GEMINI 2.5 PRO",
      seat: "1A",
      gate: "G-12",
      class: "FIRST CLASS - AI/MOBILE",
      status: "ON TIME",
      github: "https://github.com/Charan-19DB/Voice_craft",
      live: "https://github.com/Charan-19DB/Voice_craft",
      radarCoords: { x: -35, y: 45 },
      tags: ["Flutter", "Dart", "Gemini 2.5 Pro", "Camera Plugin", "Real-Time AI"]
    },
    {
      id: "ai-eval",
      title: "AI-Eval: Quiz & Programming Learning Platform",
      description: "Developed a web-based platform to help users learn programming and computer science through interactive quizzes. Implemented dynamic evaluation with automated scoring, certification modules for completing assessments, and RESTful APIs built with Node.js, Express.js, and MongoDB integration.",
      flightNo: "FL-262",
      from: "HTML / CSS / JS",
      to: "NODE / MONGODB",
      seat: "2A",
      gate: "G-24",
      class: "BUSINESS CLASS - FULL STACK",
      status: "EN ROUTE",
      github: "https://github.com/Charan-19DB/ai-eval",
      live: "https://github.com/Charan-19DB/ai-eval",
      radarCoords: { x: 50, y: 65 },
      tags: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Certification Engine"]
    },
    {
      id: "smart-aid",
      title: "SmartAid: AI First Aid App",
      description: "Designed and implemented SmartAid, an AI-powered first aid learning application using Flutter, improving medical content accessibility by ~30%. Designed JessieBot, an AI conversational assistant using LLaMA 3 (8B) on Groq Cloud, achieving sub-second response times for real-time guidance.",
      flightNo: "FL-252",
      from: "FLUTTER / DART",
      to: "GROQ / LLaMA 3",
      seat: "3B",
      gate: "G-08",
      class: "FIRST CLASS - AI/MOBILE",
      status: "LANDED",
      github: "https://github.com/Anudeep2005/SmartAid",
      live: "https://technicalhub.io/",
      radarCoords: { x: -65, y: -40 },
      tags: ["Flutter", "LLaMA 3", "Groq Cloud", "JessieBot", "Internship"]
    },
    {
      id: "cogni-vision",
      title: "CogniVision: AI Powered Vision Aid App",
      description: "CogniVision is an intelligent assistive-vision system designed for visually impaired individuals using a hybrid edge-cloud architecture. An on-device YOLOv8n model enables instant offline detection of hazards like potholes, pedestrians, and vehicles for real-time safety. Advanced contextual understanding and spatial reasoning are powered through the Gemini Live Multimodal API via WebSockets. Built entirely in Flutter with Riverpod, the app efficiently manages real-time sensor and audio streams. By combining low-latency edge computing with cloud intelligence, CogniVision delivers accurate situational awareness while optimizing infrastructure costs.",
      flightNo: "FL-254",
      from: "FLUTTER / DART",
      to: "GEMINI 2.0 / NODE",
      seat: "5A",
      gate: "G-04",
      class: "FIRST CLASS - AI/MOBILE",
      status: "ON TIME",
      github: "https://github.com/Charan-19DB/CogniVision",
      live: "https://github.com/Charan-19DB/CogniVision",
      radarCoords: { x: -80, y: 35 },
      tags: ["Flutter", "Gemini 2.0 Live", "YOLOv8n", "MobileFaceNet", "TFLite", "Socket.IO", "Node.js"]
    }
  ],

  experience: [
    {
      id: "exp-1",
      role: "Full Stack Developer Intern (Flutter)",
      company: "Technical Hub",
      location: "Surampalem, India",
      period: "May 2025 - June 2025",
      flightLog: "Designed and implemented SmartAid, an AI-powered first aid learning application using Flutter, delivering structured medical guidance and improving content accessibility by ~30%. Designed and deployed JessieBot, an AI conversational assistant using LLaMA 3 (8B) on Groq Cloud, achieving sub-second response times for real-time first aid assistance. Collaborated under industry mentorship and presented the project at Project Space to 720 participants from 124 teams.",
      hub: "HUB-01 / THUB"
    }
  ],

  education: {
    institution: "Aditya Engineering College",
    location: "Surampalem, India",
    degree: "B.Tech - Computer Science",
    period: "Oct 2023 - Present",
    gpa: "7.71/10.00",
    hub: "ACAD-01 / ADITYA"
  },

  certifications: [
    { name: "Postman API Fundamentals – Student Expert", issuer: "Postman", date: "2025", link: "https://badges.parchment.com/public/assertions/-wmBJZcIQ7eVPgmFwx3IlQ?identity__email=csrkurupudi2005@gmail.com" },
    { name: "HackerRank Certified SQL (Intermediate & Basic)", issuer: "HackerRank", date: "2025", link: "https://www.hackerrank.com/profile/csrkurupudi2005" },
    { name: "Java Certified Foundations Associate Badge", issuer: "Oracle", date: "2024", link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=9067C00B0D05B247D8537D136781A35D7A6D2CCA16847F286A5526257492AA7B" },
    { name: "GitHub Foundations Certification", issuer: "GitHub", date: "2024", link: "https://learn.microsoft.com/api/credentials/share/en-us/CharanKurupudi-8863/7BB7DD7FBCCEF17?sharingId=53C27EAF39FE2D02" }
  ],

  socials: {
    github: "https://github.com/Charan-19DB",
    linkedin: "https://www.linkedin.com/in/charan-kurupudi-b1a0a0291/",
    leetcode: "https://leetcode.com/u/Charan_DB/",
    email: "csrkurupudi2005@gmail.com",
    phone: "+91 6300016339",
    resume: "/ResumeC.pdf",
    formspreeId: "xeedwlwa"
  }
};
