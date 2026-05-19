"use client"

import { Mail } from "lucide-react"
import React from "react"
import { SiGithub } from "react-icons/si"

const FoundersSection: React.FC = () => (
  <section className="w-full flex flex-col items-center text-center gap-6">
    <div className="flex justify-center gap-4 mb-2">
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#8B00FF] via-violet-400 to-[#6600CC] opacity-60 blur-lg" />
        <img
          src="https://api.dicebear.com/8.x/lorelei-neutral/svg?seed=Japesh"
          alt="Japesh Jhatta"
          className="relative size-24 rounded-full border-4 border-zinc-800 shadow-xl z-10"
        />
      </div>
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#8B00FF] via-violet-400 to-[#6600CC] opacity-60 blur-lg" />
        <img
          src="https://api.dicebear.com/8.x/lorelei-neutral/svg?seed=Chetna"
          alt="Chetna Sharma"
          className="relative size-24 rounded-full border-4 border-zinc-800 shadow-xl z-10"
        />
      </div>
    </div>
    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-lg">
      Hi, We&apos;re the<br />
      <span className="bg-gradient-to-r from-[#BF5AF2] to-[#8B00FF] bg-clip-text text-transparent">
        Founders of GlassCode
      </span>
    </h1>
    <p className="text-lg text-zinc-300 max-w-lg mx-auto">
      We build full-stack apps, AI products, and creative digital experiences.
    </p>
  </section>
)

const FounderCards: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
    {/* Japesh */}
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 text-left hover:border-violet-500/40 transition-colors duration-300">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#BF5AF2] to-[#8B00FF] flex items-center justify-center text-white font-black text-lg shrink-0">
          J
        </div>
        <div>
          <h3 className="font-black text-white text-base">Japesh Jhatta</h3>
          <p className="text-[11px] text-violet-400 font-semibold">Co-Founder · Full-Stack & AI</p>
        </div>
      </div>
      <p className="text-sm text-zinc-400 leading-relaxed mb-4">
        Full-stack developer and AI integration specialist. Builds high-performance web apps, SaaS products, and AI-powered tools.
      </p>
      <div className="flex flex-wrap gap-2">
        <a href="https://github.com/japesh5579" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 text-white text-[11px] font-bold hover:bg-zinc-700 transition-colors">
          <SiGithub size={12} /> GitHub
        </a>
        <a href="mailto:japeshjhatta@gmail.com"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8B00FF]/15 border border-[#8B00FF]/30 text-violet-400 text-[11px] font-bold hover:opacity-80 transition-opacity">
          <Mail size={11} /> japeshjhatta@gmail.com
        </a>
      </div>
    </div>

    {/* Chetna */}
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 text-left hover:border-violet-500/40 transition-colors duration-300">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#BF5AF2] to-[#8B00FF] flex items-center justify-center text-white font-black text-lg shrink-0">
          C
        </div>
        <div>
          <h3 className="font-black text-white text-base">Chetna Sharma</h3>
          <p className="text-[11px] text-violet-400 font-semibold">Co-Founder · AI & ML Engineer</p>
        </div>
      </div>
      <p className="text-sm text-zinc-400 leading-relaxed mb-4">
        AI and ML engineer specializing in NLP, computer vision, and intelligent systems. Builds research-driven AI products at GlassCode.
      </p>
      <div className="flex flex-wrap gap-2">
        <a href="https://github.com/Chetnasha" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 text-white text-[11px] font-bold hover:bg-zinc-700 transition-colors">
          <SiGithub size={12} /> GitHub
        </a>
        <a href="mailto:chetna0440@gmail.com"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8B00FF]/15 border border-[#8B00FF]/30 text-violet-400 text-[11px] font-bold hover:opacity-80 transition-opacity">
          <Mail size={11} /> chetna0440@gmail.com
        </a>
      </div>
    </div>
  </div>
)

export const PersonalLanding: React.FC = () => (
  <div className="w-full flex items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 px-6 py-20 text-zinc-50 relative overflow-hidden">
    <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-gradient-to-tr from-[#8B00FF] via-violet-400 to-violet-600 opacity-15 rounded-full blur-3xl pointer-events-none" />
    <div className="w-full max-w-2xl flex flex-col items-center gap-12 z-10">
      <FoundersSection />
      <FounderCards />
    </div>
  </div>
)