import { useRef, useState } from 'react'
import { Github, ExternalLink, Cpu, Globe, TrendingUp, Wifi } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Stock Market Management System',
    subtitle: 'Financial Analytics Platform',
    description:
      'A comprehensive Java-based stock market simulation platform featuring real-time portfolio tracking, buy/sell transaction management, profit/loss analytics, and market trend visualization. Built with robust OOP design patterns.',
    tags: ['Java', 'OOP', 'Data Structures', 'Swing UI', 'MySQL'],
    color: '#00d4ff',
    accent: '#0ea5e9',
    icon: TrendingUp,
    pattern: 'stock',
    github: 'https://github.com/janishlok934',
    featured: true,
    metrics: ['Real-time P&L', 'Portfolio Tracking', 'Market Simulation'],
  },
  {
    id: 2,
    title: 'Real Estate ML Prediction',
    subtitle: 'Price Prediction Engine',
    description:
      'An end-to-end machine learning pipeline that predicts real estate prices with 92% accuracy. Features data preprocessing, feature engineering, model comparison (Linear, Random Forest, XGBoost), and an interactive prediction dashboard.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    color: '#8b5cf6',
    accent: '#a78bfa',
    icon: Cpu,
    pattern: 'ml',
    github: 'https://github.com/janishlok934',
    featured: true,
    metrics: ['92% Accuracy', 'Feature Engineering', 'Model Comparison'],
  },
  {
    id: 3,
    title: 'Appointment Booking System (CureConnect)',
    subtitle: 'Full Stack MERN App',
    description:
      'A production-ready appointment scheduling platform built with the MERN stack. Features JWT authentication, real-time slot availability, email confirmations, admin dashboard, and a fully responsive mobile-first UI.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    color: '#f472b6',
    accent: '#fb7185',
    icon: Globe,
    pattern: 'web',
    github: 'https://github.com/janishlok934',
    live: '#',
    featured: true,
    metrics: ['JWT Auth', 'Real-time Updates', 'Admin Dashboard'],
  },
  {
    id: 4,
    title: 'Combat Drone System',
    subtitle: 'IoT & Embedded Systems',
    description:
      'An autonomous combat drone system with real-time telemetry, GPS navigation, obstacle detection using ultrasonic sensors, and a custom ground control interface. Built with Arduino and Raspberry Pi integration.',
    tags: ['IoT', 'Arduino', 'Python', 'Raspberry Pi', 'C++'],
    color: '#34d399',
    accent: '#6ee7b7',
    icon: Wifi,
    pattern: 'iot',
    github: 'https://github.com/janishlok934',
    metrics: ['GPS Navigation', 'Real-time Telemetry', 'Obstacle Detection'],
  },
]

