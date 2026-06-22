import { useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'yram75219@gmail.com', href: 'mailto:yram75219@gmail.com' },
  { icon: MapPin, label: 'Location', value: 'Kathmandu, Nepal' },
  { icon: LinkedinIcon, label: 'LinkedIn', value: '/in/ram-yadav-a04963262/', href: 'https://www.linkedin.com/in/ram-yadav-a04963262/' },
  { icon: GithubIcon, label: 'GitHub', value: '/CodeWithRam3', href: 'https://github.com/CodeWithRam3' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.id]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus('idle')

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <p className="section-label mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-text-heading)' }}>
            Get in Touch
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 space-y-4"
          >
            {contactInfo.map((item) => {
              const Icon = item.icon
              const content = (
                <div className="flex items-center gap-3 p-4 rounded-xl card-hover" style={{ border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8b5cf6]/20 to-[#6366f1]/20 flex items-center justify-center shrink-0">
                    <Icon size={18} style={{ color: 'var(--color-accent-light)' }} />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--color-text)' }}>{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-sm font-medium transition-colors" style={{ color: 'var(--color-text-heading)' }}>
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium" style={{ color: 'var(--color-text-heading)' }}>{item.value}</p>
                    )}
                  </div>
                </div>
              )
              return item.href ? <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block no-underline">{content}</a> : <div key={item.label}>{content}</div>
            })}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 rounded-xl p-6"
            style={{ border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }}
            onSubmit={handleSubmit}
          >
            <div className="grid gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium mb-1.5" style={{ color: 'var(--color-text)' }}>Name</label>
                  <input
                    type="text"
                    id="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 text-sm rounded-lg transition-colors"
                    style={{
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--color-text-heading)',
                    }}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium mb-1.5" style={{ color: 'var(--color-text)' }}>Email</label>
                  <input
                    type="email"
                    id="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 text-sm rounded-lg transition-colors"
                    style={{
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--color-text-heading)',
                    }}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs font-medium mb-1.5" style={{ color: 'var(--color-text)' }}>Subject</label>
                <input
                  type="text"
                  id="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2.5 text-sm rounded-lg transition-colors"
                  style={{
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--color-text-heading)',
                  }}
                  placeholder="What's this about?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-medium mb-1.5" style={{ color: 'var(--color-text)' }}>Message</label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2.5 text-sm rounded-lg transition-colors resize-none"
                  style={{
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--color-text-heading)',
                  }}
                  placeholder="Your message..."
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-2 text-sm px-4 py-3 rounded-lg" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  <CheckCircle size={16} />
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2 text-sm px-4 py-3 rounded-lg" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <AlertCircle size={16} />
                  Something went wrong. Please try again or email me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] text-white text-sm font-medium rounded-xl hover:shadow-lg transition-all duration-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>Sending...</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
