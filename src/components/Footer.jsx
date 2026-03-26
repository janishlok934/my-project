import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="font-display font-black text-2xl">
            <span className="gradient-text-blue">SJ</span>
            <span className="text-white/20">.</span>
          </div>

          {/* Center links */}
          <div className="flex items-center gap-6">
            {['About', 'Skills', 'Projects', 'Contact'].map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-mono text-xs text-white/30 hover:text-white/60 tracking-widest uppercase transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: 'https://github.com/janishlok934' },
              { icon: Linkedin, href: 'https://linkedin.com/in/shlokjani' },
              { icon: Mail, href: 'mailto:janishlok934@gmail.com' },
            ].map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:border-[var(--neon-blue)]/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Icon size={14} className="text-white/40 hover:text-white/70 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="font-mono text-xs text-white/20 flex items-center justify-center gap-2">
            © {year} Shlok Jani. Crafted with
            <Heart size={10} className="text-pink-500 fill-pink-500" />
            and lots of caffeine.
          </p>
        </div>
      </div>
    </footer>
  )
}
