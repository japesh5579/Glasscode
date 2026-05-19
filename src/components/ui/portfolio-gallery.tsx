"use client";

import { TiltCard } from "@/components/ui/tilt-card";
import { ExternalLink, GitBranch, X } from "lucide-react";
import { useState } from "react";

const CATEGORIES = ["All", "Web Apps", "AI Projects", "E-Commerce", "Creative"] as const;
type Category = typeof CATEGORIES[number];

interface Project {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  description: string;
  longDesc: string;
  tags: string[];
  image: string;
  accent: string;
  dot: string;
  live?: string;
  github?: string;
}

const PROJECTS: Project[] = [
  {
    id: 11,
    title: "MediRush",
    category: "Web Apps",
    description: "Healthcare emergency platform connecting patients with medical services rapidly and efficiently.",
    longDesc: "MediRush is a healthcare emergency platform built with TypeScript that connects patients with medical services in real time. Features include emergency request handling, service provider matching, live status tracking, and a responsive dashboard for healthcare professionals.",
    tags: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=700&q=80",
    accent: "from-red-500/10 to-rose-500/5",
    dot: "bg-red-400",
    github: "https://github.com/japesh5579/MediRush1",
  },
  {
    id: 12,
    title: "VentiCare",
    category: "Web Apps",
    description: "Smart ventilator care management system for healthcare providers with real-time patient monitoring.",
    longDesc: "VentiCare is a TypeScript-based healthcare management system designed for ventilator care monitoring. Provides real-time patient data dashboards, alert systems, care logs, and reporting tools for ICU and respiratory care teams.",
    tags: ["TypeScript", "React", "Healthcare", "Dashboard"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80",
    accent: "from-teal-500/10 to-cyan-500/5",
    dot: "bg-teal-400",
    github: "https://github.com/japesh5579/VentiCare",
  },
  {
    id: 13,
    title: "Nexus Hub",
    category: "Web Apps",
    description: "Centralised TypeScript platform hub with live deployment on Vercel for seamless project management.",
    longDesc: "Nexus Hub is a centralised platform built with TypeScript that serves as a unified dashboard for managing projects, resources, and team collaboration. Deployed live on Vercel with optimised performance and a clean, modern interface.",
    tags: ["TypeScript", "Next.js", "Vercel", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&q=80",
    accent: "from-indigo-500/10 to-violet-500/5",
    dot: "bg-indigo-400",
    live: "https://nexus-hub-new.vercel.app",
    github: "https://github.com/japesh5579/Nexus_Hub_new",
  },
  {
    id: 14,
    title: "LMS Platform",
    category: "Web Apps",
    description: "Full-featured Learning Management System with course creation, progress tracking, and student dashboards.",
    longDesc: "A comprehensive Learning Management System built with JavaScript featuring course creation tools, video lessons, quizzes, student progress tracking, instructor dashboards, and certificate generation. Designed for scalable online education delivery.",
    tags: ["JavaScript", "Node.js", "React", "MongoDB"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=700&q=80",
    accent: "from-amber-500/10 to-yellow-500/5",
    dot: "bg-amber-400",
    github: "https://github.com/japesh5579/LMS",
  },
  {
    id: 15,
    title: "Project Drishti",
    category: "AI Projects",
    description: "Computer vision project enabling intelligent visual recognition and scene understanding.",
    longDesc: "Project Drishti (meaning 'vision' in Sanskrit) is a computer vision application built with JavaScript that enables intelligent visual recognition, object detection, and scene understanding. Leverages modern ML models for real-time image analysis in the browser.",
    tags: ["JavaScript", "Computer Vision", "TensorFlow.js", "Canvas API"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=700&q=80",
    accent: "from-violet-500/10 to-fuchsia-500/5",
    dot: "bg-violet-400",
    github: "https://github.com/japesh5579/Project-Drishti",
  },
  {
    id: 21,
    title: "Railway Track Defect Detector",
    category: "AI Projects",
    description: "AI-based acoustic wave system that detects railway track cracks, fractures and wear in real-time — reducing derailments by 35%.",
    longDesc: "An AI-powered acoustic monitoring system mounted on trains to detect track defects like cracks, fractures, and broken sleepers. The Master Module uses Raspberry Pi running TinyML models to analyze frequency data from Piezoelectric sensors. A trackside Child Module uses ESP-CAM for visual defect detection and relays data via LoRa. AI algorithms detect frequency anomalies in real-time and instantly alert train supervisors and station admins via a dual user interface. Built with TensorFlow Lite for edge inference, Firebase for backend, and MongoDB for data storage. Reduces derailments by 35% and automates track inspection at scale.",
    tags: ["TinyML", "TensorFlow Lite", "Raspberry Pi", "LoRa", "Firebase", "MongoDB", "ESP-CAM", "Python"],
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=700&q=80",
    accent: "from-orange-500/10 to-red-500/5",
    dot: "bg-orange-400",
    github: "https://github.com/Chetnasha/Railwaytraincrackdetector",
  },
  {
    id: 22,
    title: "AIFORAI – AutoDev AI Framework",
    category: "AI Projects",
    description: "Multi-agent AI framework that autonomously plans, assigns and executes development tasks using LLMs.",
    longDesc: "AIFORAI is an AI-powered automated development framework built on a multi-agent architecture. A Main Controller routes user input to a Task Manager, which dynamically assigns tasks to specialized AI agents. Each agent communicates with an LLM via a dedicated wrapper layer — enabling autonomous task planning, reasoning, and execution. The architecture is fully modular: new agents and tasks can be added without touching core logic. Designed as a foundation for future autonomous developer tools and ideal for agentic AI research. Built with Python and designed to plug into OpenAI or any LLM API.",
    tags: ["Python", "Multi-Agent AI", "LLM", "OpenAI API", "Agentic AI"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80",
    accent: "from-blue-500/10 to-cyan-500/5",
    dot: "bg-blue-400",
    github: "https://github.com/Chetnasha/AIFORAI",
  },
  {
    id: 23,
    title: "Stress Ease for Youth",
    category: "AI Projects",
    description: "AI mental wellness app that detects emotions and intent from text to deliver personalized, empathetic stress-relief guidance.",
    longDesc: "Stress Ease is an AI-powered mental wellness system built for youth. It goes beyond generic chatbots by combining Sentiment Analysis (positive/negative/stressed) with Intent Detection (motivation, relaxation, emotional support) to craft deeply personalized LLM responses via prompt engineering. The pipeline: user text → sentiment analysis → intent detection → structured LLM prompt → empathetic response. A feedback loop enables continuous improvement over time. Built with Python using modular components for sentiment, intent, LLM handling, and a clean entry point. Future roadmap includes emotion intensity scoring, memory-based personalization, and a mobile interface.",
    tags: ["Python", "NLP", "Sentiment Analysis", "LLM", "Prompt Engineering", "Mental Health AI"],
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=700&q=80",
    accent: "from-green-500/10 to-emerald-500/5",
    dot: "bg-green-400",
    github: "https://github.com/Chetnasha/stress_ease",
  },
  {
    id: 20,
    title: "OvenWhisk",
    category: "Creative",
    description: "Beautiful recipe and cooking platform with curated content, ingredient search, and step-by-step guides.",
    longDesc: "OvenWhisk is a JavaScript-powered recipe and cooking platform featuring curated recipe collections, ingredient-based search, step-by-step cooking guides, and a clean, appetising UI. Designed to make home cooking enjoyable and approachable.",
    tags: ["JavaScript", "React", "CSS", "API"],
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80",
    accent: "from-rose-500/10 to-orange-500/5",
    dot: "bg-rose-400",
    github: "https://github.com/japesh5579/OvenWhisk-updated",
  },
];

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

  const filtered = active === "All" ? PROJECTS : PROJECTS.filter(p => p.category === active);

  return (
    <>
      <section id="portfolio" className="py-20 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="mb-12 text-center">
            <SectionBadge>Portfolio</SectionBadge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mt-1 mb-3">Work That Speaks</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto text-sm">Real projects. Real results. Click any card for the full case study.</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all duration-200 border ${
                  active === cat
                    ? "bg-[#8B00FF] border-[#8B00FF] text-white shadow-lg shadow-[#8B00FF]/20"
                    : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(project => (
              <div key={project.id} onClick={() => setSelected(project)}>
              <TiltCard
                tiltLimit={7}
                scale={1.02}
                effect="gravitate"
                className={`group cursor-pointer rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br ${project.accent} bg-white dark:bg-gray-800/60 overflow-hidden hover:border-gray-300 dark:hover:border-gray-600 transition-colors duration-300`}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-500 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/80 dark:from-gray-900/80 via-white/10 dark:via-gray-900/10 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
                    <span className={`w-1.5 h-1.5 rounded-full ${project.dot}`} />
                    <span className="text-[9px] font-bold text-gray-700 dark:text-gray-300 tracking-widest uppercase">{project.category}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-black text-gray-900 dark:text-gray-100 text-[15px] mb-2 leading-snug">{project.title}</h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map(t => (
                      <span key={t} className="px-2 py-0.5 text-[9px] rounded-md bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 font-semibold">{t}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
              </div>
            ))}
          </div>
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
            className="relative w-full max-w-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-2xl shadow-black/20"
            style={{ animation: "scaleIn 0.25s ease" }}
            onClick={e => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative h-56">
              <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 dark:from-gray-900/80 via-white/10 dark:via-gray-900/10 to-transparent" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-colors"
              >
                <X size={14} className="text-gray-700 dark:text-gray-300" />
              </button>
              <div className="absolute bottom-4 left-5 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${selected.dot}`} />
                <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300 tracking-widest uppercase">{selected.category}</span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              <h3 className="text-2xl font-black text-gray-900 dark:text-gray-100 mb-3">{selected.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">{selected.longDesc}</p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {selected.tags.map(t => (
                  <span key={t} className="px-2.5 py-1 text-[10px] rounded-lg bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 font-semibold">{t}</span>
                ))}
              </div>
              <div className="flex gap-3">
                {selected.live && (
                  <a href={selected.live} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#8B00FF] hover:bg-[#8B00FF]/90 text-white text-xs font-bold transition-colors shadow-lg shadow-[#8B00FF]/20">
                    <ExternalLink size={12} /> Live Preview
                  </a>
                )}
                {selected.github && (
                  <a href={selected.github} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-bold transition-colors">
                    <GitBranch size={12} /> GitHub
                  </a>
                )}
                <button onClick={() => setSelected(null)}
                  className="ml-auto px-4 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-xs font-semibold transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
            @keyframes scaleIn { from { opacity: 0; transform: scale(0.95) translateY(8px) } to { opacity: 1; transform: scale(1) translateY(0) } }
          `}</style>
        </div>
      )}
    </>
  );
}