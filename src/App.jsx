import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone, Mail, MapPin, ArrowUpRight, ArrowRight,
  CheckCircle2, ShieldCheck, Star, Clock,
  Droplets, Sparkles, Building2, Car, Home, Layers,
  Menu, X, Upload,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#results' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES_FULL = [
  { icon: Home, title: 'House Washing', text: 'Soft-wash or high-pressure cleaning for siding, brick, stucco, and painted surfaces — restoring curb appeal without damage.' },
  { icon: Layers, title: 'Driveway & Concrete', text: 'Deep cleaning of driveways, sidewalks, patios, and pool decks. Removes oil stains, mold, algae, and years of grime.' },
  { icon: Sparkles, title: 'Roof Soft Washing', text: 'Low-pressure treatment that safely eliminates black streaks, moss, and algae without voiding your roof warranty.' },
  { icon: Building2, title: 'Commercial Washing', text: 'Storefronts, parking structures, loading docks, and building exteriors — keeping your business looking professional.' },
  { icon: Car, title: 'Fleet Vehicle Washing', text: 'Regular scheduled cleaning for fleets of any size. Trucks, vans, and equipment kept spotless and professional.' },
  { icon: Droplets, title: 'Deck & Fence Cleaning', text: 'Restore wood, composite, and vinyl decks and fences. Pre-treatment and rinse to prep surfaces for staining or sealing.' },
]

/* ── Navbar ─────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-primary/10' : 'bg-transparent'} rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}>
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary">
              <Droplets className="h-5 w-5 text-white" strokeWidth={2.4} />
              <span className="absolute inset-0 rounded-full ring-2 ring-primary/30 group-hover:ring-primary/60 transition" />
            </span>
            <span className={`font-display font-bold tracking-tight text-base ${scrolled ? 'text-ink' : 'text-white'} transition-colors`}>Angel Fleet Master</span>
          </a>
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={`text-sm font-medium tracking-tight lift-on-hover ${scrolled ? 'text-ink/70 hover:text-primary' : 'text-white/90 hover:text-white'} transition-colors`}>{link.label}</a>
            ))}
          </div>
          <a href="#contact" className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30">
            Free Quote <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>
          <button onClick={() => setOpen(true)} className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-ink' : 'text-white'}`} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>
      <div className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-deep/90 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 left-0 right-0 bg-background rounded-b-5xl px-6 pt-8 pb-12 transition-transform duration-500 ${open ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="flex items-center justify-between mb-10">
            <span className="font-display font-bold text-xl text-ink">Angel Fleet Master</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/40"><X className="h-5 w-5" /></button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="font-display text-3xl font-semibold text-ink py-3 border-b border-divider">{link.label}</a>
            ))}
          </div>
          <a href="#contact" onClick={() => setOpen(false)} className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold w-full">
            Free Quote <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ── Hero ───────────────────────────────────────────────────────── */
function Hero() {
  const heroRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 })
      gsap.from('.hero-cta, .hero-meta', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.8, stagger: 0.12 })
    }, heroRef)
    return () => ctx.revert()
  }, [])
  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2400&q=80" alt="Power washing" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-deep/90 via-deep/60 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent" />
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[22%] right-[16%] h-2.5 w-2.5 rounded-full bg-primary/70 animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[38%] right-[9%] h-1.5 w-1.5 rounded-full bg-accent/60 animate-float" style={{ animationDelay: '1.8s' }} />
        <div className="absolute top-[55%] right-[22%] h-1 w-1 rounded-full bg-white/50 animate-float" style={{ animationDelay: '3.2s' }} />
        <div className="absolute top-[30%] right-[30%] h-2 w-2 rounded-full bg-primary-light/50 animate-float" style={{ animationDelay: '0.9s' }} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end">
        <div className="px-6 sm:px-10 lg:px-20 max-w-7xl pb-24 pt-40">
          <p className="hero-meta font-mono text-xs uppercase tracking-[0.28em] text-white/60 mb-6">Licensed &amp; Insured · Satisfaction Guaranteed</p>
          <h1 className="font-display font-extrabold text-white leading-[0.93] tracking-tight">
            <span className="hero-line-1 block text-5xl sm:text-6xl md:text-7xl lg:text-8xl">Spotless results,</span>
            <span className="hero-line-2 block font-serif italic font-medium text-primary text-6xl sm:text-7xl md:text-8xl lg:text-9xl mt-2" style={{ lineHeight: '0.92' }}>every time.</span>
          </h1>
          <p className="hero-meta mt-8 max-w-xl text-white/70 text-base sm:text-lg leading-relaxed">
            Angel Fleet Master LLC delivers professional-grade power washing for homes, driveways, commercial properties, and vehicle fleets.{' '}
            <span className="text-white">One call. Done right.</span>
          </p>
          <div className="hero-cta mt-10 flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-7 py-4 rounded-full shadow-2xl shadow-primary/40">
              Get a Free Quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="tel:+16199122681" className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium px-7 py-4 rounded-full">
              <Phone className="h-4 w-4" /> 619-912-2681
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-white/40">
          <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ── Job Shuffler (Feature Card 1) ──────────────────────────────── */
