// Portfolio Types
// Type definitions for portfolio data

export interface Profile {
  name: string;
  age: number;
  title: string;
  tagline: string;
  bio: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  avatar?: string;
  resume?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  icon?: string;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDesc?: string;
  image?: string;
  demoUrl?: string;
  githubUrl?: string;
  technologies?: string[];
  featured: boolean;
  order: number;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description: string;
  achievements?: string[];
  order: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  startDate: string;
  endDate?: string;
  description?: string;
  order: number;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon?: string;
  order: number;
}

export interface PortfolioData {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  socialLinks: SocialLink[];
}

// Default portfolio data for Sugeng Saputra
export const defaultProfile: Profile = {
  name: "Sugeng Saputra",
  age: 27,
  title: "Full Stack Developer",
  tagline: "Crafting Digital Experiences with Passion & Precision",
  bio: `Saya adalah seorang Full Stack Developer berusia 27 tahun dengan passion dalam menciptakan solusi digital yang inovatif dan user-friendly. Dengan pengalaman lebih dari 5 tahun di industri teknologi, saya telah mengerjakan berbagai proyek mulai dari startup hingga enterprise-level applications.

Saya percaya bahwa kode yang baik adalah kode yang tidak hanya berfungsi, tetapi juga mudah dibaca, di-maintain, dan scalable. Saya selalu berusaha untuk terus belajar dan mengikuti perkembangan teknologi terbaru.`,
  email: "sugeng.saputra@email.com",
  phone: "+62 812 3456 7890",
  location: "Jakarta, Indonesia",
  website: "https://sugengsaputra.dev",
};

export const defaultSkills: Skill[] = [
  { id: "1", name: "React/Next.js", category: "Frontend", level: 95, order: 1 },
  { id: "2", name: "TypeScript", category: "Frontend", level: 90, order: 2 },
  { id: "3", name: "Tailwind CSS", category: "Frontend", level: 92, order: 3 },
  { id: "4", name: "Node.js", category: "Backend", level: 88, order: 4 },
  { id: "5", name: "Python", category: "Backend", level: 85, order: 5 },
  { id: "6", name: "PostgreSQL", category: "Backend", level: 82, order: 6 },
  { id: "7", name: "MongoDB", category: "Backend", level: 80, order: 7 },
  { id: "8", name: "Docker", category: "DevOps", level: 78, order: 8 },
  { id: "9", name: "AWS", category: "DevOps", level: 75, order: 9 },
  { id: "10", name: "Git", category: "Tools", level: 95, order: 10 },
  { id: "11", name: "Figma", category: "Design", level: 70, order: 11 },
  { id: "12", name: "Framer Motion", category: "Frontend", level: 88, order: 12 },
];

export const defaultProjects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Platform e-commerce modern dengan fitur real-time inventory dan payment gateway terintegrasi.",
    longDesc: "Platform e-commerce yang dibangun dengan Next.js, PostgreSQL, dan Stripe. Fitur termasuk real-time inventory management, multi-vendor support, dan analitik dashboard.",
    image: "/projects/ecommerce.jpg",
    demoUrl: "https://demo-ecommerce.example.com",
    githubUrl: "https://github.com/sugeng/ecommerce",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    featured: true,
    order: 1,
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Aplikasi manajemen tugas kolaboratif dengan real-time updates dan integrasi calendar.",
    longDesc: "Aplikasi task management yang mendukung tim kolaborasi dengan fitur drag-and-drop, real-time updates via WebSocket, dan integrasi dengan Google Calendar.",
    image: "/projects/taskmanager.jpg",
    demoUrl: "https://demo-tasks.example.com",
    githubUrl: "https://github.com/sugeng/taskmanager",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Redux"],
    featured: true,
    order: 2,
  },
  {
    id: "3",
    title: "AI Chat Assistant",
    description: "Chatbot AI dengan NLP untuk customer service automation.",
    longDesc: "Chatbot AI yang menggunakan OpenAI GPT untuk memberikan respons intelligent kepada pelanggan. Terintegrasi dengan CRM dan mendukung multi-language.",
    image: "/projects/chatbot.jpg",
    demoUrl: "https://demo-chatbot.example.com",
    githubUrl: "https://github.com/sugeng/ai-chatbot",
    technologies: ["Python", "FastAPI", "OpenAI", "Redis", "Docker"],
    featured: true,
    order: 3,
  },
  {
    id: "4",
    title: "Analytics Dashboard",
    description: "Dashboard analitik real-time untuk business intelligence.",
    longDesc: "Dashboard analitik yang menampilkan data real-time dengan visualisasi interaktif menggunakan Chart.js dan D3.js. Support untuk multiple data sources.",
    image: "/projects/dashboard.jpg",
    demoUrl: "https://demo-analytics.example.com",
    githubUrl: "https://github.com/sugeng/analytics",
    technologies: ["React", "D3.js", "Chart.js", "Node.js", "PostgreSQL"],
    featured: false,
    order: 4,
  },
  {
    id: "5",
    title: "Social Media App",
    description: "Platform social media dengan fitur stories dan live streaming.",
    longDesc: "Aplikasi social media yang mendukung posting, stories, dan live streaming. Dibangun dengan arsitektur microservices untuk scalability.",
    image: "/projects/social.jpg",
    demoUrl: "https://demo-social.example.com",
    githubUrl: "https://github.com/sugeng/social-app",
    technologies: ["Next.js", "AWS", "FFmpeg", "Redis", "PostgreSQL"],
    featured: false,
    order: 5,
  },
  {
    id: "6",
    title: "Inventory Management System",
    description: "Sistem manajemen inventori dengan barcode scanning dan reporting.",
    longDesc: "Sistem inventori yang mendukung barcode scanning, automated reorder points, dan comprehensive reporting. Terintegrasi dengan accounting software.",
    image: "/projects/inventory.jpg",
    demoUrl: "https://demo-inventory.example.com",
    githubUrl: "https://github.com/sugeng/inventory",
    technologies: ["Vue.js", "Laravel", "MySQL", "Docker", "Redis"],
    featured: false,
    order: 6,
  },
];

