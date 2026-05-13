"use client"

import { Globe } from "@/components/ui/cobe-globe"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { IconType } from "react-icons"
import {
  SiCplusplus, SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si"

const PLANETS: { name: string; color: string; Icon: IconType }[] = [
  { name: "C++",        color: "#60a5fa", Icon: SiCplusplus  },
  { name: "JS",         color: "#fbbf24", Icon: SiJavascript },
  { name: "React",      color: "#34d399", Icon: SiReact      },
  { name: "Node",       color: "#c084fc", Icon: SiNodedotjs  },
  { name: "Python",     color: "#f87171", Icon: SiPython     },
  { name: "TypeScript", color: "#818cf8", Icon: SiTypescript },
  { name: "Next.js",    color: "#e2e8f0", Icon: SiNextdotjs  },
  { name: "SQL",        color: "#fb923c", Icon: SiPostgresql },
]
const SPEEDS = [9, 13, 11, 16, 10, 14, 12, 15]

function DomeMesh({ size }: { size: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!
    if (!ctx) return
    const DPR = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * DPR
    canvas.height = size * DPR
    ctx.scale(DPR, DPR)
    const CX = size / 2, CY = size / 2
    const R = size * 0.32
    const FOCAL = 700, TILT = 0.35, N = 64, CONN = R * 0.44
    const goldenRatio = (1 + Math.sqrt(5)) / 2
    const base = Array.from({ length: N }, (_, i) => {
      const theta = Math.acos(1 - 2 * (i + 0.5) / N)
      const phi = 2 * Math.PI * i / goldenRatio
      return { bx: R * Math.sin(theta) * Math.cos(phi), by: R * Math.sin(theta) * Math.sin(phi), bz: R * Math.cos(theta) }
    })
    let animId: number, rot = 0
    function render() {
      ctx.clearRect(0, 0, size, size)
      rot += 0.002
      const pts = base.map(({ bx, by, bz }) => {
        const rx = bx * Math.cos(rot) + bz * Math.sin(rot)
        const ry = by
        const rz = -bx * Math.sin(rot) + bz * Math.cos(rot)
        const ty = ry * Math.cos(TILT) - rz * Math.sin(TILT)
        const tz = ry * Math.sin(TILT) + rz * Math.cos(TILT)
        const s = FOCAL / (FOCAL + tz)
        const depth = (tz + R) / (2 * R)
        return { sx: CX + rx * s, sy: CY + ty * s, tz, depth }
      })
      ctx.save()
      ctx.beginPath()
      ctx.arc(CX, CY, R - 0.5, 0, Math.PI * 2)
      ctx.clip()
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].sx - pts[j].sx, dy = pts[i].sy - pts[j].sy
          if (dx * dx + dy * dy < CONN * CONN) {
            const alpha = 0.04 + ((pts[i].depth + pts[j].depth) / 2) * 0.22
            ctx.strokeStyle = `rgba(100,140,220,${alpha.toFixed(2)})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(pts[i].sx, pts[i].sy)
            ctx.lineTo(pts[j].sx, pts[j].sy)
            ctx.stroke()
          }
        }
      }
      const order = [...pts.keys()].sort((a, b) => pts[a].depth - pts[b].depth)
      for (const i of order) {
        const p = pts[i]
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, 1.8, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(100,140,220,${(0.08 + p.depth * 0.5).toFixed(2)})`
        ctx.fill()
      }
      ctx.restore()
      ctx.beginPath()
      ctx.arc(CX, CY, R, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(100,140,220,0.45)"
      ctx.lineWidth = 1.5
      ctx.stroke()
      animId = requestAnimationFrame(render)
    }
    render()
    return () => cancelAnimationFrame(animId)
  }, [size])
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ width: size, height: size, zIndex: 1 }} />
}

