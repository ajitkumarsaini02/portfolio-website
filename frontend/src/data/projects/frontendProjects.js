const frontendProjects = [
  {
    id: "taskmaster",
    title: "TaskMaster",
    badge: "Web App",
    featured: false,
    category: "frontend",
    icon: "CheckSquare",
    image: "/assets/projects/taskmaster.png?v=6",
    description:
      "A zero-backend productivity and task management web application that stores all state and preferences locally with high performance and zero external dependencies.",
    bullets: [
      "Implemented instant real-time filtering, keyword search, dark/light theme persistence, and priority sorting.",
      "Engineered zero-backend modular architecture with LocalStorage persistence and clean separation of concerns.",
      "Achieved 90+ Google Lighthouse performance scores across all devices with zero external dependencies.",
    ],
    tech: ["JavaScript (ES6+)", "HTML5", "CSS3", "LocalStorage", "Web App"],
    links: {
      github: "https://github.com/ajitkumarsaini02/taskmaster",
      demo: "https://taskmaster-ajit.netlify.app",
    },
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    badge: "React & Vite",
    featured: false,
    category: "frontend",
    icon: "Sparkles",
    image: "/assets/projects/portfolio-preview.jpg?v=6",
    description:
      "High-performance personal developer portfolio re-engineered into modern React with Vite, custom interactive canvas particles, live coding stats cards, and theme switching.",
    bullets: [
      "Engineered with modern React and Vite, featuring custom interactive canvas particle physics.",
      "Integrated live coding metrics API syncing real-time LeetCode, Codeforces, and CodeChef statistics.",
      "Implemented smooth Framer Motion micro-interactions, magnetic buttons, and theme toggle.",
    ],
    tech: ["React.js", "Vite", "Modern CSS", "HTML5 Canvas", "Lucide Icons"],
    links: {
      github: "https://github.com/ajitkumarsaini02/portfolio-website",
      demo: "https://ajitkumarsaini.vercel.app/",
    },
  },
  {
    id: "echostream",
    title: "EchoStream Media Player",
    badge: "Audio & Video Player",
    featured: false,
    category: "frontend",
    icon: "Music",
    image: "/assets/projects/echostream.png?v=6",
    description:
      "Modern multimedia player web application featuring complete audio controls, track timeline seeking, playlist queueing, spectrum visualizer, and responsive UI design.",
    bullets: [
      "Engineered responsive player controls and spectrum visualizer utilizing HTML5 Web Audio API.",
      "Includes playlist state management, volume slider, track timeline scrubber, and keyboard shortcuts.",
      "Responsive glassmorphism layout optimized across smartphone, tablet, and desktop viewports.",
    ],
    tech: ["JavaScript", "HTML5 Audio API", "CSS3 Flexbox", "Web Audio"],
    links: {
      github: "https://github.com/ajitkumarsaini02/EchoStream-Media-Player",
      demo: "https://echostream-media-player.netlify.app/",
    },
  },
  {
    id: "spotify-clone",
    title: "Spotify Clone",
    badge: "Web Player Clone",
    featured: false,
    category: "frontend",
    icon: "Headphones",
    image: "/assets/projects/spotify.png?v=5",
    description:
      "A responsive Spotify web player frontend clone replicating Spotify's desktop streaming interface, playlist navigation, search, and audio playback controls.",
    bullets: [
      "Replicated pixel-perfect Spotify dark-theme UI with library sidebar, search, and browse categories.",
      "Implemented seamless audio playback engine with track seeker, volume control, play/pause state, and track queue.",
      "Optimized for smooth 60fps performance and cross-browser responsiveness.",
    ],
    tech: [
      "JavaScript (ES6+)",
      "HTML5 Audio",
      "CSS3 Flexbox/Grid",
      "Responsive UI",
    ],
    links: {
      github: "https://github.com/ajitkumarsaini02/Spotify-Clone",
      demo: "https://spotify-music-cl.netlify.app/",
    },
  },
];

export { frontendProjects };
export default frontendProjects;
