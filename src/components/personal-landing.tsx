"use client"

import React, { useRef, useState } from "react"
import { SiGithub, SiLinkedin } from "react-icons/si"
import { twMerge } from "tailwind-merge"

const FOUNDERS = [
  {
    name: "Japesh Jhatta",
    role: "Co-Founder, GlassCode",
    bio: "Full-stack developer & AI engineer. Builds scalable web apps, intelligent assistants, and accessible tech. Patent applicant. Hackathon finalist — India-Israel 2025.",
    avatar: "JJ",
    gradient: "from-[#1E3A73] to-[#8B00FF]",
    glow: "from-[#1E3A73] via-violet-500 to-[#8B00FF]",
    socials: [
      { href: "https://github.com/japesh5579", label: "GitHub",   icon: <SiGithub size={18} />,   bg: "bg-zinc-800", text: "text-white" },
      { href: "#",                              label: "LinkedIn", icon: <SiLinkedin size={18} />, bg: "bg-blue-700", text: "text-white" },
    ],
  },
  {
    name: "Chetna Sharma",
    role: "Co-Founder, GlassCode",
    bio: "AI/ML researcher & backend engineer. Published at ICDAM2025 & ICEAT2024. Patent holder (UCRD2025). Specialises in LLM pipelines, multi-agent frameworks, and computer vision.",
    avatar: "CS",
    gradient: "from-[#8B00FF] to-[#1E3A73]",
    glow: "from-[#8B00FF] via-violet-500 to-[#1E3A73]",
    socials: [
      { href: "#", label: "GitHub",   icon: <SiGithub size={18} />,   bg: "bg-zinc-800", text: "text-white" },
      { href: "#", label: "LinkedIn", icon: <SiLinkedin size={18} />, bg: "bg-blue-700", text: "text-white" },
    ],
  },
]

function FounderCard({ founder }: { founder: typeof FOUNDERS[0] }) {
  const [message, setMessage] = useState("")
  const [showToast, setShowToast] = useState(false)
  const [error, setError] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const validate = (msg: string) => {
    if (!msg.trim()) return "Message cannot be empty."
    if (msg.trim().length < 3) return "Message must be at least 3 characters."
    if (msg.length > 200) return "Message cannot exceed 200 characters."
    return ""
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate(message)
    if (err) { setError(err); return }
    setShowToast(true)
    setMessage("")
    setError("")
    if (inputRef.current) inputRef.current.blur()
    setTimeout(() => setShowToast(false), 2000)
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="relative">
        <span className={`absolute inset-0 rounded-full bg-gradient-to-tr ${founder.glow} opacity-60 blur-lg animate-glow`} />
        <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${founder.gradient} flex items-center justify-center border-4 border-zinc-800 shadow-xl z-10`}>
          <span className="text-white font-black text-2xl tracking-tight">{founder.avatar}</span>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-white">{founder.name}</h3>
        <p className={`text-xs font-bold mt-1 bg-gradient-to-r ${founder.gradient} bg-clip-text text-transparent tracking-wide`}>
          {founder.role}
        </p>
      </div>

      <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/80 px-5 py-4 text-center shadow-lg">
        <p className="text-sm text-zinc-300 leading-relaxed">{founder.bio}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 w-full">
        {founder.socials.map(link => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
            className={twMerge("flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-2.5 text-sm font-semibold shadow-lg transition-all duration-200 hover:scale-105 hover:border-violet-500", link.bg, link.text)}>
            {link.icon}
            <span>{link.label}</span>
          </a>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex w-full gap-2 items-center relative">
        {showToast && (
          <div className="absolute -top-10 left-0 right-0 flex justify-center pointer-events-none">
            <div className="bg-green-600 text-white px-5 py-2 rounded-xl shadow-lg font-semibold text-sm animate-fade-in">Message sent!</div>
          </div>
        )}
        <input ref={inputRef} type="text" suppressHydrationWarning value={message}
          onChange={e => { setMessage(e.target.value); if (error) setError("") }}
          placeholder={`Say hi to ${founder.name.split(" ")[0]}…`} maxLength={201}
          className={twMerge("flex-1 rounded-full border px-5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none shadow bg-zinc-900",
            error ? "border-red-500" : "border-zinc-700 focus:border-violet-500")} />
        <button type="submit" suppressHydrationWarning disabled={!message.trim()}
          className={twMerge(`inline-flex items-center rounded-full bg-gradient-to-r ${founder.gradient} px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all`,
            message.trim() ? "hover:scale-105 cursor-pointer opacity-100" : "opacity-50 cursor-not-allowed")}>
          Send
        </button>
      </form>
      {error && <p className="text-red-400 text-xs font-medium -mt-3">{error}</p>}
    </div>
  )
}

export const PersonalLanding: React.FC = () => (
  <div className="w-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 px-6 py-20 text-zinc-50 relative overflow-hidden">
    <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-gradient-to-tr from-[#8B00FF] via-violet-500 to-[#1E3A73] opacity-10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
    <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] bg-gradient-to-tr from-[#1E3A73] via-violet-500 to-[#8B00FF] opacity-10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
    <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-6">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#8B00FF]/10 border border-[#8B00FF]/30 text-[#8B00FF] text-[10px] font-bold tracking-[0.18em] uppercase">
        <span className="w-1 h-1 rounded-full bg-[#8B00FF] animate-pulse" />
        Meet the Founders
      </div>
      <h2 className="text-4xl md:text-5xl font-black text-white text-center leading-tight tracking-tight">
        The People Behind GlassCode
      </h2>
      <p className="text-zinc-400 text-sm text-center max-w-md">
        Two builders. One mission — ship fast, build smart, and make technology that matters.
      </p>
      <div className="w-16 h-px bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] rounded-full mt-2" />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-14 mt-4">
        {FOUNDERS.map(f => (
          <FounderCard key={f.name} founder={f} />
        ))}
      </div>
    </div>
  </div>
)