function OrbitalRings({ size }: { size: number }) {
  const cx = size / 2, cy = size / 2, rx = size * 0.43, ry = size * 0.13
  function ellipsePath(deg: number) {
    const rad = (deg * Math.PI) / 180
    const sx = (cx + rx * Math.cos(rad)).toFixed(2), sy = (cy + rx * Math.sin(rad)).toFixed(2)
    const ex = (cx - rx * Math.cos(rad)).toFixed(2), ey = (cy - rx * Math.sin(rad)).toFixed(2)
    return `M ${sx} ${sy} A ${rx} ${ry} ${deg} 1 0 ${ex} ${ey} A ${rx} ${ry} ${deg} 1 0 ${sx} ${sy}`
  }
  const sphereStyle = (color: string) => ({ position: "absolute" as const, width: 40, height: 40, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center" })
  const START = [0, 0.13, 0.25, 0.38, 0.50, 0.63, 0.75, 0.88]
  const css = PLANETS.map((_, i) => {
    const deg = i * 30, delay = -(START[i] * SPEEDS[i]).toFixed(3), path = ellipsePath(deg)
    return `._ob${i}b,._ob${i}f{offset-path:path('${path}');offset-anchor:center;offset-rotate:0deg;}._ob${i}b{animation:_oa${i} ${SPEEDS[i]}s linear ${delay}s infinite,_obB${i} ${SPEEDS[i]}s linear ${delay}s infinite;}._ob${i}f{animation:_oa${i} ${SPEEDS[i]}s linear ${delay}s infinite,_obF${i} ${SPEEDS[i]}s linear ${delay}s infinite;}@keyframes _oa${i}{from{offset-distance:0%}to{offset-distance:100%}}@keyframes _obB${i}{0%,49.9%{opacity:0}50%,100%{opacity:1}}@keyframes _obF${i}{0%,49.9%{opacity:1}50%,100%{opacity:0}}`
  }).join("")
  return (
    <>
      <svg style={{ position: "absolute", inset: 0, width: size, height: size, zIndex: 5, pointerEvents: "none", overflow: "visible" }} viewBox={`0 0 ${size} ${size}`}>
        {PLANETS.map((p, i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={`${p.color}40`} strokeWidth="0.8" transform={`rotate(${i * 30} ${cx} ${cy})`} />)}
      </svg>
      <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
        {PLANETS.map((p, i) => <div key={`b${i}`} className={`_ob${i}b`} style={sphereStyle(p.color)}><p.Icon size={18} color="rgba(255,255,255,0.95)" /></div>)}
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 25 }}>
        {PLANETS.map((p, i) => <div key={`f${i}`} className={`_ob${i}f`} style={sphereStyle(p.color)}><p.Icon size={18} color="rgba(255,255,255,0.95)" /></div>)}
      </div>
      <style>{css}</style>
    </>
  )
}

function GlobeScene() {
  const SIZE = 520
  return (
    <div className="relative select-none" style={{ width: SIZE, height: SIZE }}>
      <DomeMesh size={SIZE} />
      <OrbitalRings size={SIZE} />
      <div className="absolute" style={{ width: 300, height: 300, left: SIZE / 2 - 150, top: SIZE / 2 - 150, zIndex: 20 }}>
        <Globe markerColor={[0.2, 0.5, 1]} baseColor={[0.88, 0.92, 1]} arcColor={[0.3, 0.6, 1]} glowColor={[0.6, 0.75, 1]} dark={0} mapBrightness={9} speed={0.004} className="w-full h-full" />
      </div>
    </div>
  )
}

// ── Funny cartoon ─────────────────────────────────────────────────────────────
function FunnyCartoon({ step }: { step: number }) {
  const s = Math.abs(Math.floor(isFinite(step) ? step : 0)) % 8
  const B = [0,-3,-5,-3,0,-3,-5,-3]
  const LL = [15,-15,25,-10,15,-15,25,-10]
  const LR = [-15,15,-10,25,-15,15,-10,25]
  const AL = [-25,15,-30,10,-25,15,-30,10]
  const AR = [15,-25,10,-30,15,-25,10,-30]
  const b = B[s] ?? 0
  const ll = LL[s] ?? 0, lr = LR[s] ?? 0
  const al = AL[s] ?? 0, ar = AR[s] ?? 0
  const blink = s === 4, mo = s % 2 === 0
  const r = (d: number) => (d * Math.PI) / 180
  const lLx = 18 + Math.sin(r(ll)) * 11, lLy = 44 + b + Math.cos(r(ll)) * 11
  const lRx = 18 - Math.sin(r(lr)) * 11, lRy = 44 + b + Math.cos(r(lr)) * 11
  const aLx = 18 + Math.sin(r(al)) * 9,  aLy = 28 + b + Math.cos(r(al)) * 9
  const aRx = 18 - Math.sin(r(ar)) * 9,  aRy = 28 + b + Math.cos(r(ar)) * 9
  const eb1 = `M10 ${8+b} Q13 ${6+b} 16 ${8+b}`
  const eb2 = `M20 ${8+b} Q23 ${6+b} 26 ${8+b}`
  const mo1 = `M13 ${19+b} Q18 ${24+b} 23 ${19+b}`
  const mo2 = `M13 ${19+b} Q18 ${22+b} 23 ${19+b}`
  return (
    <svg width="36" height="58" viewBox="0 0 36 58" fill="none">
      <ellipse cx="18" cy="57" rx="9" ry="3" fill="#8B00FF" opacity="0.15" />
      <line x1="18" y1={44+b} x2={lLx} y2={lLy} stroke="#1E3A73" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1={44+b} x2={lRx} y2={lRy} stroke="#1E3A73" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={lLx} cy={lLy+1} rx="4" ry="2.5" fill="#1E3A73" />
      <ellipse cx={lRx} cy={lRy+1} rx="4" ry="2.5" fill="#1E3A73" />
      <rect x="10" y={26+b} width="16" height="18" rx="6" fill="#8B00FF" />
      <circle cx="18" cy={35+b} r="2" fill="#7000DD" />
      <line x1="18" y1={29+b} x2={aLx} y2={aLy} stroke="#8B00FF" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="18" y1={29+b} x2={aRx} y2={aRy} stroke="#8B00FF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx={aLx} cy={aLy} r="3" fill="#FFD97D" />
      <circle cx={aRx} cy={aRy} r="3" fill="#FFD97D" />
      <rect x="15" y={21+b} width="6" height="6" rx="3" fill="#FFD97D" />
      <ellipse cx="18" cy={13+b} rx="13" ry="12" fill="#FFD97D" />
      <ellipse cx="9"  cy={16+b} rx="3.5" ry="2.5" fill="#FFB3B3" opacity="0.7" />
      <ellipse cx="27" cy={16+b} rx="3.5" ry="2.5" fill="#FFB3B3" opacity="0.7" />
      <ellipse cx="18" cy={2+b}  rx="9" ry="4" fill="#1E3A73" />
      <ellipse cx="10" cy={4+b}  rx="4" ry="5" fill="#1E3A73" />
      <ellipse cx="26" cy={4+b}  rx="4" ry="5" fill="#1E3A73" />
      <ellipse cx="18" cy={0+b}  rx="3" ry="5" fill="#1E3A73" />
      {blink ? (
        <>
          <line x1="12" y1={13+b} x2="16" y2={13+b} stroke="#1E3A73" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1={13+b} x2="24" y2={13+b} stroke="#1E3A73" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="13" cy={13+b} rx="4" ry="4.5" fill="white" />
          <ellipse cx="23" cy={13+b} rx="4" ry="4.5" fill="white" />
          <circle cx="14" cy={14+b} r="2.5" fill="#1E3A73" />
          <circle cx="24" cy={14+b} r="2.5" fill="#1E3A73" />
          <circle cx="15" cy={12+b} r="1" fill="white" />
          <circle cx="25" cy={12+b} r="1" fill="white" />
        </>
      )}
      <path d={eb1} stroke="#1E3A73" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d={eb2} stroke="#1E3A73" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {mo
        ? <path d={mo1} stroke="#1E3A73" strokeWidth="1.8" strokeLinecap="round" fill="#FF8FAB" />
        : <path d={mo2} stroke="#1E3A73" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      }
      <ellipse cx="18" cy={17+b} rx="1.5" ry="1" fill="#F0B060" />
    </svg>
  )
}

// ── Mentor cycler ─────────────────────────────────────────────────────────────
const PAIRS = [
  { mentor: "Dumbledore",  hero: "Harry Potter" },
  { mentor: "Doraemon",    hero: "Nobita"       },
  { mentor: "Sensei",      hero: "Naruto"       },
  { mentor: "Alfred",      hero: "Batman"       },
  { mentor: "Phineas",     hero: "Ferb"         },
]

function MentorCycler() {
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [step, setStep] = useState(0)
  const DURATION = 2800

  useEffect(() => {
    const id = setInterval(() => { setIndex(i => (i + 1) % PAIRS.length); setProgress(0) }, DURATION)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    setProgress(0)
    const start = performance.now()
    let raf: number
    const animate = (now: number) => {
      const elapsed = now - start
      setProgress(Math.min(elapsed / DURATION, 1))
      setStep(Math.floor(elapsed / 200))
      if (elapsed < DURATION) raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [index])

  const { mentor, hero } = PAIRS[index]

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
      className="mt-8 flex flex-col items-center lg:items-start gap-2">
      <p className="text-xs font-bold tracking-[0.18em] uppercase text-gray-400">Our Promise</p>
      <div className="flex items-baseline gap-2 flex-wrap justify-center lg:justify-start">
        <span className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-200 whitespace-nowrap">Let us be the</span>
        <AnimatePresence mode="wait">
          <motion.span key={`m-${index}`} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.3 }}
            className="text-lg md:text-xl font-black text-[#8B00FF] whitespace-nowrap">{mentor}</motion.span>
        </AnimatePresence>
        <span className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-200 whitespace-nowrap">to your</span>
        <AnimatePresence mode="wait">
          <motion.span key={`h-${index}`} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.3 }}
            className="text-lg md:text-xl font-black text-[#8B00FF] whitespace-nowrap">{hero}</motion.span>
        </AnimatePresence>
      </div>
      <div className="relative w-full mt-1" style={{ height: 64 }}>
        <div className="absolute bottom-2 left-0 right-0 h-[2px] bg-gray-200 rounded-full" />
        <div className="absolute bottom-2 left-0 h-[2px] bg-gradient-to-r from-[#8B00FF] to-blue-500 rounded-full" style={{ width: `${progress * 100}%` }} />
        <div className="absolute" style={{ left: `calc(${progress * 100}% - 18px)`, bottom: 2 }}>
          <FunnyCartoon step={step} />
        </div>
      </div>
    </motion.div>
  )
}