export const defaultExperiences: Experience[] = [
  {
    id: "1",
    company: "Tech Innovators Indonesia",
    position: "Senior Full Stack Developer",
    location: "Jakarta",
    startDate: "2022-01",
    endDate: null,
    description: "Memimpin tim pengembangan dalam membuat solusi enterprise untuk klien Fortune 500. Bertanggung jawab atas arsitektur sistem dan code review.",
    achievements: [
      "Meningkatkan performa aplikasi hingga 40%",
      "Memimpin migrasi ke microservices architecture",
      "Mentoring 5 junior developers",
      "Implementasi CI/CD pipeline yang mengurangi deployment time 60%",
    ],
    order: 1,
  },
  {
    id: "2",
    company: "StartupXYZ",
    position: "Full Stack Developer",
    location: "Jakarta",
    startDate: "2020-03",
    endDate: "2021-12",
    description: "Mengembangkan platform SaaS dari awal hingga launch. Bekerja dengan tim kecil dalam environment agile.",
    achievements: [
      "Membangun MVP dalam 3 bulan",
      "Scaling sistem dari 100 ke 10,000+ users",
      "Implementasi real-time features dengan WebSocket",
    ],
    order: 2,
  },
  {
    id: "3",
    company: "Digital Agency Pro",
    position: "Frontend Developer",
    location: "Bandung",
    startDate: "2018-06",
    endDate: "2020-02",
    description: "Membangun website dan web applications untuk berbagai klien dari berbagai industri.",
    achievements: [
      "Menyelesaikan 50+ proyek klien",
      "Mendapat rating 4.9/5 dari klien",
      "Implementasi design system untuk konsistensi UI",
    ],
    order: 3,
  },
];

export const defaultEducation: Education[] = [
  {
    id: "1",
    institution: "Universitas Indonesia",
    degree: "Sarjana",
    field: "Teknik Informatika",
    startDate: "2014",
    endDate: "2018",
    description: "Lulus dengan predikat Cum Laude. Aktif dalam organisasi dan kompetisi programming.",
    order: 1,
  },
  {
    id: "2",
    institution: "Online Courses & Certifications",
    degree: "Sertifikasi",
    field: "AWS Solutions Architect, Google Cloud Professional",
    startDate: "2020",
    endDate: null,
    description: "Berbagai sertifikasi profesional untuk meningkatkan kompetensi di bidang cloud computing.",
    order: 2,
  },
];

export const defaultSocialLinks: SocialLink[] = [
  { id: "1", platform: "github", url: "https://github.com/sugengsaputra", icon: "Github", order: 1 },
  { id: "2", platform: "linkedin", url: "https://linkedin.com/in/sugengsaputra", icon: "Linkedin", order: 2 },
  { id: "3", platform: "twitter", url: "https://twitter.com/sugengsaputra", icon: "Twitter", order: 3 },
  { id: "4", platform: "instagram", url: "https://instagram.com/sugengsaputra", icon: "Instagram", order: 4 },
];

// Google Sheets configuration
export interface GoogleSheetConfig {
  sheetId: string;
  apiKey?: string;
  ranges: {
    profile?: string;
    skills?: string;
    projects?: string;
    experiences?: string;
    education?: string;
    socialLinks?: string;
  };
}

// Default Google Sheet ID for portfolio data
// Users can replace this with their own published Google Sheet
export const DEFAULT_GOOGLE_SHEET_ID = "";
