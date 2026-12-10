import type { StackIconName } from "./icons";

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────

export interface SocialLinks {
  twitter: string;
  instagram: string;
  linkedin: string;
  github: string;
  codeforces: string;
  leetcode: string;
  whatsapp: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  subtitle: string;
  bio: string;
  availableStatus: string;
  location: string;
  email: string;
  phone: string;
  stats: Stat[];
  social: SocialLinks;
  bookCallLink: string;
  /** Link to the résumé (Google Doc) shown in the navbar dropdown. */
  resume: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  note: string;
  points: string[];
}

export interface Education {
  title: string;
  type: string;
  period: string;
}

export interface Service {
  number: string;
  title: string;
  description: string;
}

export interface ComparisonItem {
  title: string;
  description: string;
}

export interface Comparison {
  good: ComparisonItem;
  bad: ComparisonItem;
}

/** A single tech chip on a project card. `icon` is a tech-stack-icons name;
 *  omit it to render the tech as a plain text chip (e.g. RSA + AES-GCM). */
export interface TechBadge {
  name: string;
  icon?: StackIconName;
}

/** A captioned screen from an app project, shown in the detail page gallery. */
export interface ProjectScreenshot {
  src: string;
  title: string;
  body: string;
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  tech: TechBadge[];
  features: string[];
  github: string;
  /** Omitted for projects without a deployed demo. */
  live?: string;
  /** Shown in the card's browser-frame URL bar. */
  domain: string;
  /** Optional screenshot shown in the card's browser frame (in /public). */
  image?: string;
  /** Captioned screens rendered as a gallery on the detail page. */
  gallery?: ProjectScreenshot[];
  /** Hex accent that tints this card's preview gradient and hover glow. */
  accent: string;
  featured?: boolean;
}

export interface ContactService {
  title: string;
  description: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

/** URL slug for a project's detail page. */
export function projectSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ─────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────

export const personalInfo: PersonalInfo = {
  name: "Prateek Kushwaha",
  role: "Backend & Cloud Engineer",
  tagline: "Backend-Heavy Cloud Engineer",
  subtitle:
    "I build dependable, cloud-native backends — microservices, REST APIs, and streaming pipelines across the Spring ecosystem.",
  bio: "I'm a software engineer who loves building dependable systems and shipping them fast. My stack centers on Java and Python — cloud-native microservices, REST APIs, and streaming pipelines across the Spring ecosystem.\n\nI build backends for carbon-related financial services at CARBONSYNC, and earlier interned at Cognifyz Technologies working on Spring Boot and the JVM ecosystem.\n\nIn my spare time I build tools that solve problems I run into — whether that's developer tooling, automation, or anything that makes the job easier. Based in Delhi, India; open to remote, hybrid, or on-site work.",
  availableStatus: "Open to work · Recruiters welcome",
  location: "Delhi, India",
  email: "prateekkushwaha868@gmail.com",
  phone: "+91 8368737880",
  stats: [
    { value: "2", label: "Backend roles" },
    { value: "4", label: "Featured projects" },
  ],
  social: {
    twitter: "https://x.com/itsprateek4510",
    instagram: "https://www.instagram.com/itsprateek4510",
    linkedin: "https://www.linkedin.com/in/itsprateek4510",
    github: "https://github.com/itsprateek4510",
    codeforces: "https://codeforces.com/profile/itsprateek4510",
    leetcode: "https://leetcode.com/itsprateek4510",
    whatsapp: "https://wa.me/918368737880",
  },
  bookCallLink: "https://wa.me/918368737880",
  resume:
    "https://docs.google.com/document/d/1k158R1bcwa5I8CYQeMK3JwgRx_qRUMAPUSPx_h4o42Y/edit?usp=sharing",
};

export const experience: ExperienceEntry[] = [
  {
    role: "Back-End Developer",
    company: "CARBONSYNC",
    period: "May 2026 – Present",
    location: "Noida, India · On-site",
    note: "Building robust backends for carbon-related financial services.",
    points: [
      "Developing microservices for carbon emissions ingestion, calculation, and financial reporting.",
      "Building secure, auditable REST APIs that handle sensitive financial and regulatory data.",
      "Implementing caching and messaging to keep pipelines scalable and consistent.",
    ],
  },
  {
    role: "Java Developer",
    company: "Cognifyz Technologies",
    period: "Jun 2025 – Jul 2025",
    location: "Delhi, India · Remote",
    note: "Internship — Spring Boot, REST APIs, and the JVM ecosystem.",
    points: [
      "Built REST APIs with Spring Boot, covering data access, security, and web layers.",
      "Working hands-on across the JVM ecosystem — Maven, Git flows, writing unit tests with JUnit.",
    ],
  },
];

export const skills: string[] = [
  "Java",
  "Spring Boot",
  "Microservices",
  "REST APIs",
  "Python",
  "Apache Kafka",
  "Redis",
  "MySQL",
  "Docker",
];

export const education: Education[] = [
  {
    title: "B.Tech — Computer Science",
    type: "Galgotias College",
    period: "2024–2028",
  },
  {
    title: "12th (PCM) — Modern School",
    type: "School",
    period: "2010–2024",
  },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Backend Development",
    description:
      "Designing dependable microservices and REST APIs with Java and Spring Boot.",
  },
  {
    number: "02",
    title: "Event-Driven Systems",
    description:
      "Building asynchronous, durable pipelines with Kafka, RabbitMQ, and WebSockets.",
  },
  {
    number: "03",
    title: "Cloud-Native Delivery",
    description:
      "Containerizing services with Docker and Linux, tuned with Redis caching and reliable data access.",
  },
  {
    number: "04",
    title: "AI-Powered Features",
    description:
      "Integrating Python-based AI into real products, including long-term memory mentors.",
  },
];

