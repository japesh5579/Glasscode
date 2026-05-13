"use client";

import { ContactCard } from "@/components/contact-card";
import GlobeHero from "@/components/globe-hero";
import PortfolioGallery from "@/components/portfolio-gallery";
import TestimonialsMarquee from "@/components/team";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PersonalLanding } from "@/components/ui/personal-landing";
import PricingSection from "@/components/ui/pricing-section";
import { Textarea } from "@/components/ui/textarea";
import { TiltCard } from "@/components/ui/tilt-card";
import { AnimatePresence, motion, useInView } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart2,
  BrainCircuit, CheckCircle2,
  Clapperboard,
  Cloud,
  Code2,
  Database,
  Film,
  Globe,
  Mail,
  MapPin,
  Menu,
  MonitorSmartphone,
  Moon,
  Palette,
  Phone,
  Server,
  ShoppingBag,
  Star,
  Sun,
  Tv,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

function useDarkMode() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") { setDark(true); document.documentElement.classList.add("dark"); }
  }, []);
  const toggle = () => {
    setDark(d => {
      const next = !d;
      if (next) { document.documentElement.classList.add("dark"); localStorage.setItem("theme","dark"); }
      else { document.documentElement.classList.remove("dark"); localStorage.setItem("theme","light"); }
      return next;
    });
  };
  return { dark, toggle };
}

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function fmtDate(iso: string) {
  const [y,m,d] = iso.split("-").map(Number);
  return `${MONTHS[m-1]} ${d}, ${y}`;
}

function Reveal({ children, delay=0, className="", from="bottom" }: {
  children: React.ReactNode; delay?: number; className?: string; from?: "bottom"|"left"|"right";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const init = from==="left" ? {opacity:0,x:-30} : from==="right" ? {opacity:0,x:30} : {opacity:0,y:30};
  return (
    <motion.div ref={ref} initial={init}
      animate={inView ? {opacity:1,x:0,y:0} : {}}
      transition={{duration:0.7,delay,ease:[0.22,1,0.36,1]}}
      className={className}>
      {children}
    </motion.div>
  );
}

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#8B00FF]/10 border border-[#8B00FF]/30 text-[#8B00FF] text-[10px] font-bold tracking-[0.18em] uppercase mb-5">
      <span className="w-1 h-1 rounded-full bg-[#8B00FF] animate-pulse" />{children}
    </div>
  );
}

function ServiceCard({ icon: Icon, title, description, tags, num }: {
  icon: LucideIcon; title: string; description: string; tags: string[]; num: string;
}) {
  return (
    <TiltCard tiltLimit={8} scale={1.03} effect="gravitate"
      className="group relative bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-2xl p-6 hover:bg-blue-50 dark:hover:bg-zinc-800 transition-colors duration-300 flex flex-col h-full">
      <span className="absolute top-5 right-5 text-[10px] font-mono text-gray-300 dark:text-zinc-600 select-none">{num}</span>
      <div className="w-10 h-10 rounded-xl bg-[#1E3A73]/10 dark:bg-[#8B00FF]/10 border border-[#1E3A73]/20 dark:border-[#8B00FF]/20 flex items-center justify-center mb-4 shrink-0">
        <Icon size={18} className="text-[#1E3A73] dark:text-[#8B00FF]" />
      </div>
      <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2 leading-snug">{title}</h3>
      <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed mb-4 flex-1">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map(t => (
          <span key={t} className="px-2 py-0.5 text-[10px] rounded-md bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400 border border-gray-200 dark:border-zinc-700 font-medium">{t}</span>
        ))}
      </div>
    </TiltCard>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", message:"" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSending(true); setSendError(false);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method:"POST", headers:{"Content-Type":"application/json",Accept:"application/json"},
        body: JSON.stringify({ access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY, subject:"New Enquiry � GlassCode", from_name:"GlassCode Portfolio", name:form.name, email:form.email, phone:form.phone, message:form.message }),
      });
      const data = await res.json();
      if (data.success) setSent(true); else setSendError(true);
    } catch { setSendError(true); } finally { setSending(false); }
  };
  const f = "bg-gray-50 dark:bg-zinc-800 border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-[#1E3A73]/30 rounded-xl h-11";
  const l = "text-[10px] font-bold tracking-[0.15em] uppercase text-gray-500 dark:text-zinc-400";
  if (sent) return (
    <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}}
      className="flex flex-col items-center justify-center gap-4 py-12 text-center w-full">
      <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
        <CheckCircle2 size={22} className="text-emerald-400" />
      </div>
      <p className="font-bold text-gray-900 dark:text-white">Message sent!</p>
    </motion.div>
  );
  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      {sendError && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">Something went wrong. Please try again.</p>}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cf-name" className={l}>Name</Label>
          <Input id="cf-name" required placeholder="Your Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className={f} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cf-email" className={l}>Email</Label>
          <Input id="cf-email" required type="email" placeholder="your@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={f} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cf-phone" className={l}>Phone</Label>
        <Input id="cf-phone" type="tel" placeholder="+91 000 000 0000" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className={f} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cf-msg" className={l}>Message</Label>
        <Textarea id="cf-msg" required placeholder="Tell us about your project..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})} rows={4}
          className="bg-gray-50 dark:bg-zinc-800 border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-[#1E3A73]/30 rounded-xl resize-none" />
      </div>
      <Button type="submit" disabled={sending}
        className="w-full h-11 bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] hover:from-[#8B00FF]/90 hover:to-[#1E3A73]/90 text-white border-0 font-bold rounded-xl shadow-lg transition-all">
        {sending ? <><motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:0.8,ease:"linear"}} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full mr-2" />Sending...</> : "Send Message ?"}
      </Button>
    </form>
  );
}