// ── Glitch typewriter ────────────────────────────────────────────────────────
const GLITCH_CHARS = '!<>-_\/[]{}—=+*^?#'

function GlitchText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState(text)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (!mounted) return
    const t = setTimeout(() => {
      let iteration = 0
      setDisplayed(text.split('').map(() => GLITCH_CHARS[0]).join(''))
      const interval = setInterval(() => {
        setDisplayed(
          text.split('').map((char, i) => {
            if (char === ' ') return ' '
            if (i < iteration) return text[i]
            return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
          }).join('')
        )
        if (iteration >= text.length) { clearInterval(interval); setDisplayed(text) }
        iteration += 0.4
      }, 35)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(t)
  }, [mounted, text, delay])

  return <span suppressHydrationWarning>{displayed}</span>
}

// ── Floating particles that follow mouse ──────────────────────────────────────
function MouseParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const particles = useRef<{ x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number; color: string }[]>([])

  const COLORS = ['#8B00FF', '#1E3A73', '#60a5fa', '#c084fc', '#818cf8']

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let raf: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      // Spawn particles on mouse move
      for (let i = 0; i < 3; i++) {
        particles.current.push({
          x: e.clientX + (Math.random() - 0.5) * 20,
          y: e.clientY + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 2,
          vy: -Math.random() * 3 - 1,
          life: 0,
          maxLife: 40 + Math.random() * 40,
          size: Math.random() * 3 + 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.current = particles.current.filter(p => p.life < p.maxLife)
      particles.current.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.05 // gravity
        p.vx *= 0.99
        p.life++
        const alpha = 1 - p.life / p.maxLife
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        ctx.shadowBlur = 6
        ctx.shadowColor = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[5]" style={{ opacity: 0.7 }} />
}

// ── Hero ──────────────────────────────────────────────────────────────────────
export default function GlobeHero() {
  return (
    <section className="relative h-screen w-full bg-white dark:bg-zinc-950 overflow-hidden flex items-center">
      <MouseParticles />
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px] dark:opacity-20" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-blue-100/60 blur-3xl pointer-events-none" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-4">
        <div className="flex-1 flex flex-col text-center lg:text-left lg:pl-10">
          <div className="flex flex-col gap-1 leading-none tracking-tighter mt-8">
            {[{ word: "What if your", color: "#8B00FF", d: 0 }, { word: "idea actually", color: "#8B00FF", d: 300 }, { word: "worked?", color: "#1E3A73", d: 600 }].map(({ word, color, d }, i) => (
              <motion.p key={word} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
                className="text-[clamp(2.8rem,6vw,5rem)] font-black" style={{ color }}>
                <GlitchText text={word} delay={d} />
              </motion.p>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-xl md:text-2xl font-bold text-gray-600 dark:text-gray-300 mt-2 text-center lg:text-left"
          >
            Let&apos;s find out.
          </motion.p>
          <MentorCycler />
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-3 justify-center lg:justify-start">
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-bold shadow-lg hover:from-violet-500 hover:to-blue-500 transition-all">
              Let&apos;s Talk <ArrowRight size={14} />
            </a>
            <a href="#services" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:border-gray-400 hover:text-gray-900 transition-all">
              View Services
            </a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.25 }}
          className="flex-1 flex items-center justify-center">
          <GlobeScene />
        </motion.div>
      </div>
    </section>
  )
}