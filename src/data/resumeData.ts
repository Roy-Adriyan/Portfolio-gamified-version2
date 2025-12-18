export interface Project {
  id: string;
  title: string;
  summary: string;
  role: string;
  techStack: string[];
  links?: { label: string; url: string }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  details?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export const personalInfo = {
  name: "Adriyan Roy",
  title: "AI/ML Developer & Data Science Enthusiast",
  email: "adr.debroy@gmail.com",
  phone: "8287517425",
  location: "New Delhi, India",
  summary: "Passionate and results-driven B.Tech CSE (AIML) student with hands-on project experience in applying AI models and integrating them into real-world web applications. Skilled in software development and effective communication, with a strong commitment to leveraging technology for impactful solutions in IT and AI-driven industries.",
  social: {
    github: "https://github.com/adriyanroy",
    linkedin: "https://linkedin.com/in/adriyanroy",
  }
};

export const skills: Skill[] = [
  {
    category: "Languages",
    items: ["C++", "C", "Java", "SQL", "Python"]
  },
  {
    category: "Developer Tools",
    items: ["Git", "VS Code", "IntelliJ"]
  },
  {
    category: "Data Science & ML",
    items: ["Pandas", "NumPy", "scikit-learn", "TensorFlow"]
  }
];

export const projects: Project[] = [
  {
    id: "ecosense-ai",
    title: "Eco Sense AI",
    summary: "Built an AI-powered web app using React and TensorFlow with 90%+ model accuracy to classify waste as recyclable or non-recyclable. Reduced image processing time by 40% using base64 encoding and Axios integration. Increased mobile accessibility by 60% through responsive UI. Recognised IEEE Research Paper for the 15th International Conference for Sustainability Waste Management.",
    role: "Full Stack Developer",
    techStack: ["React", "TensorFlow.js", "Tailwind CSS", "Axios"],
    links: [
      { label: "GitHub", url: "https://github.com/adriyanroy/ecosense-ai" }
    ]
  },
  {
    id: "ecommerce-dbms",
    title: "E-Commerce Database Management System",
    summary: "Designed and implemented a relational database with 10+ normalized tables to manage key e-commerce functions including users, products, orders, and logistics. Improved query efficiency by 15–20% through optimized schema structure and indexing. Enabled analysis of 200+ sample customer interactions.",
    role: "Database Developer",
    techStack: ["MySQL", "Database Design", "SQL Optimization"],
    links: [
      { label: "GitHub", url: "https://github.com/adriyanroy/ecommerce-dbms" }
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "oracle-cloud",
    title: "Oracle Cloud Infrastructure 2024 Certified Foundations Associate",
    issuer: "Oracle",
    date: "January 2025",
    credentialUrl: "#"
  },
  {
    id: "fortinet-cybersecurity",
    title: "Fortinet Certified Associate in Cybersecurity",
    issuer: "Fortinet",
    date: "May 2025",
    credentialUrl: "#"
  }
];

export const experience: Experience[] = [];

export const education: Education[] = [
  {
    degree: "B.Tech CSE (AIML)",
    institution: "SRM University",
    year: "Sep 2022 – Present",
    details: "CGPA: 7.84"
  },
  {
    degree: "CBSE XII",
    institution: "Mount Carmel School",
    year: "Apr 2021 – Mar 2022",
    details: "Percentage: 87% (435/500) | Subjects: Chemistry, Mathematics, Informatics Practices"
  }
];

export const badges: Badge[] = [
  {
    id: "badge-explorer",
    name: "Explorer",
    description: "Started the journey",
    icon: "🚀",
    unlocked: true
  },
  {
    id: "badge-skills",
    name: "Skill Master",
    description: "Discovered all skills",
    icon: "⚔️",
    unlocked: false
  },
  {
    id: "badge-projects",
    name: "Project Hunter",
    description: "Viewed all projects",
    icon: "🏆",
    unlocked: false
  },
  {
    id: "badge-certs",
    name: "Certificate Collector",
    description: "Found all certifications",
    icon: "📜",
    unlocked: false
  },
  {
    id: "badge-contact",
    name: "Connector",
    description: "Reached out via contact",
    icon: "💬",
    unlocked: false
  },
  {
    id: "badge-completionist",
    name: "Completionist",
    description: "Visited all zones",
    icon: "👑",
    unlocked: false
  }
];
