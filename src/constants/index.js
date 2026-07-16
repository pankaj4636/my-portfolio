import {
  neuralnet,
  neuralnet1,
  neuralnet2,
  neuralnet3,
  neuralnet4,
  astroPixel,
  krypton,
  krypton1,
  krypton2,
  krypton3,
  krypton4,
  krypton5,
  krypton6,
  code,
  concepts,
  coursera,
  cp,
  designs,
  fcc,
  hr,
  ideas,
  malariadetectionsystem,
  novalearn,
  portfolio,
  astroPixel1,
  astroPixel2,
  astroPixel3,
  malariadetectionsystem1,
  malariadetectionsystem2,
  contact,
  skills,
  about,
  novalearn1,
  novalearn2,
  infralynx_logo,
  clarity_connect_logo,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "achievement",
    title: "Achievement",
  },
  {
    id: "contact",
    title: "Contact",
  },
];


const experiences = [
  {
    title: "Software Development Engineering Intern",
    company_name: "Bluestock.in",
    icon: hr, // reusing existing icon for now
    iconBg: "#383E56",
    date: "Mar 2026 - Apr 2026",
    points: [
      "Selected for an SDE Internship based on strong DSA, problem-solving, and full-stack development skills.",
      "Building scalable web modules and REST APIs using modern JavaScript frameworks and backend technologies.",
      "Optimizing database queries and system architecture to ensure high availability and seamless data flow across full-stack applications.",
      "Collaborating with cross-functional teams to debug, refine, and deploy robust features, adhering to clean coding standards.",
    ],
  },
];

const achievements = [
  {
    title: ["Competitive Programming"],
    company_name: "Codeforces & CodeChef",
    icon: cp,
    iconBg: "#383E56",
    date: "Present",
    points: [
      "Specialist on Codeforces with maximum rating of 1421",
      "3-Star on CodeChef with maximum rating of 1661",
      "Global Rank of 45 in Codechef Starters 225",
      "Global Rank of 1175 in Codeforces Round 1026",
      "Global Rank 120 in Codechef Starters 153",
    ],
    credential: [
      "https://codeforces.com/profile/pankaj172",
      "https://www.codechef.com/users/brave_sail_37"
    ],
  },
  {
    title: ["Problem Solving"],
    company_name: "LeetCode & Others",
    icon: code,
    iconBg: "#E6DEDD",
    date: "Present",
    points: [
      "Solved 300+ problems on LeetCode",
      "Solved 700+ algorithmic problems across platforms including Codeforces, CodeChef, and LeetCode.",
    ],
    credential: [
      "https://leetcode.com/u/pankaj4396/"
    ],
  },
];


const projects = [
  {
    name: "InfraLynx",
    description:
      "Smart City Infrastructure Management System. A centralized platform to manage infrastructure workflows and approvals, enabling full project lifecycle tracking.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "violet-text-gradient",
      },
    ],
    image: neuralnet,
    logo: infralynx_logo,
    images: [neuralnet], // Reuse existing image for now
    source_code_link: "https://github.com/IIIT-Sricity-FSD-2024-2028/4_InfraLynx",
    live_demo_link: "#",
    metrics: {
      stars: 0,
      forks: 0,
      views: "0",
    },
    features: [
      "Developed a centralized smart-city platform to manage infrastructure workflows and approvals, enabling full project lifecycle tracking from request initiation to QC validation.",
      "Designed a multi-stage approval pipeline improving transparency across administrative and financial processes.",
      "Implemented secure role-based access control (RBAC) for multiple user roles.",
      "Built RESTful APIs and optimized data handling using PostgreSQL to ensure robust database performance.",
    ],
  },
  {
    name: "Clarity Connect",
    description:
      "Full-stack multilingual video conferencing platform supporting 100+ concurrent users with HD streaming, chat, and screen sharing.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "webrtc",
        color: "pink-text-gradient",
      },
      {
        name: "socket.io",
        color: "violet-text-gradient",
      },
    ],
    image: krypton,
    logo: clarity_connect_logo,
    images: [krypton], // Reuse existing image for now
    source_code_link: "https://github.com/pankaj4636/Clarity-Connect",
    live_demo_link: "#",
    metrics: {
      stars: 0,
      forks: 0,
      views: "0",
    },
    features: [
      "Built and deployed a full-stack multilingual video conferencing platform supporting 100+ concurrent users with HD streaming, chat, and screen sharing.",
      "Integrated real-time translation and speech recognition for live subtitles in 25+ languages, optimizing performance for low latency and cross-device compatibility.",
    ],
  },
  {
    name: "3D Portfolio",
    description:
      "A dynamic React JS portfolio with immersive 3D graphics and smooth animations for an engaging user experience. Includes interactive sections like About, Education, Projects, Connect, and Contact. 🎨💻",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "framer-motion",
        color: "pink-text-gradient",
      },
      {
        name: "three.js",
        color: "orange-text-gradient",
      },
    ],
    image: portfolio,
    images: [portfolio, about, skills, contact],
    source_code_link: "https://github.com/pankaj4636/3D-Portfolio",
    live_demo_link: "#",
    metrics: {
      stars: 234,
      forks: 67,
      views: "5.2K",
    },
    features: [
      "Immersive 3D graphics with Three.js",
      "Smooth scroll animations with Framer Motion",
      "Interactive 3D models and environments",
      "Responsive design across all devices",
      "Easter eggs and interactive elements",
      "Custom elastic cursor with physics",
    ],
  }
];

const words = [
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  {
    text: "Concepts",
    imgPath: concepts,
    font: "'Courier New', Courier, monospace",
  },
  {
    text: "Designs",
    imgPath: designs,
    font: "'Times New Roman', Times, serif",
  },
  { text: "Code", imgPath: code, font: "'Fira Mono', monospace" },
  {
    text: "Ideas",
    imgPath: ideas,
    font: "'Comic Sans MS', cursive, sans-serif",
  },
  { text: "Concepts", imgPath: concepts, font: "'Roboto', sans-serif" },
  { text: "Designs", imgPath: designs, font: "'Georgia', serif" },
  { text: "Code", imgPath: code, font: "'Source Code Pro', monospace" },
];

export { experiences, achievements, projects, words };
