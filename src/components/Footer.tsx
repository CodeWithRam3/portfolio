import RYLogo from './RYLogo'
import { Mail, Heart } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <RYLogo size={28} animated={false} />
              <span className="font-semibold text-sm" style={{ color: 'var(--color-text-heading)' }}>Ram Yadav</span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: 'var(--color-text-muted)' }}>
              Building Digital Solutions Through Database, Networking & Web Technologies
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text)' }}>Quick Links</p>
            <div className="flex flex-col gap-1.5">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-xs transition-colors w-fit"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text)' }}>Connect</p>
            <div className="flex items-center gap-3">
              {[
                { icon: GithubIcon, href: 'https://github.com/CodeWithRam3', label: 'GitHub' },
                { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/ram-yadav-a04963262/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:yram75219@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                  aria-label={label}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-2" style={{ borderTop: '1px solid var(--color-border)' }}>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            &copy; {year} Ram Yadav. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
            Made with <Heart size={11} style={{ color: 'var(--color-accent)' }} /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
