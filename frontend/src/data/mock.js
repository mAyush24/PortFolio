export const mockData = {
  hero: {
    name: "Ayush Mishra",
    title: "Full-Stack Developer (React, Node, Next.js)",
    bio: "Full-stack developer specializing in React, Next.js, Node.js, and real-time app experiences. Built production features in MERN stacks, optimized UI performance, and shipped end-to-end features with solid API design and databases.",
    location: "Delhi, India",
    email: "ayush2524mishra@gmail.com",
    phone: "+91-9044858466",
    linkedin: "https://www.linkedin.com/in/ayush-mishra-a97a93258/",
    github: "https://github.com/mAyush24"
  },
  
  about: {
    title: "About Me",
    description: "I'm a passionate full-stack developer with expertise in modern web technologies. I love building scalable applications that solve real-world problems and deliver exceptional user experiences.",
    highlights: [
      "2+ years of development experience",
      "Specialized in MERN stack development",
      "Built 25+ production-ready projects",
      "Improved UI performance by 25%",
      "Expertise in real-time applications"
    ]
  },

  projects: [
    {
      id: 1,
      title: "Real-time Chat Application",
      description: "A real-time messaging platform with JWT authentication, WebSocket architecture, and responsive design built with modern web technologies.",
      technologies: ["React.js", "Socket.io", "Node.js", "MongoDB", "TailwindCSS"],
      highlights: [
        "JWT authentication system",
        "WebSocket architecture for real-time messaging", 
        "Responsive UI with Tailwind CSS",
        "Real-time message delivery",
        "User presence indicators"
      ],
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&h=400&fit=crop",
      githubUrl: "https://github.com/mAyush24/chat-app",
      liveUrl: "https://chat-app-demo.vercel.app",
      featured: true
    },
    {
      id: 2,
      title: "Multiplayer Chess",
      description: "Interactive chess game supporting real-time multiplayer gameplay with synchronized turn-based mechanics and elegant UI design.",
      technologies: ["React.js", "Socket.io", "TailwindCSS", "Node.js"],
      highlights: [
        "Synchronized turn-based gameplay",
        "Real-time multiplayer support",
        "Responsive chess board UI",
        "Game state management",
        "Move validation system"
      ],
      image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=600&h=400&fit=crop",
      githubUrl: "https://github.com/mAyush24/chess-game",
      liveUrl: "https://chess-multiplayer-demo.vercel.app",
      featured: true
    },
    {
      id: 3,
      title: "Mental Health Companion",
      description: "AI-powered mental health application featuring mood analysis, secure authentication, and personalized wellness tracking.",
      technologies: ["Next.js", "TypeScript", "MongoDB"],
      highlights: [
        "AI-powered mood analysis",
        "JWT-secured authentication",
        "Custom CSS UI components",
        "Personalized wellness tracking",
        "Privacy-focused design"
      ],
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      githubUrl: "https://github.com/mAyush24/mental-health-app",
      liveUrl: "https://mental-health-companion.vercel.app",
      featured: false
    }
  ],

  skills: {
    languages: [
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Python", level: 75 },
      { name: "C++", level: 70 }
    ],
    frontend: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 90 }
    ],
    backend: [
      { name: "Node.js", level: 88 },
      { name: "Express", level: 85 }
    ],
    databases: [
      { name: "MongoDB", level: 85 },
      { name: "SQL", level: 80 }
    ],
    tools: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 75 },
      { name: "Postman", level: 85 },
      { name: "Linux", level: 80 }
    ]
  },

  experience: [
    {
      id: 1,
      title: "Full-Stack Developer Intern",
      company: "TaskNova Solutions",
      duration: "Aug 2025 – Present",
      location: "Remote",
      achievements: [
        "Built 15+ reusable React components reducing development time",
        "Cut UI render time by 25% through optimization techniques",
        "Enhanced application responsiveness across multiple devices",
        "Built and maintained RESTful APIs with Express.js, SQL, MongoDB",
        "Shipped 10+ features and resolved 30+ UI/UX issues",
        "Improved codebase maintainability by 40% via modular design"
      ],
      technologies: ["React.js", "Express.js", "MongoDB", "SQL", "Node.js"]
    },
    {
      id: 2,
      title: "Front End Developer Intern", 
      company: "Know Your Colleges",
      duration: "Nov 2023 – Feb 2024",
      location: "Remote",
      achievements: [
        "Developed 15+ reusable MERN stack components",
        "Improved UI performance through component optimization",
        "Integrated multiple APIs for enhanced functionality",
        "Implemented 10+ new features based on user requirements",
        "Resolved 30+ UI/UX issues improving user experience",
        "Enhanced front-end maintainability by 40% through modular architecture"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"]
    }
  ],

  contact: {
    email: "ayush2524mishra@gmail.com",
    phone: "+91-9044858466",
    location: "Delhi, India",
    linkedin: "https://www.linkedin.com/in/ayush-mishra-a97a93258/",
    github: "https://github.com/mAyush24",
    availability: "Available for full-time opportunities"
  }
};