function JobShuffler() {
  const items = [
    { tag: 'Residential', label: 'House & driveway deep clean', psi: '3,200 PSI' },
    { tag: 'Commercial', label: 'Storefront & parking lot wash', psi: '4,000 PSI' },
    { tag: 'Fleet', label: 'Multi-vehicle fleet service', psi: '2,800 PSI' },
  ]
  const [stack, setStack] = useState(items)
  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => { const next = [...prev]; next.unshift(next.pop()); return next })
    }, 3000)
    return () => clearInterval(interval)
  }, [])
  return (
    <div className="relative h-44 w-full">
      {stack.map((item, i) => (
        <div key={item.tag} style={{ transform: `translate(${i * 14}px, ${i * 14}px) scale(${1 - i * 0.05})`, zIndex: stack.length - i, opacity: 1 - i * 0.25, transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.6s ease' }} className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-1 rounded-full">{item.tag}</span>
            <span className="font-mono text-xs text-muted">{item.psi}</span>
          </div>
          <div className="mt-4 font-display text-lg font-semibold text-ink leading-tight">{item.label}</div>
          <div className="mt-3 flex items-center gap-1">
            {Array.from({ length: 24 }).map((_, idx) => (
              <span key={idx} className="h-1 w-1 rounded-full" style={{ background: idx < 24 - i * 6 ? '#1E90FF' : '#DDE4ED' }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Water Spray Animation (Feature Card 2 — Signature) ─────────── */
function WaterSprayAnim() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(12)
  const statuses = [
    { text: 'Surface pre-treated · soaking', label: 'Prep', tone: 'primary' },
    { text: 'High-pressure wash active', label: 'Active', tone: 'accent' },
    { text: 'Rinse cycle complete', label: 'Rinse', tone: 'emerald' },
    { text: 'Job finished · surface clean', label: 'Done', tone: 'emerald' },
  ]
  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % statuses.length
        if (statuses[next].label === 'Done') setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])
  const drops = [
    { left: '12%', delay: '0.0s', dur: '2.4s', size: 15 },
    { left: '24%', delay: '1.1s', dur: '2.8s', size: 12 },
    { left: '36%', delay: '0.5s', dur: '2.6s', size: 17 },
    { left: '50%', delay: '1.7s', dur: '2.3s', size: 13 },
    { left: '63%', delay: '0.8s', dur: '2.9s', size: 16 },
    { left: '76%', delay: '2.0s', dur: '2.5s', size: 12 },
    { left: '88%', delay: '0.3s', dur: '2.7s', size: 15 },
  ]
  const ripples = [{ left: '20%', delay: '0.2s' }, { left: '50%', delay: '1.0s' }, { left: '78%', delay: '1.8s' }]
  const status = statuses[statusIdx]
  const toneText = status.tone === 'emerald' ? 'text-emerald-600' : status.tone === 'accent' ? 'text-accent-dark' : 'text-primary-dark'
  const toneDot = status.tone === 'emerald' ? 'bg-emerald-500' : status.tone === 'accent' ? 'bg-accent' : 'bg-primary'
  return (
    <div className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/15" style={{ background: 'linear-gradient(180deg,#EAF4FF 0%,#D6EAFF 70%,#C4DCFF 100%)' }}>
      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-white/60 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-white/50 blur-xl" />
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Droplets className="h-3.5 w-3.5 text-primary-dark" strokeWidth={2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-dark">Wash Monitor</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-ink tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">today</span>
        </div>
      </div>
      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="6" width="400" height="8" rx="4" fill="#1E90FF" fillOpacity="0.2" />
        <rect x="0" y="7" width="400" height="2" fill="#1060CC" fillOpacity="0.35" />
        <rect x="0" y="4" width="6" height="12" rx="1.5" fill="#1060CC" fillOpacity="0.45" />
        <rect x="394" y="4" width="6" height="12" rx="1.5" fill="#1060CC" fillOpacity="0.45" />
        {[55, 145, 245, 340].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="2" width="6" height="6" rx="1" fill="#1060CC" fillOpacity="0.6" />
            <rect x={x - 4} y="13" width="8" height="3" rx="1" fill="#1060CC" fillOpacity="0.5" />
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {drops.map((d, i) => (
          <svg key={i} className="absolute top-0" style={{ left: d.left, width: `${d.size}px`, height: `${Math.round(d.size * 1.5)}px`, animation: `rain-fall ${d.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${d.delay} infinite`, filter: 'drop-shadow(0 1px 2px rgba(30,144,255,0.3))', transform: 'translateX(-50%)' }} viewBox="0 0 24 36">
            <defs>
              <linearGradient id={`drop-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="50%" stopColor="#1E90FF" />
                <stop offset="100%" stopColor="#1060CC" />
              </linearGradient>
            </defs>
            <path d="M12 2 C 9 9, 4 17, 4 24 a 8 8 0 0 0 16 0 C 20 17, 15 9, 12 2 Z" fill={`url(#drop-${i})`} />
            <ellipse cx="9" cy="22" rx="2" ry="3.5" fill="white" fillOpacity="0.5" />
          </svg>
        ))}
      </div>
      <svg className="absolute bottom-9 left-3 right-3 h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
        <path d="M 0,6 Q 12.5,2 25,6 T 50,6 T 75,6 T 100,6 T 125,6 T 150,6 T 175,6 T 200,6" fill="none" stroke="#1060CC" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M 0,8 Q 12.5,5 25,8 T 50,8 T 75,8 T 100,8 T 125,8 T 150,8 T 175,8 T 200,8" fill="none" stroke="#1E90FF" strokeOpacity="0.2" strokeWidth="0.8" />
      </svg>
      <div className="absolute bottom-[34px] left-3 right-3 h-2">
        {ripples.map((r, i) => (
          <span key={i} className="absolute top-0 -translate-x-1/2 rounded-full border border-primary-dark/35" style={{ left: r.left, width: '4px', height: '4px', animation: `rain-ripple 2.4s ease-out ${r.delay} infinite` }} />
        ))}
      </div>
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'accent' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`} style={{ animation: 'rain-fadein 0.35s ease-out' }}>{status.text}</span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>{status.label}</span>
      </div>
      <style>{`
        @keyframes rain-fall {
          0%   { transform: translate(-50%,-10px); opacity:0; }
          12%  { opacity:1; }
          82%  { opacity:1; }
          100% { transform: translate(-50%,95px); opacity:0; }
        }
        @keyframes rain-ripple {
          0%   { transform:translateX(-50%) scale(0.4); opacity:0.9; }
          80%  { transform:translateX(-50%) scale(3.5); opacity:0; }
          100% { transform:translateX(-50%) scale(3.5); opacity:0; }
        }
        @keyframes rain-fadein {
          from { opacity:0; transform:translateY(2px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ── Booking Scheduler (Feature Card 3) ─────────────────────────── */
function BookingScheduler() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const [step, setStep] = useState(0)
  const activeDay = 3
  useEffect(() => {
    const interval = setInterval(() => setStep((prev) => (prev + 1) % 5), 1400)
    return () => clearInterval(interval)
  }, [])
  const cursorPos = [
    { x: 8, y: 110, opacity: 0 }, { x: 60, y: 60, opacity: 1 },
    { x: 60 + activeDay * 36, y: 60, opacity: 1 },
    { x: 60 + activeDay * 36, y: 60, opacity: 1 }, { x: 130, y: 130, opacity: 1 },
  ][step] ?? { x: 8, y: 110, opacity: 0 }
  return (
    <div className="relative h-44 w-full bg-white border border-divider rounded-3xl p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">June · Week 3</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-0.5 rounded-full">Schedule</span>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-4">
        {days.map((d, idx) => (
          <div key={idx} className={`flex flex-col items-center justify-center h-9 rounded-xl text-xs font-medium transition-all duration-300 ${step >= 3 && idx === activeDay ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' : 'bg-background text-ink'}`}>
            <span className="font-mono text-[9px] text-muted">{d}</span>
            <span className="font-display font-semibold text-sm">{idx + 16}</span>
          </div>
        ))}
      </div>
      <button className={`w-full py-2.5 rounded-2xl font-medium text-xs transition-all duration-300 ${step === 4 ? 'bg-primary text-white scale-[1.02] shadow-md shadow-primary/30' : 'bg-divider/40 text-muted'}`}>
        {step >= 3 ? '✓ Booking Confirmed' : 'Select a Date'}
      </button>
      <div className="absolute pointer-events-none transition-all duration-500 ease-out" style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px`, opacity: cursorPos.opacity, transform: step === 3 ? 'scale(0.85)' : 'scale(1)' }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#0D1B2A" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ── Features Section ───────────────────────────────────────────── */
function Features() {
  const sectionRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', { scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true }, y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 })
      gsap.from('.feature-heading > *', { scrollTrigger: { trigger: sectionRef.current, start: 'top 95%', once: true }, y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])
  const cards = [
    { eyebrow: '01 / Versatility', heading: 'Any Property', sub: 'Residential · Commercial · Fleet', text: 'From single-family driveways to multi-unit commercial lots and vehicle fleets — we scale to any job without cutting corners.', Component: JobShuffler },
    { eyebrow: '02 / Precision', heading: 'Wash Monitoring', sub: 'Controlled pressure, every pass', text: 'Our multi-stage wash process — pre-treat, high-pressure wash, and rinse — ensures surfaces are cleaned thoroughly without damage.', Component: WaterSprayAnim },
    { eyebrow: '03 / Convenience', heading: 'Easy Scheduling', sub: 'Book in minutes', text: 'Same-week availability in most areas. Request a free quote online and lock in a time that works for you — we come to you.', Component: BookingScheduler },
  ]
  return (
    <section id="services" ref={sectionRef} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="feature-heading max-w-3xl mb-16 sm:mb-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ What sets us apart</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            Three pillars.
            <span className="block font-serif italic font-medium text-primary-dark mt-1">One standard.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <article key={idx} className="feature-card group relative bg-surface border border-divider rounded-5xl p-7 hover:border-primary/40 transition-colors duration-500 shadow-sm hover:shadow-xl hover:shadow-primary/10">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{card.eyebrow}</span>
                <ArrowUpRight className="h-5 w-5 text-ink/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" strokeWidth={1.8} />
              </div>
              <card.Component />
              <div className="mt-6">
                <h3 className="font-display font-bold text-2xl text-ink leading-tight">{card.heading}</h3>
                <p className="font-serif italic text-primary-dark text-sm mt-1">{card.sub}</p>
                <p className="text-muted text-[15px] mt-4 leading-relaxed">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── CountUp ────────────────────────────────────────────────────── */
function CountUp({ target, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)
  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          const startTime = performance.now()
          const animate = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(target * eased))
            if (progress < 1) requestAnimationFrame(animate)
            else setCount(target)
          }
          requestAnimationFrame(animate)
        }
      })
    }, { threshold: 0.35 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])
  return <span ref={elemRef}>{count}</span>
}

/* ── Pillars ────────────────────────────────────────────────────── */
function Pillars() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } }, { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const pillars = [
    { n: '01', title: 'Jobs Done', target: 27, suffix: '+', label: 'completed jobs', desc: 'Over 27 residential, commercial, and fleet washing jobs delivered with care and precision.' },
    { n: '02', title: 'Satisfaction', target: 100, suffix: '%', label: 'satisfaction rate', desc: "We don't leave until the job is done right. Every surface cleaned to our exacting standard." },
    { n: '03', title: 'Response', target: 24, suffix: 'hr', label: 'quote turnaround', desc: 'Request a quote and hear back within 24 hours. Same-week service available in most areas.' },
  ]
  return (
    <section id="results" ref={ref} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-24 transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary-dark mb-5">╱ By the numbers</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              The numbers behind <span className="block font-serif italic font-medium text-primary-dark">the results.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-right">Not promises — just the record we've built job by job, property by property.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-primary/5">
          {pillars.map((p, i) => (
            <article key={i} style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }} className={`relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{p.n} / {p.title}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>
              <div className="flex items-end gap-1 leading-none">
                <span className="font-display font-extrabold text-[6rem] sm:text-[8rem] md:text-[9rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp target={p.target} duration={1800 + i * 200} />
                </span>
                <span className="font-serif italic font-medium text-4xl sm:text-5xl md:text-6xl text-primary-dark mb-3 sm:mb-4">{p.suffix}</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-dark mt-5">{p.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{p.desc}</p>
              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div className="h-full bg-gradient-to-r from-transparent via-primary to-transparent" style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`@keyframes pillar-sweep { 0%{transform:translateX(-100%)} 50%{transform:translateX(100%)} 100%{transform:translateX(100%)} }`}</style>
    </section>
  )
}

/* ── Protocol ───────────────────────────────────────────────────── */
function Protocol() {
  const containerRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, { scrollTrigger: { trigger: card, start: 'top top+=100', endTrigger: cards[cards.length - 1], end: 'top top+=120', scrub: 1 }, scale: 0.92, filter: 'blur(6px) saturate(0.7)', opacity: 0.5, ease: 'none' })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])
  const steps = [
    { num: '01', title: 'Free Estimate', tagline: 'No surprises.', text: "Tell us what you need and we'll walk the property — or review photos you send us. You get a clear, itemized quote before a single drop of water hits your surface.", image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80', alt: 'Professional reviewing property', meta: 'Step 1 / Assess' },
    { num: '02', title: 'Expert Cleaning', tagline: 'Right technique, right pressure.', text: 'We select the correct pressure, detergent, and method for every surface — soft wash for roofs and siding, high-pressure for concrete and hard surfaces.', image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=1200&q=80', alt: 'Power washing in action', meta: 'Step 2 / Clean' },
    { num: '03', title: 'Final Inspection', tagline: 'Done right, guaranteed.', text: "Before we leave, we walk the property with you. Any missed spots get addressed on the spot. We're not done until you're satisfied — that's our promise.", image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80', alt: 'Clean surface after power washing', meta: 'Step 3 / Verify' },
  ]
  return (
    <section id="process" ref={containerRef} className="relative px-4 sm:px-6 py-20">
      <div className="max-w-7xl mx-auto mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ How we work</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          Three steps. <span className="block font-serif italic font-medium text-primary-dark">Zero guesswork.</span>
        </h2>
      </div>
      <div className="space-y-8">
        {steps.map((step, idx) => (
          <article key={idx} className="protocol-card sticky top-24 sm:top-28 mx-auto max-w-6xl bg-gradient-to-br from-surface to-background border border-divider rounded-6xl overflow-hidden shadow-2xl shadow-primary/5">
            <div className="grid lg:grid-cols-5 gap-0 min-h-[60vh] lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{step.meta}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2.5 py-1 rounded-full">AFM Process</span>
                </div>
                <div className="my-12">
                  <span className="font-display font-extrabold text-[7rem] sm:text-[10rem] leading-none text-primary/10 -mb-4 block">{step.num}</span>
                  <h3 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">{step.title}</h3>
                  <p className="font-serif italic text-primary-dark text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                </div>
                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg">{step.text}</p>
              </div>
              <div className="lg:col-span-2 relative overflow-hidden min-h-[300px] lg:min-h-full bg-deep">
                <img src={step.image} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-deep/15" />
                <div className="absolute top-5 left-5 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5 shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Step {step.num}</span>
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-white/60">{step.num} / AFM</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ── Services Grid ──────────────────────────────────────────────── */
function ServicesGrid() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', { scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true }, y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06 })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={ref} className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden rounded-t-6xl">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ All services</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
              Everything clean, <span className="block font-serif italic font-medium text-primary">under one roof.</span>
            </h2>
          </div>
          <p className="text-white/55 max-w-md text-base leading-relaxed">Residential, commercial, or fleet — we bring professional-grade equipment and trained crews to every job.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-4xl overflow-hidden">
          {SERVICES_FULL.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i} className="svc-tile group bg-deep p-7 sm:p-9 hover:bg-white/[0.02] transition-colors duration-500 relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-5 w-5 text-primary group-hover:text-white" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl mb-3">{svc.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{svc.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Trust Signals ──────────────────────────────────────────────── */
function TrustSignals() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } }, { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const badges = [
    { Icon: ShieldCheck, title: 'Licensed & Insured', text: 'Fully licensed and carrying comprehensive liability insurance on every job — protecting you and your property.' },
    { Icon: Star, title: '5-Star Service', text: 'Consistently rated five stars by homeowners and businesses. Our reputation is built on results, not promises.' },
    { Icon: Clock, title: 'Same-Week Availability', text: "Request a quote today and we'll have a crew scheduled within the week. Fast turnaround, zero hassle." },
  ]
  return (
    <section ref={ref} className="relative py-14 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Why choose us</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink mt-3 tracking-tight">More than clean surfaces.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {badges.map(({ Icon, title, text }, i) => (
            <div key={i} style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }} className={`bg-white border border-divider rounded-4xl p-6 hover:border-primary/40 transition-all duration-700 ease-out shadow-sm hover:shadow-xl hover:shadow-primary/10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <Icon className="h-6 w-6 text-primary mb-3" strokeWidth={1.8} />
              <h3 className="font-display font-bold text-lg text-ink mb-1.5">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <a href="#contact" className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-primary/30">
            Get a Free Quote <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── Contact Form ───────────────────────────────────────────────── */
function Field({ label, type = 'text', required, value, onChange, placeholder }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">{label} {required && '*'}</label>
      <input type={type} required={required} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body" />
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', zip: '', message: '' })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle')
  const dropRef = useRef(null)
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }
  const handleFiles = (newFiles) => setFiles((prev) => [...prev, ...Array.from(newFiles)].slice(0, 5))
  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Contact</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
              How can we <span className="block font-serif italic font-medium text-primary-dark">help you?</span>
            </h2>
            <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">Fill out your details and we'll get back to you quickly with a free, no-obligation quote.</p>
            <div className="mt-10 space-y-4">
              <a href="tel:+16199122681" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Phone className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Call us</span>
                  <span className="font-display font-semibold text-ink text-lg">619-912-2681</span>
                </span>
              </a>
              <a href="mailto:info@angelfleetmaster.com" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Mail className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Email us</span>
                  <span className="font-display font-semibold text-ink text-lg">info@angelfleetmaster.com</span>
                </span>
              </a>
              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Service area</span>
                  <span className="font-display font-semibold text-ink text-lg">San Diego / La Mesa &amp; Surrounding Areas</span>
                </span>
              </div>
            </div>
            <div className="mt-10 p-5 rounded-3xl bg-primary/5 border border-primary/15">
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary-dark mb-2">Your Privacy</p>
              <p className="text-sm text-muted leading-relaxed">Your information is only used to respond to your inquiry. We never share or sell your details to third parties.</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-surface border border-divider rounded-5xl p-7 sm:p-10 shadow-xl shadow-primary/5">
              {status !== 'sent' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Jane Smith" />
                    <Field label="Email Address" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="jane@email.com" />
                    <Field label="Phone Number" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="619-912-2681" />
                    <Field label="Zip Code" value={form.zip} onChange={(v) => setForm({ ...form, zip: v })} placeholder="12345" />
                  </div>
                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Your Message *</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5}
                      placeholder="Describe what you need cleaned — house, driveway, fleet, etc."
                      className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body" />
                  </div>
                  <div ref={dropRef}
                    onDragOver={(e) => { e.preventDefault(); dropRef.current?.classList.add('!border-primary', '!bg-primary/5') }}
                    onDragLeave={() => { dropRef.current?.classList.remove('!border-primary', '!bg-primary/5') }}
                    onDrop={(e) => { e.preventDefault(); dropRef.current?.classList.remove('!border-primary', '!bg-primary/5'); handleFiles(e.dataTransfer.files) }}
                    className="mt-5 border-2 border-dashed border-divider rounded-3xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <input type="file" multiple id="file-up" className="hidden" onChange={(e) => handleFiles(e.target.files)} accept="image/*" />
                    <label htmlFor="file-up" className="cursor-pointer block">
                      <Upload className="h-6 w-6 mx-auto text-primary-dark mb-2" />
                      <p className="font-display font-semibold text-ink text-sm">Attach photos of the area</p>
                      <p className="text-xs text-muted mt-1">Click or drag files here (max 5 images)</p>
                      {files.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 justify-center">
                          {files.map((f, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-dark text-xs px-3 py-1.5 rounded-full font-mono">
                              <CheckCircle2 className="h-3 w-3" />{f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </label>
                  </div>
                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">We'll respond within 24 hours. Fields marked * are required.</p>
                    <button type="submit" disabled={status === 'sending'} className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50">
                      {status === 'sending' ? 'Sending…' : 'Send Request'} <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary-dark" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink mb-3">Thanks — we'll be in touch!</h3>
                  <p className="text-muted max-w-md mx-auto">We received your request and will follow up within 24 hours with your free quote.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Footer ─────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="relative bg-deep text-white rounded-t-6xl mt-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/15 blur-3xl" />
      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            Spotless results, <span className="font-serif italic font-medium text-primary block">every time.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-white/50 max-w-md">Angel Fleet Master LLC — professional power washing for homes, businesses, and fleets.</p>
            <a href="#contact" className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full self-start sm:self-auto">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
                <Droplets className="h-5 w-5 text-white" strokeWidth={2.4} />
              </span>
              <span className="font-display font-bold text-lg">Angel Fleet Master</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">Licensed and insured power washing professionals serving residential, commercial, and fleet clients.</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mt-6">LLC · Satisfaction Guaranteed</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Services</p>
            <ul className="space-y-2.5">
              {SERVICES_FULL.slice(0, 4).map((s, i) => (
                <li key={i}><a href="#services" className="text-white/65 hover:text-primary transition text-sm">{s.title}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Company</p>
            <ul className="space-y-2.5">
              <li><a href="#results" className="text-white/65 hover:text-primary transition text-sm">Results</a></li>
              <li><a href="#process" className="text-white/65 hover:text-primary transition text-sm">Our Process</a></li>
              <li><a href="#contact" className="text-white/65 hover:text-primary transition text-sm">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li><a href="tel:+16199122681" className="text-white/65 hover:text-primary transition text-sm">619-912-2681</a></li>
              <li><a href="mailto:info@angelfleetmaster.com" className="text-white/65 hover:text-primary transition text-sm">info@angelfleetmaster.com</a></li>
              <li className="text-white/65 text-sm">San Diego / La Mesa &amp; Surrounding Areas</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">Accepting New Jobs · Fast Response</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50 text-xs font-mono">
            <Link to="/privacy" className="hover:text-primary transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition">Terms of Service</Link>
            <span>© 2026 Angel Fleet Master LLC</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ── App ─────────────────────────────────────────────────────────── */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])
  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