export const comparisons: Comparison[] = [
  {
    good: {
      title: "Reliable by Design",
      description:
        "Idempotent, deduplicated systems that settle work exactly once",
    },
    bad: {
      title: "Fragile Services",
      description: "Duplicate work and silent failures under load",
    },
  },
  {
    good: {
      title: "Event-Driven & Scalable",
      description:
        "Asynchronous pipelines that stay durable and low-latency",
    },
    bad: {
      title: "Tightly Coupled Systems",
      description: "Synchronous chains that break when one service slows down",
    },
  },
  {
    good: {
      title: "Security-Conscious APIs",
      description:
        "Auditable endpoints with encryption and sensitive data handled with care",
    },
    bad: {
      title: "Overlooked Edge Cases",
      description: "Security and failure paths treated as an afterthought",
    },
  },
  {
    good: {
      title: "Clear Communication",
      description:
        "Open updates and honest trade-offs throughout the build",
    },
    bad: {
      title: "Black-Box Delivery",
      description: "No visibility into progress, decisions, or blockers",
    },
  },
];

export const projectStats: Stat[] = [
  { value: "4", label: "Featured projects" },
  { value: "2", label: "Backend roles" },
];

/** Projects built end-to-end by Prateek — source links point to his GitHub profile. */
export const projects: Project[] = [
  {
    title: "AI Cloud Cost Detective",
    tagline: "AI-powered AWS cost & misconfiguration scanner",
    description:
      "Finds cloud waste with deterministic boto3 rules — unattached EBS volumes, unused IPs, idle EC2/NAT/load balancers, log groups without retention — and uses Gemini only to explain and prioritize. Savings are computed in code, never by the model.",
    tech: [
      { name: "FastAPI" },
      { name: "Python", icon: "python" },
      { name: "AWS / boto3", icon: "aws" },
      { name: "Redis", icon: "redis" },
      { name: "PostgreSQL" },
      { name: "Gemini", icon: "gemini" },
    ],
    features: [
      "Eight deterministic rules across EBS, EIP, EC2, NAT, logs, load balancers, snapshots and RDS",
      "STS AssumeRole + ExternalId — no customer AWS keys stored",
      "ARQ/Redis background scans with region progress and skipped-check reporting",
      "Gemini summaries from sanitized findings; Cost Explorer history and weekly email/Slack reports",
    ],
    github: "https://github.com/itsprateek4510/AI-Cloud-Cost-Detective",
    live: "https://cost-detective.onrender.com/",
    domain: "cost-detective.onrender.com",
    image: "/projects/cost-detective.jpg",
    accent: "#38bdf8",
    featured: true,
  },
  {
    title: "UPI Offline Mesh Payment System",
    tagline: "Offline-first UPI over a device-to-device mesh",
    description:
      "Payments shouldn't stop when the internet does. This system keeps UPI alive when connectivity drops by routing each transaction through a peer-to-peer mesh of nearby devices until one of them reaches the network.",
    tech: [
      { name: "Spring Boot", icon: "spring" },
      { name: "RSA + AES-GCM" },
      { name: "P2P Mesh Networking" },
    ],
    features: [
      "Routes payments device-to-device through a P2P mesh",
      "Hybrid RSA + AES-GCM keeps relay nodes from reading or tampering with packets",
      "Atomic deduplication settles each payment exactly once",
    ],
    github: "https://github.com/itsprateek4510/payment-system",
    domain: "github.com/itsprateek4510/payment-system",
    image: "/projects/meshpay-home-card.png",
    accent: "#10b981",
    gallery: [
      {
        src: "/projects/meshpay-login.png",
        title: "Sign-in",
        body:
          "Google sign-in binds each phone to the shared cloud wallet. The backend URL is configurable, so the app can point at an ngrok tunnel or an emulator host.",
      },
      {
        src: "/projects/meshpay-home.png",
        title: "Wallet home",
        body:
          "Balance, VPA and the two entry points: Scan & Pay online, or Mesh for offline hops. Header chips report cloud sync and mesh readiness.",
      },
      {
        src: "/projects/meshpay-transactions.png",
        title: "Wallets & activity",
        body:
          "One primary wallet per Google account, seeded with ₹10,000 for the demo, above the recent transaction list with amounts and timestamps.",
      },
      {
        src: "/projects/meshpay-scan-pay.png",
        title: "Scan & Pay",
        body:
          "Scan a Payment QR or paste an upimesh:// link. Checkout shows amount due, receiver VPA, note and payment ID before the payer confirms.",
      },
      {
        src: "/projects/meshpay-relay.png",
        title: "Mesh relay",
        body:
          "Nearby P2P radio over Bluetooth / Wi-Fi Direct, an offline test mode that pauses the cloud bridge, and the encrypted payment composer.",
      },
      {
        src: "/projects/meshpay-hop-qr.png",
        title: "Hop QR & bridge",
        body:
          "A pending packet rendered as a QR another phone can scan to carry it further, with the hop path and the DUPLICATE_DROPPED outcome.",
      },
      {
        src: "/projects/meshpay-queue.png",
        title: "Mesh packet queue",
        body:
          "Store-and-forward queue listing each packet, its hops and status; any phone that regains connectivity can bridge-settle it.",
      },
      {
        src: "/projects/meshpay-ledger.png",
        title: "Ledger & account",
        body:
          "Double-entry audit trail with the running balance after each debit, alongside device hop identity and key sync.",
      },
      {
        src: "/projects/meshpay-bridge-log.png",
        title: "Bridge log",
        body:
          "Every bridge settlement attempt recorded with packet hash, hop count and result — duplicates are dropped, never double-settled.",
      },
    ],
  },
  {
    title: "Git Clone — Python Implementation",
    tagline: "A from-scratch Git client in Python",
    description:
      "Reimplements Git's clone behaviour from scratch with zero Git libraries — speaks the Git HTTP protocol, downloads pack files, and reconstructs the full commit history and working directory.",
    tech: [
      { name: "Python", icon: "python" },
      { name: "Git HTTP Protocol" },
      { name: "Packfile Parsing" },
    ],
    features: [
      "Fetches refs over the real Git HTTP protocol",
      "Parses and decompresses packfiles without Git libraries",
      "Reconstructs commits, trees, and the working directory",
    ],
    github: "https://github.com/itsprateek4510/my_own_git_impl",
    live: "https://myowngitimpl.vercel.app",
    domain: "myowngitimpl.vercel.app",
    image: "/projects/my-own-git.jpg",
    accent: "#8b5cf6",
  },
  {
    title: "alvrn — Developer Resource Library",
    tagline: "Hand-checked library of courses, tools and books",
    description:
      "A small library for developers where every course, tool, book and channel is read end-to-end, scored out of ten, and kept only while it still earns its place — organized into sixteen shelves with a deadline board for hackathons and programmes.",
    tech: [
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
    features: [
      "290 hand-checked picks across 16 topic shelves",
      "Every resource read end-to-end and scored out of ten",
      "⌘K search with a live hackathon and programme deadline board",
      "Shelf indexes and filters for fast browsing",
    ],
    github: "https://github.com/itsprateek4510/alvrn-student-store",
    live: "https://alvrn-student-store.vercel.app/",
    domain: "alvrn-student-store.vercel.app",
    image: "/projects/alvrn.jpg",
    accent: "#f59e0b",
  },
];

export const contactServices: ContactService[] = [
  {
    title: "Backend & Cloud Systems",
    description:
      "Building secure, cloud-native services with Java, Spring Boot, and clean REST API design.",
  },
  {
    title: "Event-Driven & AI Systems",
    description:
      "Designing asynchronous pipelines with Kafka and Redis, and integrating Python-based AI into real products.",
  },
];

export const footerLinks: FooterLink[] = [
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Profile", href: "#profile" },
  { label: "Reviews", href: "#why-me" },
  { label: "Contact", href: "#contact" },
];
