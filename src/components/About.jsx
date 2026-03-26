import { useRef, useEffect, useState } from 'react'
import { Code2, Brain, BarChart3, Zap } from 'lucide-react'

const strengths = [
  {
    icon: Code2,
    title: 'Python & Machine Learning',
    desc: 'Building intelligent systems and predictive models using Python, Scikit-learn, and data-driven approaches to solve real-world problems.',
    color: '#00d4ff',
    delay: 0,
  },
  {
    icon: Brain,
    title: 'Full Stack Development',
    desc: 'Building end-to-end web applications with responsive frontends and scalable backend systems using modern technologies.',
    color: '#8b5cf6',
    delay: 0.1,
  },
  {
    icon: BarChart3,
    title: 'Data Analytics',
    desc: 'Transforming raw data into actionable insights through statistical analysis and compelling visualizations.',
    color: '#f472b6',
    delay: 0.2,
  },
  {
    icon: Zap,
    title: 'IoT & Systems',
    desc: 'Integrating hardware and software — from combat drones to embedded systems with real-time control.',
    color: '#34d399',
    delay: 0.3,
  },
]

function StatCounter({ value, label, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        let start = 0
        const target = parseInt(value)
        const step = Math.ceil(target / 40)
        const timer = setInterval(() => {
          start = Math.min(start + step, target)
          setCount(start)
          if (start >= target) clearInterval(timer)
        }, 30)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-center">
      <div className="font-display font-black text-4xl gradient-text-blue">
        {count}{suffix}
      </div>
      <div className="font-mono text-xs text-white/40 tracking-widest uppercase mt-1">{label}</div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="animate-on-scroll mb-20">
          <div className="font-mono text-xs text-[var(--neon-blue)] tracking-[0.3em] uppercase mb-4">01. About Me</div>
          <h2 className="font-display font-black text-4xl md:text-6xl text-white leading-tight">
            Building the future,
            <br />
            <span className="gradient-text">one commit at a time.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text */}
          <div className="animate-on-scroll space-y-6">
            <p className="font-body text-white/60 text-lg leading-relaxed">
              I'm a Computer Science student and software engineer passionate about building
              things that matter. My work sits at the intersection of elegant code, intelligent
              systems, and impactful user experiences.
            </p>
            <p className="font-body text-white/60 text-lg leading-relaxed">
              Whether it's architecting a full-stack web application, training a machine learning
              model to predict real estate prices, or programming IoT systems for autonomous drones —
              I bring the same obsession with quality and performance to every project.
            </p>
            <p className="font-body text-white/60 text-lg leading-relaxed">
              Currently focused on deepening my expertise in distributed systems and applied ML,
              while contributing to open-source projects that push the boundary of what's possible.
            </p>

            <div className="flex gap-4 pt-2">
              <a href="#projects" className="btn-primary px-6 py-3 rounded-lg font-mono text-sm tracking-wide">
                See My Work
              </a>
              <a
                href="mailto:janishlok934@gmail.com"
                className="btn-secondary px-6 py-3 rounded-lg font-mono text-sm tracking-wide"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Stats + visual */}
          <div className="animate-on-scroll">
            {/* Glassy code block visual */}
            <div className="glass-strong rounded-2xl p-6 gradient-border mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="font-mono text-xs text-white/30 ml-2">shlok.config.js</span>
              </div>
              <pre className="font-mono text-sm leading-relaxed">
                <span className="text-[var(--neon-purple)]">const </span>
                <span className="text-[var(--neon-blue)]">shlok </span>
                <span className="text-white/60">= {'{'}</span>
                {'\n'}
                <span className="text-white/40">  name: </span>
                <span className="text-green-400">"Shlok Jani"</span>
                <span className="text-white/40">,</span>
                {'\n'}
                <span className="text-white/40">  role: </span>
                <span className="text-green-400">"Software Engineer"</span>
                <span className="text-white/40">,</span>
                {'\n'}
                <span className="text-white/40">  stack: </span>
                <span className="text-yellow-400">["MERN", "Python", "ML"]</span>
                <span className="text-white/40">,</span>
                {'\n'}
                <span className="text-white/40">  available: </span>
                <span className="text-[var(--neon-blue)]">true</span>
                <span className="text-white/40">,</span>
                {'\n'}
                <span className="text-white/40">  coffee: </span>
                <span className="text-orange-400">Infinity</span>
                {'\n'}
                <span className="text-white/60">{'}'}</span>
              </pre>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <StatCounter value="10" suffix="+" label="Projects Built" />
              <StatCounter value="5" suffix="+" label="Technologies" />
              <StatCounter value="100" suffix="%" label="Passion" />
            </div>
          </div>
        </div>

        {/* Strength cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {strengths.map(({ icon: Icon, title, desc, color, delay }) => (
            <div
              key={title}
              className="animate-on-scroll glass rounded-xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group hover:-translate-y-1 tilt-card"
              style={{ transitionDelay: `${delay}s` }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${color}15`, border: `1px solid ${color}30` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <h3 className="font-display font-bold text-white text-sm mb-2">{title}</h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
