import { useState } from 'react'
import { Mail, Github, Linkedin, Send, MapPin, ArrowRight } from 'lucide-react'

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    handle: '@shlokjani',
    href: 'https://github.com/janishlok934',
    color: '#e2e8f0',
    desc: 'Check out my code',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'Shlok Jani',
    href: 'https://linkedin.com/in/shlokjani',
    color: '#0ea5e9',
    desc: 'Connect professionally',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: 'janishlok934@gmail.com',
    href: 'mailto:janishlok934@gmail.com',
    color: '#f472b6',
    desc: 'Direct line to me',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }

  return (
    <section id="contact" className="relative py-32 px-6">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll text-center mb-20">
          <div className="font-mono text-xs text-[var(--neon-purple)] tracking-[0.3em] uppercase mb-4">05. Contact</div>
          <h2 className="font-display font-black text-4xl md:text-6xl text-white mb-4">
            Let's <span className="gradient-text">collaborate.</span>
          </h2>
          <p className="font-body text-white/40 text-lg max-w-lg mx-auto">
            Have a project in mind or just want to connect? My inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: Social + info */}
          <div className="lg:col-span-2 space-y-6 animate-on-scroll">
            {/* Location */}
            <div className="flex items-center gap-3 mb-8">
              <MapPin size={16} className="text-[var(--neon-blue)]" />
              <span className="font-mono text-sm text-white/40">India · Open to Remote</span>
            </div>

            {/* Social cards */}
            {socials.map(({ icon: Icon, label, handle, href, color, desc }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl p-5 border border-white/5 hover:border-white/10 flex items-center gap-4 group transition-all duration-300 hover:-translate-y-1 tilt-card block"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-white/30 mb-0.5">{label}</div>
                  <div className="font-display font-semibold text-white text-sm truncate">{handle}</div>
                  <div className="font-body text-xs text-white/30">{desc}</div>
                </div>
                <ArrowRight size={14} className="text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
              </a>
            ))}

            {/* Status indicator */}
            <div className="glass rounded-xl p-4 border border-green-500/20 flex items-center gap-3">
              <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-green-400 animate-ping opacity-50" />
              </div>
              <div>
                <div className="font-mono text-xs text-green-400">Available for opportunities</div>
                <div className="font-body text-xs text-white/30">Internship · Full-time · Freelance</div>
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="lg:col-span-3 animate-on-scroll">
            <div className="glass-strong rounded-2xl p-8 gradient-border">
              {status === 'sent' ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">🚀</div>
                  <h3 className="font-display font-bold text-white text-2xl mb-2">Message Sent!</h3>
                  <p className="font-body text-white/40">
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus(null)}
                    className="btn-primary mt-6 px-6 py-3 rounded-lg font-mono text-sm"
                  >
                    Send Another →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block font-mono text-xs text-white/40 tracking-widest uppercase mb-2">
                        Name
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        required
                        placeholder="John Doe"
                        className="contact-input w-full px-4 py-3 rounded-xl font-body text-sm placeholder-white/20"
                        style={{
                          boxShadow: focused === 'name' ? '0 0 20px rgba(0,212,255,0.1)' : 'none',
                        }}
                      />
                    </div>
                    {/* Email */}
                    <div>
                      <label className="block font-mono text-xs text-white/40 tracking-widest uppercase mb-2">
                        Email
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                        required
                        placeholder="john@example.com"
                        className="contact-input w-full px-4 py-3 rounded-xl font-body text-sm placeholder-white/20"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block font-mono text-xs text-white/40 tracking-widest uppercase mb-2">
                      Subject
                    </label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      onFocus={() => setFocused('subject')}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="Let's build something together"
                      className="contact-input w-full px-4 py-3 rounded-xl font-body text-sm placeholder-white/20"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-mono text-xs text-white/40 tracking-widest uppercase mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      required
                      rows={5}
                      placeholder="Tell me about your project or idea..."
                      className="contact-input w-full px-4 py-3 rounded-xl font-body text-sm placeholder-white/20 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full py-4 rounded-xl font-display font-semibold text-sm tracking-wide flex items-center justify-center gap-3 group"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[var(--neon-blue)] border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send
                          size={16}
                          className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                        />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
