const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Education",
    link: "#education",
  },
  {
    name: "Skills",
    link: "#skills",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackIcons = [
  {
    name: "UI/UX",
    modelPath: "/models/figma.glb",
    scale: 1.3,
    rotation: [Math.PI / 2, 0, 0],
  },
  {
    name: "React JS",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "JavaScript",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Tailwind CSS",
    modelPath: "/models/3.glb",
    scale: 1.5,
    rotation: [0, 0, 0],
  },
  {
    name: "GitHub",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    company: "VRUO App",
    logoPath: "/images/logos/vrou-logo.jpg",
    employmentType: "Full‑time (Remote)",
    imgPath: "/images/logos/vrou-logo.jpg",
    title: "Frontend Developer",
    date: "July 2024 - August 2025",
    responsibilities: [
      "Developed user interfaces using React, TailwindCSS, and Bootstrap.",
      "Integrated RESTful APIs and optimized performance for efficient frontend functionality.",
      "Collaborated in agile sprints on component‑based architecture.",
    ],
  },
];

const eduCards = [
  {
    company: "Route Academy",
    logoPath: "/images/logos/route_logo.jpg",
    educationType: "On-site Internship",
    imgPath: "/images/logos/route_logo.jpg",
    title: "Frontend Developer Trainee",
    date: "Sep 2024 - Feb 2025",
    details: [
      "Developed an e‑commerce website for fresh market products using React and TailwindCSS.",
      "Emphasized responsive design and user‑friendly browsing experience.",
      "Applied component‑based architecture and modern styling techniques.",
    ],
  },
  {
    company: "Information Technology Institute (ITI)",
    logoPath: "/images/logos/iti-logo.jpg",
    educationType: "4-Month, Full-Stack Web Development Using PHP",
    imgPath: "/images/logos/iti-logo.jpg",
    title: "Full Stack Development Trainee",
    date: "Nov 2023 - Mar 2024",
    details: [
      "Created a grocery management platform with Google Maps and Stripe integration.",
      "Designed frontend components for order tracking and e‑commerce functionality.",
      "Worked with Laravel backend and React frontend to deliver a seamless user experience.",
    ],
  },
  {
    company: "Alexandria University",
    logoPath: "/images/logos/uni-logo.jpg",
    educationType: "B.Sc. in Software Industry and Multimedia",
    imgPath: "/images//logos/uni-logo.jpg",
    title: "Bachelor's Degree",
    date: "Sep 2019 - June 2023",
    details: [
      "Graduated with degree in Software Industry and Multimedia.",
      "Studied software engineering principles, multimedia design, and web technologies.",
      "Completed various academic projects in frontend and backend development.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];


const socialImgs = [
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/farah-a-mohammed-bba82539a/",
    imgPath: "/images/linkedin.png",
  },
  {
    name: "github",
    url: "https://github.com/farahalimohamed",
    imgPath: "/images/github.png",
  },
  {
    name: "behance",
    url: "https://www.behance.net/farah_ali_",
    imgPath: "/images/behance.png",
  },
];

export {
  words,
  abilities,
  expCards,
  eduCards,
  expLogos,
  socialImgs,
  techStackIcons,
  navLinks,
};
