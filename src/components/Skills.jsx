import { useRef, useState } from 'react'

const skillCategories = [
  {
    label: 'Languages',
    color: '#00d4ff',
    skills: [
      { name: 'Java', icon: '☕', level: 90 },
      { name: 'Python', icon: '🐍', level: 88 },
      { name: 'JavaScript', icon: 'JS', level: 85 },
      { name: 'SQL', icon: '🗄️', level: 82 },
      { name: 'C++', icon: 'C++', level: 75 },
    ],
  },
  {
    label: 'Web & Frameworks',
    color: '#8b5cf6',
    skills: [
      { name: 'React', icon: '⚛️', level: 87 },
      { name: 'Node.js', icon: '🟢', level: 84 },
      { name: 'Express', icon: 'EX', level: 83 },
      { name: 'MongoDB', icon: '🍃', level: 80 },
      { name: 'REST APIs', icon: '🔗', level: 88 },
    ],
  },
  {
    label: 'ML & Data',
    color: '#f472b6',
    skills: [
      { name: 'Scikit-learn', icon: '🤖', level: 82 },
      { name: 'Pandas', icon: '🐼', level: 85 },
      { name: 'NumPy', icon: '🔢', level: 84 },
      { name: 'Matplotlib', icon: '📊', level: 78 },
      { name: 'TensorFlow', icon: '🧠', level: 70 },
    ],
  },
  {
    label: 'Tools & Platforms',
    color: '#34d399',
    skills: [
      { name: 'Git', icon: '🔀', level: 90 },
      { name: 'Docker', icon: '🐳', level: 72 },
      { name: 'Linux', icon: '🐧', level: 80 },
      { name: 'VS Code', icon: '💻', level: 95 },
      { name: 'Postman', icon: '📮', level: 85 },
    ],
  },
]

function SkillCard({ skill, color, index }) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    setTilt({ x: dy * -8, y: dx * 8 })
  }

  return (
    <div
      ref={cardRef}
      className="relative glass rounded-xl p-4 border border-white/5 cursor-pointer transition-all duration-200 skill-icon"
      style={{
        transform: hovered
          ? `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.05)`
          : 'perspective(600px) rotateX(0) rotateY(0) scale(1)',
        boxShadow: hovered ? `0 0 30px ${color}40, 0 0 60px ${color}10` : 'none',
        borderColor: hovered ? `${color}40` : 'rgba(255,255,255,0.05)',
        transitionDelay: `${index * 0.04}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }) }}
      onMouseMove={handleMouseMove}
    >
      {/* Glow dot */}
      <div
        className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full transition-all duration-300"
        style={{ background: hovered ? color : 'rgba(255,255,255,0.15)' }}
      />

      {/* Icon */}
      <div
        className="text-2xl mb-3 transition-transform duration-300"
        style={{ transform: hovered ? 'scale(1.2) translateY(-2px)' : 'scale(1)' }}
      >
        {skill.icon}
      </div>

      {/* Name */}
      <div
        className="font-mono text-xs font-bold tracking-wide transition-colors duration-300"
        style={{ color: hovered ? color : 'rgba(255,255,255,0.7)' }}
      >
        {skill.name}
      </div>

      {/* Progress bar */}
      <div className="mt-2 h-0.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: hovered ? `${skill.level}%` : '0%',
            background: `linear-gradient(90deg, ${color}, ${color}80)`,
          }}
        />
      </div>

      {/* Level label */}
      <div
        className="font-mono text-xs mt-1 transition-all duration-300"
        style={{ color: `${color}80`, opacity: hovered ? 1 : 0 }}
      >
        {skill.level}%
      </div>
    </div>
  )
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null)

  return (
    <section id="skills" className="relative py-32 px-6">
      {/* Section blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll mb-16">
          <div className="font-mono text-xs text-[var(--neon-purple)] tracking-[0.3em] uppercase mb-4">02. Skills</div>
          <h2 className="font-display font-black text-4xl md:text-6xl text-white">
            Tech I work with<span className="gradient-text">.</span>
          </h2>
          <p className="font-body text-white/40 text-lg mt-4 max-w-xl">
            A toolkit refined through building real products — hover over any skill to explore.
          </p>
        </div>

        {/* Category tabs */}
        <div className="animate-on-scroll flex flex-wrap gap-3 mb-12">
          <button
            onClick={() => setActiveCategory(null)}
            className={`font-mono text-xs tracking-widest uppercase px-4 py-2 rounded-lg border transition-all duration-300 ${
              !activeCategory
                ? 'border-[var(--neon-blue)]/50 text-[var(--neon-blue)] bg-[var(--neon-blue)]/10'
                : 'border-white/10 text-white/40 hover:text-white/70'
            }`}
          >
            All
          </button>
          {skillCategories.map(cat => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label === activeCategory ? null : cat.label)}
              className={`font-mono text-xs tracking-widest uppercase px-4 py-2 rounded-lg border transition-all duration-300`}
              style={{
                borderColor: activeCategory === cat.label ? `${cat.color}50` : 'rgba(255,255,255,0.1)',
                color: activeCategory === cat.label ? cat.color : 'rgba(255,255,255,0.4)',
                background: activeCategory === cat.label ? `${cat.color}10` : 'transparent',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skill grids by category */}
        <div className="space-y-12">
          {skillCategories
            .filter(cat => !activeCategory || cat.label === activeCategory)
            .map(category => (
              <div key={category.label} className="animate-on-scroll">
                {/* Category header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: category.color, boxShadow: `0 0 10px ${category.color}` }}
                  />
                  <span
                    className="font-display font-bold text-sm tracking-wide"
                    style={{ color: category.color }}
                  >
                    {category.label}
                  </span>
                  <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${category.color}30, transparent)` }} />
                </div>

                {/* Skill cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {category.skills.map((skill, i) => (
                    <SkillCard key={skill.name} skill={skill} color={category.color} index={i} />
                  ))}
                </div>
              </div>
            ))}
        </div>

        {/* Bottom CTA */}
        <div className="animate-on-scroll mt-16 text-center">
          <p className="font-mono text-sm text-white/30">
            Always learning · Currently exploring{' '}
            <span className="text-[var(--neon-blue)]">LLMs & Distributed Systems</span>
          </p>
        </div>
      </div>
    </section>
  )
}