function ProjectCard({ project, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)
  const Icon = project.icon

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    setTilt({ x: dy * -6, y: dx * 6 })
  }

  // Unique pattern backgrounds for each project
  const getPattern = (pattern, color) => {
    switch (pattern) {
      case 'stock':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 300 120">
            <polyline points="0,80 30,60 60,70 90,40 120,50 150,20 180,35 210,15 240,30 270,10 300,25"
              fill="none" stroke={color} strokeWidth="2" />
            <polyline points="0,100 30,90 60,95 90,70 120,75 150,50 180,60 210,45 240,55 270,40 300,55"
              fill="none" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
          </svg>
        )
      case 'ml':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 300 120">
            {[...Array(6)].map((_, i) => (
              <circle key={i} cx={30 + i * 50} cy={60 + Math.sin(i) * 30} r="8" fill="none" stroke={color} strokeWidth="1" />
            ))}
            {[...Array(5)].map((_, i) => (
              <line key={i} x1={38 + i * 50} y1={60 + Math.sin(i) * 30} x2={72 + i * 50} y2={60 + Math.sin(i + 1) * 30}
                stroke={color} strokeWidth="0.5" />
            ))}
          </svg>
        )
      case 'web':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 300 120">
            <rect x="20" y="20" width="260" height="80" rx="4" fill="none" stroke={color} strokeWidth="1" />
            <rect x="20" y="20" width="260" height="20" rx="4" fill={color} fillOpacity="0.1" />
            <circle cx="36" cy="30" r="4" fill={color} />
            <circle cx="52" cy="30" r="4" fill={color} fillOpacity="0.5" />
            <circle cx="68" cy="30" r="4" fill={color} fillOpacity="0.3" />
            <rect x="30" y="52" width="80" height="6" rx="2" fill={color} fillOpacity="0.4" />
            <rect x="30" y="64" width="120" height="4" rx="2" fill={color} fillOpacity="0.2" />
            <rect x="30" y="74" width="100" height="4" rx="2" fill={color} fillOpacity="0.2" />
          </svg>
        )
      case 'iot':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 300 120">
            <circle cx="150" cy="60" r="20" fill="none" stroke={color} strokeWidth="1.5" />
            <circle cx="150" cy="60" r="35" fill="none" stroke={color} strokeWidth="0.5" strokeDasharray="4 4" />
            <circle cx="150" cy="60" r="50" fill="none" stroke={color} strokeWidth="0.5" strokeDasharray="2 6" />
            <line x1="150" y1="10" x2="150" y2="40" stroke={color} strokeWidth="1" />
            <line x1="150" y1="80" x2="150" y2="110" stroke={color} strokeWidth="1" />
            <line x1="100" y1="60" x2="130" y2="60" stroke={color} strokeWidth="1" />
            <line x1="170" y1="60" x2="200" y2="60" stroke={color} strokeWidth="1" />
          </svg>
        )
      default: return null
    }
  }

  return (
    <div
      ref={cardRef}
      className="project-card animate-on-scroll group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-8px)`
          : 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)',
        transition: 'transform 0.2s ease, box-shadow 0.3s ease',
        boxShadow: hovered
          ? `0 30px 60px rgba(0,0,0,0.4), 0 0 40px ${project.color}20`
          : '0 10px 40px rgba(0,0,0,0.2)',
        transitionDelay: `${index * 0.05}s`,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }) }}
    >
      {/* Card background */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${project.color}08 0%, rgba(5,5,16,0.95) 60%)`,
          border: `1px solid ${hovered ? project.color + '30' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: 'inherit',
          transition: 'border-color 0.3s ease',
        }}
      />

      {/* Pattern background */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        {getPattern(project.pattern, project.color)}
      </div>

      {/* Top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{
          background: `linear-gradient(90deg, ${project.color}, ${project.accent}80)`,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
            style={{
              background: `${project.color}15`,
              border: `1px solid ${project.color}30`,
              transform: hovered ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
            }}
          >
            <Icon size={22} style={{ color: project.color }} />
          </div>

          <div className="flex gap-2">
            {project.live && (
              <a
                href={project.live}
                className="w-8 h-8 rounded-lg glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                onClick={e => e.stopPropagation()}
              >
                <ExternalLink size={14} className="text-white/60 hover:text-white" />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
              onClick={e => e.stopPropagation()}
            >
              <Github size={14} className="text-white/60 hover:text-white" />
            </a>
          </div>
        </div>

        {/* Labels */}
        <div className="mb-2">
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: project.color + '80' }}
          >
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-display font-bold text-white text-xl mb-3 leading-tight transition-colors duration-300"
          style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.9)' }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="font-body text-white/40 text-sm leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.metrics.map(m => (
            <span
              key={m}
              className="font-mono text-xs px-2.5 py-1 rounded-md"
              style={{ background: `${project.color}10`, color: project.color + 'cc' }}
            >
              ✓ {m}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 text-white/40 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom shine effect on hover */}
      <div
        className="absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${project.color}08 0%, transparent 60%)`,
          opacity: hovered ? 1 : 0,
        }}
      />
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll mb-16">
          <div className="font-mono text-xs text-[var(--neon-pink)] tracking-[0.3em] uppercase mb-4">03. Projects</div>
          <h2 className="font-display font-black text-4xl md:text-6xl text-white">
            Things I've <span className="gradient-text">built.</span>
          </h2>
          <p className="font-body text-white/40 text-lg mt-4 max-w-xl">
            From intelligent ML pipelines to full-stack web apps — hover over each card to explore.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="animate-on-scroll text-center mt-14">
          <a
            href="https://github.com/janishlok934"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 btn-secondary px-8 py-4 rounded-xl font-mono text-sm tracking-wide group"
          >
            <Github size={18} className="group-hover:rotate-12 transition-transform" />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
