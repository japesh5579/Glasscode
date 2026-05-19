"use client";

import { TiltCard } from "@/components/ui/tilt-card";
import { Marquee } from "@/demos/ui/marquee";
import { Sparkles, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Founder, TechBazaar — Delhi",
    quote: "GlassCode built our entire e-commerce platform from scratch. Within 45 days we were live and processing orders. Sales crossed ₹10L in the first month itself.",
    stars: 5,
    accent: "from-emerald-500/10 to-cyan-500/5",
    dot: "bg-emerald-400",
    initials: "RS",
  },
  {
    name: "Ananya Verma",
    role: "Co-founder, EduNest — Bangalore",
    quote: "Our ed-tech portal handles 2000+ daily students without any lag. The UI is clean, fast and the AI-powered doubt solver works like magic. Brilliant team.",
    stars: 5,
    accent: "from-violet-500/10 to-blue-500/5",
    dot: "bg-violet-400",
    initials: "AV",
  },
  {
    name: "Suresh Nair",
    role: "Director, Nair Exports — Kochi",
    quote: "They redesigned our outdated website and integrated a custom order tracking system. Our international clients now trust us much more. Worth every rupee.",
    stars: 5,
    accent: "from-blue-500/10 to-cyan-500/5",
    dot: "bg-blue-400",
    initials: "SN",
  },
  {
    name: "Pooja Mehta",
    role: "YouTube Creator — Mumbai",
    quote: "Grew from 2k to 68k subscribers in 7 months. The thumbnail strategy and SEO system Japesh built is just insane. My views doubled every month.",
    stars: 5,
    accent: "from-pink-500/10 to-violet-500/5",
    dot: "bg-pink-400",
    initials: "PM",
  },
  {
    name: "Arjun Malhotra",
    role: "CTO, FinPulse — Hyderabad",
    quote: "The fintech dashboard GlassCode delivered handles real-time data for 5000+ users. Clean architecture, zero downtime since launch. Highly professional team.",
    stars: 5,
    accent: "from-cyan-500/10 to-blue-500/5",
    dot: "bg-cyan-400",
    initials: "AM",
  },
  {
    name: "Divya Krishnan",
    role: "Wedding Planner — Chennai",
    quote: "300+ wedding invitation designs and not a single revision needed. The print quality, the elegance — my clients keep asking who designed them. Absolutely stunning.",
    stars: 5,
    accent: "from-rose-500/10 to-pink-500/5",
    dot: "bg-rose-400",
    initials: "DK",
  },
  {
    name: "James Thornton",
    role: "CEO, NexaRetail — London",
    quote: "Migrated our Magento store to Shopify with zero data loss and zero downtime. Conversion rate jumped 38% in 30 days. Best investment we made this year.",
    stars: 5,
    accent: "from-emerald-500/10 to-cyan-500/5",
    dot: "bg-emerald-400",
    initials: "JT",
  },
  {
    name: "Vikram Singh",
    role: "Founder, LogiTrack — Pune",
    quote: "Our logistics SaaS went from idea to 200 paying clients in 4 months. GlassCode handled everything — design, dev, deployment. Exceptional execution.",
    stars: 5,
    accent: "from-violet-500/10 to-violet-500/5",
    dot: "bg-violet-400",
    initials: "VS",
  },
  {
    name: "Sofia Andersson",
    role: "Marketing Head, BrandKit — Stockholm",
    quote: "3x organic traffic in 3 months. Their technical SEO audit found 40+ issues we didn't even know existed. PageSpeed went from 61 to 97. Incredible results.",
    stars: 5,
    accent: "from-blue-500/10 to-violet-500/5",
    dot: "bg-blue-400",
    initials: "SA",
  },
  {
    name: "Neha Agarwal",
    role: "Operations Head, MediCare+ — Jaipur",
    quote: "The hospital management system GlassCode built reduced our admin workload by 60%. Patient records, billing, appointments — all in one place. Life-changing.",
    stars: 5,
    accent: "from-cyan-500/10 to-emerald-500/5",
    dot: "bg-cyan-400",
    initials: "NA",
  },
  {
    name: "Omar Al-Rashid",
    role: "Founder, PropConnect — Dubai",
    quote: "Our real estate portal went live in 6 weeks. The AI property recommendation engine is a hit with buyers. GlassCode delivered beyond expectations.",
    stars: 5,
    accent: "from-violet-500/10 to-pink-500/5",
    dot: "bg-violet-400",
    initials: "OA",
  },
  {
    name: "Karan Joshi",
    role: "Influencer & Content Creator — Chandigarh",
    quote: "The AI video editing pipeline they set up saves me 15 hours a week. Reels, thumbnails, captions — all automated. My content output tripled overnight.",
    stars: 5,
    accent: "from-pink-500/10 to-rose-500/5",
    dot: "bg-pink-400",
    initials: "KJ",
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

export default function TestimonialsMarquee() {
  return (
    <section className="relative w-full overflow-hidden bg-background py-20 border-b border-gray-100 dark:border-gray-800">

      <svg
        className="absolute right-0 bottom-0 text-[#1E3A73]/5 pointer-events-none"
        fill="none" height="154" viewBox="0 0 460 154" width="460"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#test-clip)">
          <path
            d="M-87.463 458.432C-102.118 348.092 -77.3418 238.841 -15.0744 188.274C57.4129 129.408 180.708 150.071 351.748 341.128C278.246 -374.233 633.954 380.602 548.123 42.7707"
            stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="40"
          />
        </g>
        <defs>
          <clipPath id="test-clip">
            <rect fill="white" height="154" width="460" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <div className="mx-auto mb-14 flex max-w-3xl flex-col items-center px-6 text-center">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B00FF] to-[#1E3A73] shadow-lg shadow-[#1E3A73]/20">
            <Sparkles size={18} className="text-white" />
          </div>
          <SectionBadge>Testimonials</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 tracking-tight leading-tight mb-4">
            What Clients Say
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md leading-relaxed">
            Real feedback from real clients — across web apps, AI products, e-commerce, and creative work.
          </p>
        </div>

        {/* Marquee */}
        <div className="relative w-full">
          <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent" />

          <Marquee className="[--gap:1.25rem]" pauseOnHover speed={45}>
            {testimonials.map((t) => (
              <TiltCard
                key={t.name}
                tiltLimit={8} scale={1.03} effect="gravitate"
                className={`w-80 shrink-0 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br ${t.accent} bg-white dark:bg-gray-800/60 p-6 flex flex-col gap-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors duration-300`}
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={11} className="text-violet-400 fill-violet-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-1 border-t border-gray-100 dark:border-gray-700">
                  <div className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center shrink-0"
                    style={{ background: "rgba(0,0,0,0.05)" }}>
                    <span className="text-[9px] font-black text-gray-600 dark:text-gray-400">{t.initials}</span>
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-gray-900 dark:text-gray-100 leading-none">{t.name}</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">{t.role}</p>
                  </div>
                  <span className={`ml-auto w-1.5 h-1.5 rounded-full ${t.dot} shrink-0`} />
                </div>
              </TiltCard>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}