const SERVICES = [
  { icon:Code2,        title:"Full-Stack Dev",      description:"End-to-end MERN apps, SPAs, server-rendered Next.js. Production-ready & scalable.",  tags:["React","Next.js","Node","TS"],       num:"01" },
  { icon:BrainCircuit, title:"AI Integration",      description:"Embed LLMs, generative AI and automation seamlessly into your product.",              tags:["OpenAI","LangChain","Runway"],       num:"02" },
  { icon:ShoppingBag,  title:"E-Commerce & CMS",    description:"Custom Shopify stores, WordPress sites, WooCommerce & Liquid templating.",            tags:["Shopify","WordPress","WooCommerce"], num:"03" },
  { icon:BarChart2,    title:"SEO Optimization",    description:"On-page, technical SEO, structured data, metadata, Core Web Vitals.",                 tags:["Tech SEO","Schema","Speed"],         num:"04" },
  { icon:Tv,           title:"YouTube Growth",      description:"Channel strategy, video SEO, thumbnails, analytics and content calendar.",            tags:["Video SEO","Thumbnails","Analytics"],num:"05" },
  { icon:Palette,      title:"Event Card Design",   description:"Elegant print-ready wedding invitations, memorial programs and stationery.",          tags:["Wedding","Memorial","Print-ready"],  num:"06" },
  { icon:Clapperboard, title:"AI Video Generation", description:"AI-powered video creation with Runway, Sora, Kling, and Pika.",                       tags:["Runway","Sora","Kling","Pika"],      num:"07" },
  { icon:Film,         title:"Video Editing",       description:"Professional editing, color grading, captions for short & long-form content.",        tags:["Color Grading","Reels","Captions"],  num:"08" },
];

