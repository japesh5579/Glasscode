"use client";

import { TiltCard } from "@/components/ui/tilt-card";
import { Award, BookOpen, ExternalLink, GitBranch, X } from "lucide-react";
import { useState } from "react";

const CATEGORIES = ["All", "AI / ML", "Web Apps", "Healthcare"] as const;
type Category = typeof CATEGORIES[number];

interface Project {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  owner: "Chetna" | "Japesh";
  description: string;
  longDesc: string;
  tags: string[];
  image: string;
  accent: string;
  dot: string;
  badge?: string;
  live?: string;
  github?: string;
}

const PROJECTS: Project[] = [
  // ── Chetna ────────────────────────────────────────────────────────────────────
  {
    id: 1,
    title: "Railway Train Crack Detector",
    category: "AI / ML",
    owner: "Chetna",
    description:
      "YOLO-based automated crack detection achieving 92% accuracy with multi-modal audio–visual anomaly detection. Awarded Utility Patent UCRD2025.",
    longDesc:
      "Designed a YOLOv11-based automated grader for railway track crack detection achieving 92% accuracy. Built multi-modal anomaly detection integrating Librosa audio classifiers with real-time visual analytics. Evaluated failure modes iteratively until production-ready — awarded Utility Patent UCRD2025. Stack: Python, TensorFlow, YOLOv11, Librosa.",
    tags: ["Python", "TensorFlow", "YOLOv11", "Librosa"],
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=700&q=80",
    accent: "from-orange-500/10 to-red-500/5",
    dot: "bg-orange-400",
    badge: "Patent UCRD2025",
    github: "#",
  },
  {
    id: 2,
    title: "Multi-Agent AI Framework",
    category: "AI / ML",
    owner: "Chetna",
    description:
      "RL-style task environments with automated graders and multi-agent dependency tracking. Published at ICDAM2025.",
    longDesc:
      "Architected RL-style task environments with automated graders using CrewAI, Ollama, and LangChain. Identified where frontier models take shortcuts and iterated until tasks were rigorous and fair. Detected performance gaps via multi-agent task decomposition and dependency tracking — published at ICDAM2025. Stack: CrewAI, Ollama, LangChain, Python.",
    tags: ["CrewAI", "Ollama", "LangChain", "Python"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80",
    accent: "from-violet-500/10 to-blue-500/5",
    dot: "bg-violet-400",
    badge: "ICDAM2025",
    github: "#",
  },
  {
    id: 3,
    title: "Stress Ease for Youth",
    category: "AI / ML",
    owner: "Chetna",
    description:
      "Behavior-driven LLM engine with RAG-based context-aware stress recommendations and sentiment-analysis feedback loops. Published at ICEAT2024.",
    longDesc:
      "Built a behavior-driven LLM engine with prompt engineering and automated feedback evaluation pipelines using sentiment analysis to reduce model failure cases. Delivered RAG-based context-aware stress management recommendations through AI-driven feedback loops — published at ICEAT2024. Stack: Python, LLM, Prompt Engineering, RAG.",
    tags: ["Python", "LLM", "RAG", "Prompt Engineering"],
    image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=700&q=80",
    accent: "from-emerald-500/10 to-teal-500/5",
    dot: "bg-emerald-400",
    badge: "ICEAT2024",
    github: "#",
  },
  {
    id: 4,
    title: "Aadhaar & PAN Card Detector",
    category: "AI / ML",
    owner: "Chetna",
    description:
      "AI-powered identity document classifier and OCR extractor for Aadhaar & PAN cards, served via a FastAPI backend for KYC pipelines.",
    longDesc:
      "Built an AI-powered document detection pipeline that automatically classifies uploaded images as Aadhaar or PAN cards and extracts key fields — name, DOB, card number, address — using OCR and deep learning. Exposed the entire pipeline as a FastAPI REST API for seamless integration with third-party KYC and onboarding workflows. Handles varied image quality, skew, and lighting conditions robustly. Stack: Python, FastAPI, OpenCV, Tesseract OCR, TensorFlow.",
    tags: ["Python", "FastAPI", "OpenCV", "Tesseract OCR"],
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=700&q=80",
    accent: "from-blue-500/10 to-indigo-500/5",
    dot: "bg-blue-500",
    github: "#",
  },

  // ── Japesh ────────────────────────────────────────────────────────────────────
  {
    id: 5,
    title: "VentiCare Companion",
    category: "Healthcare",
    owner: "Japesh",
    description:
      "Real-time eye-blink detection enabling hands-free ventilator control for 100+ users. Finalist, India-Israel Hackathon 2025.",
    longDesc:
      "Designed a real-time eye-blink detection service using OpenCV, TensorFlow CNNs, FastAPI, and React.js, achieving 90%+ detection accuracy in live environments. Enabled hands-free interaction for 100+ potential users by implementing computer-vision-driven accessibility controls for ventilator support — Finalist at India-Israel Hackathon 2025. Stack: OpenCV, TensorFlow, FastAPI, React.js.",
    tags: ["OpenCV", "TensorFlow", "FastAPI", "React.js"],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80",
    accent: "from-cyan-500/10 to-sky-500/5",
    dot: "bg-cyan-400",
    badge: "Hackathon Finalist 2025",
    github: "https://github.com/japesh5579",
  },
  {
    id: 6,
    title: "Nexus Hub — Market Dashboard",
    category: "Web Apps",
    owner: "Japesh",
    description:
      "Scalable Next.js intelligence dashboard with a custom 2D layout engine, Framer Motion animations, and real-time market analytics.",
    longDesc:
      "Architected a scalable dashboard using Next.js (App Router), Shadcn UI, and Tailwind CSS — building reusable components and centralised state management for improved performance and maintainability. Developed a custom 2D layout engine, Framer Motion–based animations, and real-time data simulation enabling responsive and interactive market analytics visualisation. Stack: Next.js, Shadcn UI, Tailwind CSS, Framer Motion.",
    tags: ["Next.js", "Shadcn UI", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700&q=80",
    accent: "from-indigo-500/10 to-violet-500/5",
    dot: "bg-indigo-400",
    github: "https://github.com/japesh5579",
  },
  {
    id: 7,
    title: "SEVAK.AI — Personal AI Assistant",
    category: "AI / ML",
    owner: "Japesh",
    description:
      "Voice-enabled assistant with CNN-based emotion recognition and STT/TTS pipelines achieving 85%+ intent recognition. Patent under review.",
    longDesc:
      "Architected a voice-enabled personal AI assistant using NLP, CNN-based emotion recognition, and STT/TTS pipelines, achieving 85%+ intent recognition accuracy. Automated system-level operations through intent classification, reducing manual interaction by 50%. Patent application currently under review. Stack: Python, NLP, CNN, STT/TTS.",
    tags: ["Python", "NLP", "CNN", "STT / TTS"],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=700&q=80",
    accent: "from-rose-500/10 to-pink-500/5",
    dot: "bg-rose-400",
    badge: "Patent Pending",
    github: "https://github.com/japesh5579",
  },
  {
    id: 8,
    title: "The Knowledge Nest — Cloud LMS",
    category: "Web Apps",
    owner: "Japesh",
    description:
      "Django + React LMS supporting 1K+ concurrent users with AWS-backed 99.9% uptime and integrated analytics. Published at IoT-SIU 2025.",
    longDesc:
      "Engineered a scalable Learning Management System using Django, React.js, and MySQL supporting 1,000+ concurrent users with integrated analytics dashboards. Provisioned secure RESTful APIs on AWS (EC2, S3, RDS), ensuring 99.9% uptime and improving system reliability by 40% — published at IoT-SIU 2025. Stack: Django, React.js, MySQL, AWS.",
    tags: ["Django", "React.js", "MySQL", "AWS"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=700&q=80",
    accent: "from-amber-500/10 to-orange-500/5",
    dot: "bg-amber-400",
    badge: "IoT-SIU 2025",
    github: "https://github.com/japesh5579",
  },
  {
    id: 9,
    title: "MediRush — 10-Min Medicine Delivery",
    category: "Healthcare",
    owner: "Japesh",
    description:
      "On-demand medicine delivery app promising 10-minute doorstep delivery with real-time order tracking and pharmacy integrations.",
    longDesc:
      "Built MediRush, an on-demand medicine delivery platform targeting 10-minute doorstep delivery. Features include real-time order tracking, pharmacy inventory management, prescription upload & verification, and a smart driver dispatch system. Designed for speed and reliability in urban healthcare access. Stack: React Native, Node.js, MongoDB, Google Maps API.",
    tags: ["React Native", "Node.js", "MongoDB", "Maps API"],
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&q=80",
    accent: "from-green-500/10 to-emerald-500/5",
    dot: "bg-green-400",
    github: "https://github.com/japesh5579",
  },
];

// ── Owner pill colours ────────────────────────────────────────────────────────
const OWNER_STYLES: Record<Project["owner"], string> = {
  Chetna: "bg-[#8B00FF]/10 text-[#8B00FF] border-[#8B00FF]/20",
  Japesh: "bg-[#1E3A73]/10 text-[#1E3A73] border-[#1E3A73]/20",
};

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#8B00FF]/10 border border-[#8B00FF]/30 text-[#8B00FF] text-[10px] font-bold tracking-[0.18em] uppercase mb-5">
      <span className="w-1 h-1 rounded-full bg-[#8B00FF] animate-pulse" />
      {children}
    </div>
  );
}

export default function PortfolioGallery() {
  const [active, setActive] = useState<Category>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [ownerFilter, setOwnerFilter] = useState<"All" | "Chetna" | "Japesh">("All");

  const filtered = PROJECTS.filter((p) => {
    const catMatch = active === "All" || p.category === active;
    const ownerMatch = ownerFilter === "All" || p.owner === ownerFilter;
    return catMatch && ownerMatch;
  });

  return (
    <>
      <section id="portfolio" className="py-20 border-b border-gray-100 bg-gray-50 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="mb-12 text-center">
            <SectionBadge>Portfolio</SectionBadge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-1 mb-3">
              Work That Speaks
            </h2>
            <p className="text-gray-500 max-w-sm mx-auto text-sm">
              Real projects. Real results. Click any card for the full case study.
            </p>
          </div>

          {/* Owner toggle */}
          <div className="flex justify-center gap-2 mb-5">
            {(["All", "Chetna", "Japesh"] as const).map((o) => (
              <button
                key={o}
                suppressHydrationWarning
                onClick={() => setOwnerFilter(o)}
                className={`px-5 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all duration-200 border ${
                  ownerFilter === o
                    ? o === "Chetna"
                      ? "bg-[#8B00FF] border-[#8B00FF] text-white shadow-lg shadow-[#8B00FF]/20"
                      : o === "Japesh"
                      ? "bg-[#1E3A73] border-[#1E3A73] text-white shadow-lg shadow-[#1E3A73]/20"
                      : "bg-gray-900 border-gray-900 text-white"
                    : "bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                {o === "All" ? "All Members" : o}
              </button>
            ))}
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                suppressHydrationWarning
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all duration-200 border ${
                  active === cat
                    ? "bg-[#1E3A73] border-[#1E3A73] text-white shadow-lg shadow-[#1E3A73]/20"
                    : "bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project) => (
              <div key={project.id} onClick={() => setSelected(project)}>
                <TiltCard
                  tiltLimit={7}
                  scale={1.02}
                  effect="gravitate"
                  className={`group cursor-pointer rounded-2xl border border-gray-200 bg-gradient-to-br ${project.accent} bg-white overflow-hidden hover:border-gray-300 transition-colors duration-300 h-full`}
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/10 to-transparent" />

                    {/* Category pill */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200">
                      <span className={`w-1.5 h-1.5 rounded-full ${project.dot}`} />
                      <span className="text-[9px] font-bold text-gray-700 tracking-widest uppercase">
                        {project.category}
                      </span>
                    </div>

                    {/* Badge */}
                    {project.badge && (
                      <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200">
                        <Award size={8} className="text-amber-500" />
                        <span className="text-[8px] font-black text-amber-600 tracking-wide">
                          {project.badge}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card content */}
                  <div className="p-5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[8px] font-black tracking-widest uppercase border mb-2 ${
                        OWNER_STYLES[project.owner]
                      }`}
                    >
                      {project.owner}
                    </span>

                    <h3 className="font-black text-gray-900 text-[15px] mb-2 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-[9px] rounded-md bg-gray-100 text-gray-600 border border-gray-200 font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400 text-sm font-medium">
              No projects match this filter.
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          style={{ animation: "fadeIn 0.2s ease" }}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xl shadow-black/20"
            style={{ animation: "scaleIn 0.25s ease" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover */}
            <div className="relative h-56">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/10 to-transparent" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 border border-gray-200 flex items-center justify-center hover:bg-white transition-colors"
              >
                <X size={14} className="text-gray-700" />
              </button>
              <div className="absolute bottom-4 left-5 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${selected.dot}`} />
                <span className="text-[10px] font-bold text-gray-700 tracking-widest uppercase">
                  {selected.category}
                </span>
                {selected.badge && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 ml-1">
                    <Award size={8} className="text-amber-500" />
                    <span className="text-[8px] font-black text-amber-600">{selected.badge}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-widest uppercase border mb-3 ${
                  OWNER_STYLES[selected.owner]
                }`}
              >
                {selected.owner}
              </span>

              <h3 className="text-2xl font-black text-gray-900 mb-3">{selected.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{selected.longDesc}</p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {selected.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-[10px] rounded-lg bg-gray-100 text-gray-600 border border-gray-200 font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E3A73] hover:bg-[#1E3A73]/90 text-white text-xs font-bold transition-colors shadow-lg shadow-[#1E3A73]/20"
                  >
                    <ExternalLink size={12} /> Live Preview
                  </a>
                )}
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-700 text-xs font-bold transition-colors"
                  >
                    <GitBranch size={12} /> GitHub
                  </a>
                )}
                {selected.badge && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
                    <BookOpen size={12} /> {selected.badge}
                  </span>
                )}
                <button
                  onClick={() => setSelected(null)}
                  className="ml-auto px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-500 text-xs font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
            @keyframes scaleIn { from { opacity: 0; transform: scale(0.95) translateY(8px) } to { opacity: 1; transform: scale(1) translateY(0) } }
          `}</style>
        </div>
      )}
    </>
  );
}