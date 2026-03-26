import { GraduationCap, Briefcase, Award, Code } from 'lucide-react'

const timeline = [
  {
    type: 'education',
    icon: GraduationCap,
    title: 'B.Tech in Computer Science',
    org: 'University / Institute Name',
    period: '2023 — 2027',
    desc: 'Core coursework in Data Structures, Algorithms, Database Systems, Machine Learning, Computer Networks, and Software Engineering. Active member of the coding club and hackathon team.',
    tags: ['DSA', 'DBMS', 'Networks', 'OS', 'ML'],
    color: '#00d4ff',
    side: 'left',
  },
  {
    type: 'project',
    icon: Code,
    title: 'Combat Drone Development',
    org: 'Personal Project · IoT & Embedded',
    period: '2024',
    desc: 'Designed and built an autonomous combat drone with GPS navigation, real-time telemetry, and obstacle avoidance. Integrated Raspberry Pi + Arduino with custom ground control software.',
    tags: ['IoT', 'Arduino', 'Python', 'C++'],
    color: '#34d399',
    side: 'right',
  },
  {
    type: 'project',
    icon: Briefcase,
    title: 'Full Stack Developer',
    org: 'Appointment Booking System · MERN',
    period: '2023',
    desc: 'Architected and shipped a production-ready appointment scheduling system with real-time availability management, JWT auth, email notifications, and an admin analytics dashboard.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    color: '#f472b6',
    side: 'left',
  },
  {
    type: 'achievement',
    icon: Award,
    title: 'ML Engineer',
    org: 'Real Estate Prediction System',
    period: '2023',
    desc: 'Built a complete ML pipeline achieving 92% prediction accuracy on real estate pricing. Implemented feature engineering, hyperparameter tuning, and model comparison across 5 algorithms.',
    tags: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas'],
    color: '#8b5cf6',
    side: 'right',
  },
  {
    type: 'education',
    icon: GraduationCap,
    title: 'Higher Secondary Education',
    org: 'School Name · Science Stream',
    period: '2019 — 2021',
    desc: 'Focused on Mathematics, Physics, and Computer Science. Developed strong analytical foundations and first exposure to programming with C++ and Python.',
    tags: ['Mathematics', 'Physics', 'CS'],
    color: '#00d4ff',
    side: 'left',
  },
]

function TimelineItem({ item, index }) {
  const Icon = item.icon
  const isLeft = item.side === 'left'

  return (
    <div
      className={`animate-on-scroll relative flex items-start gap-8 ${
        isLeft ? 'flex-row' : 'flex-row-reverse'
      } md:flex-row`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {/* Content card - alternating sides on desktop */}
      <div className={`flex-1 ${isLeft ? 'md:text-right md:pr-8' : 'md:pl-8'} hidden md:block`}>
        {isLeft ? (
          <TimelineCard item={item} Icon={Icon} align="right" />
        ) : (
          <div className="opacity-0 pointer-events-none" aria-hidden="true" />
        )}
      </div>

      {/* Center dot */}
      <div className="relative flex-shrink-0 flex flex-col items-center">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center z-10 relative transition-all duration-300"
          style={{
            background: `${item.color}15`,
            border: `2px solid ${item.color}40`,
            boxShadow: `0 0 20px ${item.color}20`,
          }}
        >
          <Icon size={20} style={{ color: item.color }} />
        </div>
      </div>

      {/* Content card - alternating sides */}
      <div className={`flex-1 ${isLeft ? 'md:pl-8 md:hidden' : 'md:pr-8'}`}>
        {!isLeft ? (
          <TimelineCard item={item} Icon={Icon} align="left" />
        ) : (
          <>
            {/* Mobile: always show on right */}
            <div className="md:hidden">
              <TimelineCard item={item} Icon={Icon} align="left" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function TimelineCard({ item, align }) {
  return (
    <div
      className="glass rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all duration-300 group hover:-translate-y-1 tilt-card"
      style={{
        textAlign: align,
      }}
    >
      <div
        className={`flex items-center gap-2 mb-2 ${align === 'right' ? 'justify-end' : 'justify-start'}`}
      >
        <span className="font-mono text-xs tracking-widest" style={{ color: item.color + '80' }}>
          {item.period}
        </span>
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <span className="font-mono text-xs text-white/30">
          {item.type === 'education' ? 'Education' : item.type === 'project' ? 'Project' : 'Achievement'}
        </span>
      </div>

      <h3 className="font-display font-bold text-white text-lg mb-1 group-hover:text-opacity-100">
        {item.title}
      </h3>
      <p className="font-mono text-xs mb-3" style={{ color: item.color + 'aa' }}>
        {item.org}
      </p>
      <p className="font-body text-white/40 text-sm leading-relaxed mb-3">{item.desc}</p>

      <div className={`flex flex-wrap gap-1.5 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
        {item.tags.map(tag => (
          <span
            key={tag}
            className="font-mono text-xs px-2 py-0.5 rounded bg-white/5 text-white/40"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll mb-20 text-center">
          <div className="font-mono text-xs text-[var(--neon-blue)] tracking-[0.3em] uppercase mb-4">04. Journey</div>
          <h2 className="font-display font-black text-4xl md:text-6xl text-white">
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-px" />

          <div className="space-y-12 pl-20 md:pl-0">
            {timeline.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