const BLOG_POSTS = [
  {
    slug: "ai-agents-are-eating-software",
    title: "AI Agents Are Eating Software � And That's a Good Thing",
    date: "2026-04-18",
    description: "Why every product you build in 2026 needs an agent layer, and how we architect them at GlassCode without losing control.",
    tags: ["AI Agents", "LangChain", "Architecture"],
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=700&q=80",
    accent: "from-violet-500/20 to-blue-500/10",
    label: "AI / Engineering",
    labelColor: "text-violet-600 bg-violet-50 border-violet-200",
  },
  {
    slug: "rag-vs-finetuning-2026",
    title: "RAG vs Fine-Tuning in 2026: Stop Guessing, Here's the Truth",
    date: "2026-03-30",
    description: "After building 12+ LLM products, we break down exactly when to use RAG, when to fine-tune, and when to do both.",
    tags: ["RAG", "LLM", "Fine-Tuning"],
    readTime: "8 min read",
    cover: "https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=700&q=80",
    accent: "from-blue-500/20 to-cyan-500/10",
    label: "Research",
    labelColor: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    slug: "nextjs-15-what-changed",
    title: "Next.js 15 Changed How We Build � Here's Our New Stack",
    date: "2026-03-12",
    description: "Server Actions, Partial Prerendering, and the end of useEffect soup. Our updated GlassCode production setup for 2026.",
    tags: ["Next.js", "React", "TypeScript"],
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=700&q=80",
    accent: "from-emerald-500/20 to-teal-500/10",
    label: "Frontend",
    labelColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
];

const STACK: { icon:LucideIcon; title:string; lightColor:string; darkColor:string; tech:string[] }[] = [
  { icon:MonitorSmartphone, title:"Frontend",       lightColor:"text-blue-700",    darkColor:"text-blue-400",    tech:["React.js","Next.js","Vue.js","Nuxt.js","TypeScript","Tailwind CSS","Bootstrap"] },
  { icon:Server,            title:"Backend",        lightColor:"text-violet-600",  darkColor:"text-violet-400",  tech:["Node.js","Express.js","Django","Flask","FastAPI","REST API"] },
  { icon:Database,          title:"Databases",      lightColor:"text-cyan-600",    darkColor:"text-cyan-400",    tech:["MongoDB","PostgreSQL","MySQL","SQLite"] },
  { icon:Cloud,             title:"Tools & DevOps", lightColor:"text-emerald-600", darkColor:"text-emerald-400", tech:["Docker","Redis","Git","Postman","Selenium","Vercel"] },
  { icon:ShoppingBag,       title:"E-Commerce",     lightColor:"text-pink-600",    darkColor:"text-pink-400",    tech:["Shopify","Liquid","WordPress","WooCommerce","PHP"] },
  { icon:Star,              title:"Ecosystem",      lightColor:"text-amber-600",   darkColor:"text-amber-400",   tech:["MERN Stack","MEAN Stack","Python","CI/CD","GraphQL"] },
];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggle } = useDarkMode();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const NAV = ["About","Stack","Services","Portfolio","Blog","Pricing","Contact"];

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ background: dark ? "#09090b" : "#ffffff", color: dark ? "#ffffff" : "#111827" }}>

      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-2xl py-3" : "py-5"}`} style={{ background: scrolled ? (dark ? "rgba(9,9,11,0.9)" : "rgba(255,255,255,0.9)") : "transparent", borderBottom: scrolled ? (dark ? "1px solid #27272a" : "1px solid #e5e7eb") : "none" }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center">
          <a href="#" className="flex items-center gap-2.5 mr-auto lg:ml-10 select-none">
            <img src="/logo.png" alt="GlassCode Logo" className="w-10 h-10 object-contain shrink-0" />
            <span
              className="font-semibold tracking-tight text-[28px] leading-none -ml-1"
              style={{ color: dark ? '#ffffff' : '#000000' }}
            >GlassCode</span>
          </a>
          <motion.nav initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="hidden md:flex items-center gap-7">
            {NAV.map(n => (
              <a key={n} href={n==="Blog" ? "/blog" : `#${n.toLowerCase()}`}
                className="text-[11px] tracking-[0.15em] uppercase text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 font-semibold">{n}</a>
            ))}
          </motion.nav>
          <button onClick={toggle}
            className="ml-6 w-9 h-9 rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 flex items-center justify-center hover:border-[#8B00FF]/50 transition-all"
            aria-label="Toggle dark mode">
            <AnimatePresence mode="wait">
              <motion.div key={dark ? "sun" : "moon"} initial={{rotate:-30,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:30,opacity:0}} transition={{duration:0.2}}>
                {dark ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-[#1E3A73]" />}
              </motion.div>
            </AnimatePresence>
          </button>
          <button className="md:hidden text-gray-500 dark:text-zinc-400 ml-3" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}} transition={{duration:0.2}}
              className="md:hidden bg-white dark:bg-zinc-950 border-t border-gray-200 dark:border-zinc-800 px-6 py-5 flex flex-col gap-4">
              {NAV.map(n => (
                <a key={n} href={n==="Blog" ? "/blog" : `#${n.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors">{n}</a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <GlobeHero />

      <div>
        <div className="border-y border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900">
          <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{num:"5+",label:"Years Experience"},{num:"50+",label:"Projects Delivered"},{num:"30+",label:"Happy Clients"},{num:"15+",label:"Technologies"}].map((s,i) => (
              <Reveal key={s.label} delay={i*0.08} className="text-center">
                <p className="text-4xl font-black bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] bg-clip-text text-transparent mb-1">{s.num}</p>
                <p className="text-[10px] text-gray-500 dark:text-zinc-400 uppercase tracking-[0.15em] font-semibold">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <section id="about" className="pt-20 pb-10 border-b border-gray-100 dark:border-zinc-800 scroll-mt-20">
          <div className="max-w-3xl mx-auto px-6">
            <Reveal>
              <SectionBadge>About GlassCode</SectionBadge>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-[1.1] mb-6">
                We build digital products<br />
                <span className="bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] bg-clip-text text-transparent">that actually perform.</span>
              </h2>
              <p className="text-gray-500 dark:text-zinc-400 leading-relaxed mb-4 text-[15px]">
                GlassCode is a full-service creative tech studio founded by{" "}
                <span className="text-gray-900 dark:text-white font-semibold">Japesh Jhatta</span> and{" "}
                <span className="text-gray-900 dark:text-white font-semibold">Chetna Sharma</span> � delivering high-performance web apps, AI-powered products, e-commerce solutions, SEO strategies, and creative digital content.
              </p>
              <p className="text-gray-600 dark:text-zinc-400 leading-relaxed mb-8 text-sm">
                Whether you need a high-performance web app, an AI-powered product, or a complete digital presence � we deliver end-to-end, on time and on brief.
              </p>
              <a href="#contact" className="inline-flex items-center gap-1.5 text-xs text-[#8B00FF] hover:text-[#8B00FF]/80 font-semibold transition-colors">
                Let&apos;s talk <ArrowRight size={12} />
              </a>
              <div className="grid grid-cols-3 gap-3 mt-10">
                {[{num:"5+",label:"Years of Experience",sub:"Full-stack & creative"},{num:"50+",label:"Projects Delivered",sub:"On time, on brief"},{num:"8",label:"Services Offered",sub:"Code to creative"}].map(item => (
                  <TiltCard key={item.label} tiltLimit={10} scale={1.04} effect="gravitate"
                    className="bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-2xl p-4 text-center transition-colors">
                    <p className="text-2xl font-black bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] bg-clip-text text-transparent mb-1">{item.num}</p>
                    <p className="text-[11px] font-bold text-gray-900 dark:text-white mb-0.5">{item.label}</p>
                    <p className="text-[10px] text-gray-500 dark:text-zinc-500">{item.sub}</p>
                  </TiltCard>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="stack" className="py-20 border-b border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal className="text-center mb-10">
              <SectionBadge>Tech Stack</SectionBadge>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-1 mb-3">Full-Spectrum Expertise</h2>
              <p className="text-gray-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">From pixel to production � every layer of the stack covered.</p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STACK.map((s,i) => (
                <Reveal key={s.title} delay={i*0.07}>
                  <TiltCard tiltLimit={8} scale={1.03} effect="gravitate"
                    className="bg-white dark:bg-zinc-800/60 border border-gray-200 dark:border-zinc-700 rounded-2xl p-6 transition-colors duration-300 h-full">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-zinc-700 border border-gray-200 dark:border-zinc-600 flex items-center justify-center">
                        <s.icon size={16} className={dark ? s.darkColor : s.lightColor} />
                      </div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-sm tracking-wide">{s.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {s.tech.map(t => (
                        <span key={t} className="px-2.5 py-1 text-[11px] rounded-lg bg-gray-100 dark:bg-zinc-700 border border-gray-200 dark:border-zinc-600 text-gray-600 dark:text-zinc-300 font-medium">{t}</span>
                      ))}
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="py-20 border-b border-gray-100 dark:border-zinc-800 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal className="mb-10 text-center">
              <SectionBadge>Services</SectionBadge>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-1 mb-3">What We Deliver</h2>
              <p className="text-gray-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">Full-service digital solutions � from code to creative, strategy to execution.</p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SERVICES.map((s,i) => <Reveal key={s.title} delay={i*0.04}><ServiceCard {...s} /></Reveal>)}
            </div>
          </div>
        </section>

        <PortfolioGallery />

        <section id="blog" className="py-24 border-b border-gray-100 dark:border-zinc-800 scroll-mt-20 bg-white dark:bg-zinc-950 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">

            {/* Header */}
            <Reveal className="mb-14">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <SectionBadge>From the Studio</SectionBadge>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-1 leading-tight">
                    We Write What<br />
                    <span className="bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] bg-clip-text text-transparent">
                      We Actually Build
                    </span>
                  </h2>
                </div>
                <a href="/blog"
                  className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold hover:opacity-80 transition-all shrink-0">
                  All Articles <ArrowRight size={12} />
                </a>
              </div>
            </Reveal>

            {/* Featured first post - big */}
            <Reveal className="mb-6">
              <a href={`/blog/${BLOG_POSTS[0].slug}`} className="group block">
                <div className={`relative rounded-3xl overflow-hidden border border-gray-100 dark:border-zinc-800 bg-gradient-to-br ${BLOG_POSTS[0].accent} h-72 md:h-96`}>
                  <img src={BLOG_POSTS[0].cover} alt={BLOG_POSTS[0].title}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border mb-3 ${BLOG_POSTS[0].labelColor}`}>
                      {BLOG_POSTS[0].label}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-2 group-hover:text-violet-200 transition-colors">
                      {BLOG_POSTS[0].title}
                    </h3>
                    <div className="flex items-center gap-3 text-[11px] text-white/60 font-semibold">
                      <span>{fmtDate(BLOG_POSTS[0].date)}</span>
                      <span>�</span>
                      <span>{BLOG_POSTS[0].readTime}</span>
                      <span className="ml-auto inline-flex items-center gap-1 text-white/80 group-hover:text-white transition-colors font-bold">
                        Read article <ArrowRight size={10} />
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </Reveal>

            {/* Two smaller posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {BLOG_POSTS.slice(1).map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.1}>
                  <a href={`/blog/${post.slug}`} className="group block h-full">
                    <div className={`relative rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 bg-gradient-to-br ${post.accent} h-56`}>
                      <img src={post.cover} alt={post.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border mb-2 ${post.labelColor}`}>
                          {post.label}
                        </span>
                        <h3 className="text-lg font-black text-white leading-snug mb-2 group-hover:text-violet-200 transition-colors">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-2 text-[10px] text-white/60 font-semibold">
                          <span>{fmtDate(post.date)}</span>
                          <span>�</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <TestimonialsMarquee />
        <PricingSection />

        <section id="contact" className="py-20 border-t border-gray-100 dark:border-zinc-800 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal className="mb-10 text-center">
              <SectionBadge>Contact</SectionBadge>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-1 mb-3">Let&apos;s Build Together</h2>
              <p className="text-gray-500 dark:text-zinc-400 max-w-md mx-auto text-sm">For inquiries, collaborations, or partnerships.</p>
            </Reveal>
            <Reveal>
              <ContactCard
                title="Get in Touch"
                description="Open for full-stack projects, AI integration, e-commerce, and creative digital work. We respond within 24 hours."
                contactInfo={[
                  { icon:Mail,   label:"Email",    value:"glasscode.studio@gmail.com" },
                  { icon:Globe,  label:"Studio",   value:"GlassCode"                  },
                  { icon:MapPin, label:"Location", value:"India � Worldwide Remote"   },
                  { icon:Phone,  label:"Response", value:"Within 24 hours"            },
                ]}
                className="rounded-2xl overflow-hidden"
                formSectionClassName="p-8"
              >
                <div className="w-full">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Send a Message</h3>
                  <p className="text-sm text-gray-500 dark:text-zinc-400 mb-6">Tell us about your project and we&apos;ll get back to you.</p>
                  <ContactForm />
                </div>
              </ContactCard>
            </Reveal>
          </div>
        </section>

        <PersonalLanding />

        <footer className="bg-gray-900 dark:bg-zinc-950 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/[0.05]">
              <div className="md:col-span-1">
                <div className="flex items-center gap-2.5 mb-5">
                  <img src="/logo.png" alt="GlassCode Logo" className="w-8 h-8 object-contain" />
                  <div>
                    <p className="text-[11px] font-black tracking-widest text-white leading-none">GLASS</p>
                    <p className="text-[8px] tracking-[0.25em] text-gray-400 leading-none uppercase mt-0.5">Code</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">Full-stack � AI � Creative digital services, worldwide.</p>
                <p className="text-xs text-gray-500 mt-3">Founded by Japesh Jhatta & Chetna Sharma</p>
              </div>
              <div>
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.25em] mb-5">Navigation</p>
                <div className="space-y-3">
                  {[{label:"About",href:"#about"},{label:"Tech Stack",href:"#stack"},{label:"Services",href:"#services"},{label:"Portfolio",href:"#portfolio"},{label:"Pricing",href:"#pricing"},{label:"Contact",href:"#contact"}].map(t => (
                    <a key={t.label} href={t.href} className="block text-sm text-gray-400 hover:text-gray-300 transition-colors">{t.label}</a>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.25em] mb-5">Services</p>
                <div className="space-y-3">
                  {["Full-Stack Development","AI Integration","E-Commerce & CMS","SEO Optimization","Video Production","Event Card Design"].map(t => <p key={t} className="text-sm text-gray-400">{t}</p>)}
                </div>
              </div>
              <div>
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.25em] mb-5">Tech Stack</p>
                <div className="space-y-3">
                  {["React � Next.js � Vue � Nuxt","Node � Express � Django","MongoDB � PostgreSQL","AWS � Shopify � WordPress","OpenAI � LangChain � Runway"].map(t => <p key={t} className="text-sm text-gray-400">{t}</p>)}
                </div>
              </div>
            </div>
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-500">� 2026 GlassCode � All rights reserved � Japesh Jhatta & Chetna Sharma</p>
              <p className="text-[9px] text-gray-600 uppercase tracking-[0.25em] font-bold">Full-Stack � AI � Creative</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
