import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'

const TYPING_STRINGS = [
  'Software Engineer',
  'Full Stack Developer',
  'Python & ML Enthusiast',
  'Problem Solver',
]

function useTypingEffect(strings, speed = 80, deleteSpeed = 40, pauseMs = 1800) {
  const [text, setText] = useState('')
  const [strIdx, setStrIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = strings[strIdx]
    let timeout

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed + Math.random() * 40)
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pauseMs)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), deleteSpeed)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setStrIdx(s => (s + 1) % strings.length)
    }

    setText(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, strIdx, strings, speed, deleteSpeed, pauseMs])

  return text
}

export default function Hero({ scrollY }) {
  const heroRef = useRef(null)
  const typedText = useTypingEffect(TYPING_STRINGS)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setTimeout(() => setMounted(true), 100)
  }, [])

  const parallaxY = scrollY * 0.4
  const parallaxOpacity = Math.max(0, 1 - scrollY / 600)
  const parallaxScale = Math.max(0.95, 1 - scrollY * 0.0002)

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Floating 3D geometric shapes */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        {/* Top-right orb */}
        <div
          className="absolute top-20 right-20 w-64 h-64 rounded-full float"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)',
            border: '1px solid rgba(0,212,255,0.08)',
          }}
        />
        {/* Bottom-left orb */}
        <div
          className="absolute bottom-32 left-16 w-48 h-48 rounded-full float-delayed"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
            border: '1px solid rgba(139,92,246,0.08)',
          }}
        />

        {/* Rotating ring right */}
        <svg
          className="absolute top-1/3 right-12 opacity-20"
          width="160" height="160"
          style={{ transform: `translateY(${scrollY * -0.15}px)` }}
        >
          <circle cx="80" cy="80" r="70" fill="none" stroke="url(#ring1)" strokeWidth="1" strokeDasharray="8 4" className="orbit-ring" />
          <circle cx="80" cy="80" r="50" fill="none" stroke="url(#ring2)" strokeWidth="0.5" strokeDasharray="4 8" className="orbit-ring-reverse" />
          <defs>
            <linearGradient id="ring1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="ring2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Cube wireframe left */}
        <svg
          className="absolute bottom-1/3 left-16 opacity-15 float-slow"
          width="80" height="80"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          viewBox="0 0 100 100"
        >
          <rect x="20" y="20" width="60" height="60" fill="none" stroke="#00d4ff" strokeWidth="1" transform="rotate(15 50 50)" />
          <rect x="10" y="10" width="60" height="60" fill="none" stroke="#8b5cf6" strokeWidth="0.5" transform="rotate(-15 50 50)" />
        </svg>

        {/* Floating dots grid */}
        <div
          className="absolute top-1/4 left-1/4 opacity-30"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        >
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-blue-400"
              style={{
                left: `${(i % 3) * 24}px`,
                top: `${Math.floor(i / 3) * 24}px`,
                opacity: 0.4 + Math.sin(i) * 0.3,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main content */}
      <div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{
          transform: `translateY(${parallaxY}px) scale(${parallaxScale})`,
          opacity: parallaxOpacity,
        }}
      >
        {/* Greeting */}
        <div
          className={`font-mono text-sm tracking-[0.3em] text-[var(--neon-blue)] uppercase mb-6 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.1s' }}
        >
          <span className="inline-flex items-center gap-2">
            <span className="w-8 h-px bg-[var(--neon-blue)]" />
            Hello World, I'm
            <span className="w-8 h-px bg-[var(--neon-blue)]" />
          </span>
        </div>

        {/* Name */}
        <h1
          className={`font-display font-black text-6xl md:text-8xl lg:text-9xl mb-4 leading-none transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          <span className="gradient-text text-glow">Shlok</span>
          <br />
          <span className="text-white">Jani</span>
        </h1>

        {/* Typing effect */}
        <div
          className={`font-mono text-xl md:text-2xl text-white/60 mb-10 h-8 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.4s' }}
        >
          <span className="text-[var(--neon-purple)]">&lt;</span>
          <span className="text-white/80">{typedText}</span>
          <span className="typing-cursor" />
          <span className="text-[var(--neon-purple)]">/&gt;</span>
        </div>

        {/* Tagline */}
        <p
          className={`font-body text-white/40 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.5s' }}
        >
          Building scalable systems and intelligent solutions at the intersection of
          software engineering and machine learning.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <a
            href="#projects"
            className="btn-primary font-display font-semibold tracking-wide px-8 py-4 rounded-xl text-sm uppercase"
          >
            View Projects →
          </a>
          <a
            href="#contact"
            className="btn-secondary font-display font-semibold tracking-wide px-8 py-4 rounded-xl text-sm uppercase"
          >
            Contact Me
          </a>
        </div>

        {/* Social links */}
        <div
          className={`flex justify-center gap-6 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.7s' }}
        >
          {[
            { icon: Github, href: 'https://github.com/janishlok934', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/shlokjani', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:janishlok934@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-10 h-10 rounded-lg glass border border-white/10 hover:border-[var(--neon-blue)]/40 transition-all duration-300 hover:-translate-y-1"
              aria-label={label}
            >
              <Icon size={18} className="text-white/50 group-hover:text-[var(--neon-blue)] transition-colors" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: parallaxOpacity }}
      >
        <span className="font-mono text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="text-white/30 animate-bounce" />
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050510] to-transparent pointer-events-none" />
    </section>
  )
}
