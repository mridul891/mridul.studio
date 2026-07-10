export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "x" | "github" | "globe" | "mail" | "linkedin";
};

export type SkillCategory =
  | "Languages"
  | "Frameworks & Libraries"
  | "Databases & ORM";

export type TechItem = {
  name: string;
  icon: string;
  category: SkillCategory;
  invert?: boolean;
};

export const skillCategoryOrder: SkillCategory[] = [
  "Languages",
  "Frameworks & Libraries",
  "Databases & ORM",
];

export type ProjectItem = {
  name: string;
  description: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  tech: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  active?: boolean;
};

export const siteMeta = {
  title: "Mridul Pandey | Full-Stack Developer",
  description:
    "Mridul Pandey is a full-stack developer based in India. Explore projects, experience, and ways to collaborate.",
  ogImage: "/profilephoto.jpg",
};

export const profile = {
  name: "Mridul Pandey",
  location: "Ghaziabad, India",
  email: "pandey.mridul.work@gmail.com",
  phone: "+91 89297 95441",
  pronouns: "he/him",
  image: "/profilephoto.jpg",
  website: "https://mridul-studio.vercel.app",
  github: "https://github.com/mridul891",
  linkedin: "https://www.linkedin.com/in/pandeymridul/",
  intro:
    "I build full-stack products end-to-end, focused on clean UX, strong frontend architecture, and reliable backend integration.",
  roles: [
    "Full-Stack Developer",
    "Frontend Engineer",
    "TypeScript + Next.js Builder",
    "Product-Focused Engineer",
  ],
};

export const education = {
  degree: "B.Tech in Computer Science",
  institute: "Dronacharya Group of Institutions",
  period: "2021 - 2025",
  cgpa: "7.49",
};

export const mainNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Components", href: "/components" },
  { label: "Services", href: "/services" },
];

export const socialLinks: SocialLink[] = [
  { label: "X (Twitter)", href: "https://x.com/work_pandey", icon: "x" },
  { label: "GitHub", href: "https://github.com/mridul891", icon: "github" },
  { label: "Website", href: "https://mridul-studio.vercel.app", icon: "globe" },
  { label: "Email", href: "mailto:pandey.mridul.work@gmail.com", icon: "mail" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pandeymridul/",
    icon: "linkedin",
  },
];

export const techStack: TechItem[] = [
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    category: "Languages",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    category: "Languages",
  },
  {
    name: "Go",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    category: "Languages",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    category: "Frameworks & Libraries",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    category: "Frameworks & Libraries",
    invert: true,
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    category: "Frameworks & Libraries",
  },
  {
    name: "Express",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    category: "Frameworks & Libraries",
    invert: true,
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    category: "Frameworks & Libraries",
  },
  {
    name: "Drizzle",
    icon: "https://cdn.simpleicons.org/drizzle/C5F74F",
    category: "Databases & ORM",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    category: "Databases & ORM",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    category: "Databases & ORM",
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    name: "Creatoros",
    description:
      "Creator workflow and deal tracking platform focused on helping content creators manage collaborations and brand opportunities.",
    image: "/projects/creatoros.png",
    liveUrl: "https://creatoros-murex.vercel.app",
    githubUrl: "https://github.com/mridul891/Creatoros",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    name: "Jotion",
    description:
      "Notion-inspired collaborative workspace with fast UI interactions and modern editor workflows.",
    image: "/projects/jotion-og.png",
    liveUrl: "https://notion-crytek.vercel.app",
    githubUrl: "https://github.com/mridul891/Notion",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
  },
 
];

export const experiences: ExperienceItem[] = [
  {
    role: "Junior Frontend Developer",
    company: "Visibility Stack",
    period: "Oct 2025 - Apr 2026",
    location: "Remote",
    active: false,
    summary:
      "Owned the frontend for both marketing and product surfaces, from public acquisition pages to onboarding and dashboard flows.",
    highlights: [
      "Designed and shipped the full marketing website (Home, Platform, Results, Articles) for an AI visibility and content engineering platform.",
      "Integrated Sanity CMS for blog and academy publishing so the content team could ship independently.",
      "Implemented SEO and structured metadata, including AI crawler readiness (GEO/AEO), aligned with the product thesis.",
      "Built the full multi-step onboarding flow that converts signups into activated users.",
      "Engineered the internal dashboard frontend with reusable components and complex client-side state.",
      "Integrated REST APIs to surface analytics, account insights, and AI visibility data in a unified workspace.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
  },
];

export const contactMethods = [
  {
    title: "Send an email",
    description: "Quickest way to discuss your project",
    href: "mailto:pandey.mridul.work@gmail.com",
  },
  {
    title: "Connect on LinkedIn",
    description: "Professional updates and collaboration",
    href: "https://www.linkedin.com/in/pandeymridul/",
  },
  {
    title: "Follow on X",
    description: "Ideas, builds, and dev updates",
    href: "https://x.com/work_pandey",
  },
];

export const services = [
  {
    title: "Full-Stack Product Development",
    detail:
      "From architecture to deployment, I build complete web applications with modern TypeScript-first stacks.",
  },
  {
    title: "Frontend Engineering",
    detail:
      "Responsive, accessible, and conversion-focused interfaces with reusable component systems.",
  },
  {
    title: "Technical Consulting",
    detail:
      "Support for architecture decisions, code quality, execution planning, and performance improvements.",
  },
];

export const aboutHighlights = [
  "B.Tech in Computer Science, Dronacharya Group of Institutions (2021-2025)",
  "CGPA: 7.49",
  "Finalist, Smart India Hackathon 2024",
  "Comfortable across frontend, backend, APIs, and product delivery",
];

export const componentShowcase = [
  "Reusable section headers and subpage layouts",
  "Project cards with live and GitHub links",
  "GitHub contributions + commit activity modules",
  "Responsive navigation and polished contact surfaces",
];
