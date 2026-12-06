import { motion } from 'framer-motion'
import { Clock, Github, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import { lazy, Suspense, useEffect, useId, useState } from 'react'
import { services } from '../data/content'
import { Magnetic } from '../components/Magnetic'
import { springSnappy } from '../lib/motion'

const ContactScene = lazy(() => import('../components/three/ContactScene').then((m) => ({ default: m.ContactScene })))

const office = [
  { icon: MapPin, title: 'Address', lines: ['120 Finsbury Pavement', 'London EC2A 1RQ', 'United Kingdom'] },
  { icon: Phone, title: 'Phone', lines: ['+44 20 7946 0123'] },
  { icon: Mail, title: 'Email', lines: ['hello@ecomtherepy.example'] },
  { icon: Clock, title: 'Hours', lines: ['Mon–Fri: 9:00–18:00 GMT', 'Emergency: by retainer'] },
]

export function ContactPage() {
  const uid = useId()
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
  const [values, setValues] = useState({ name: '', email: '', company: '', interest: '', message: '' })

  useEffect(() => {
    document.title = 'Contact Us | ecom therepy'
  }, [])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    // TODO: replace with your real API endpoint or email service (e.g. Resend, EmailJS, Formspree)
    window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <div className="relative overflow-hidden bg-black px-4 py-20 sm:px-6 lg:px-8">
      <Suspense fallback={null}>
        <ContactScene />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={springSnappy}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">Get in touch</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-6xl">Let&apos;s engineer the next chapter</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-400">
            Tell us about your project and we&apos;ll be in touch within one business day. All enquiries are treated with full confidentiality.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, ...springSnappy }}
            onSubmit={onSubmit}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-card backdrop-blur-2xl"
          >
            {(['name', 'email', 'company'] as const).map((field) => (
              <label key={field} className="relative mt-6 block first:mt-0">
                <span
                  className={`pointer-events-none absolute left-4 transition-all ${
                    values[field] ? 'top-2 text-[11px] text-neutral-300' : 'top-4 text-sm text-slate-500'
                  }`}
                >
                  {field === 'name' ? 'Name' : field === 'email' ? 'Email' : 'Company'}
                </span>
                <input
                  id={`${uid}-${field}`}
                  name={field}
                  value={values[field]}
                  onChange={(e) => setValues((v) => ({ ...v, [field]: e.target.value }))}
                  className="peer w-full rounded-2xl border border-white/10 bg-neutral-950/80 px-4 pb-3 pt-8 text-white outline-none ring-0 transition focus:border-white/40 focus:shadow-[0_0_0_1px_rgba(255,255,255,0.2)]"
                  required={field !== 'company'}
                  style={{ transform: 'translateZ(0)' }}
                />
              </label>
            ))}

            <label className="relative mt-6 block">
              <span className={`pointer-events-none absolute left-4 transition-all ${values.interest ? 'top-2 text-[11px] text-neutral-300' : 'top-4 text-sm text-slate-500'}`}>
                Service interest
              </span>
              <select
                name="interest"
                value={values.interest}
                onChange={(e) => setValues((v) => ({ ...v, interest: e.target.value }))}
                className="peer w-full appearance-none rounded-2xl border border-white/10 bg-neutral-950/80 px-4 pb-3 pt-8 text-white outline-none transition focus:border-white/40 focus:shadow-[0_0_0_1px_rgba(255,255,255,0.2)]"
                required
              >
                <option value="" disabled>
                  Select
                </option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
                <option value="other">Other</option>
              </select>
            </label>

            <label className="relative mt-6 block">
              <span className={`pointer-events-none absolute left-4 transition-all ${values.message ? 'top-2 text-[11px] text-neutral-300' : 'top-4 text-sm text-slate-500'}`}>
                Message
              </span>
              <textarea
                name="message"
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                required
                rows={5}
                className="peer w-full resize-y rounded-2xl border border-white/10 bg-neutral-950/80 px-4 pb-3 pt-8 text-white outline-none transition focus:border-white/40 focus:shadow-[0_0_0_1px_rgba(255,255,255,0.2)]"
              />
            </label>

            <Magnetic strength={0.22} className="mt-8 inline-flex w-full sm:w-auto">
              <motion.button
                type="submit"
                disabled={status === 'loading' || status === 'done'}
                data-cursor="pointer"
                className="relative w-full overflow-hidden rounded-2xl bg-white px-8 py-3.5 text-sm font-semibold text-black sm:w-auto disabled:opacity-60"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {status === 'idle' && 'Submit inquiry'}
                {status === 'loading' && (
                  <span className="inline-flex items-center gap-2">
                    <motion.span className="h-4 w-4 rounded-full border-2 border-black/20 border-t-black" animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }} />
                    Sending…
                  </span>
                )}
                {status === 'done' && (
                  <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-2">
                    ✓ Received
                  </motion.span>
                )}
              </motion.button>
            </Magnetic>
          </motion.form>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {office.map((o, i) => (
                <motion.div
                  key={o.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, ...springSnappy }}
                  whileHover={{ rotateX: 6, rotateY: -5, scale: 1.01 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-card backdrop-blur-xl"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <o.icon className="h-6 w-6 text-neutral-300" strokeWidth={1.35} />
                  <p className="mt-3 text-sm font-semibold text-white">{o.title}</p>
                  {o.lines.map((line) => (
                    <p key={line} className="mt-1 text-sm text-slate-400">
                      {line}
                    </p>
                  ))}
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...springSnappy }} className="overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950/80 shadow-card">
              <div className="aspect-[16/9] w-full">
                <iframe
                  title="Map"
                  className="h-full w-full border-0 grayscale invert-[0.08] contrast-125"
                  loading="lazy"
                  src="https://maps.google.com/maps?q=51.5204,-0.0875&z=14&output=embed"
                />
              </div>
              <p className="border-t border-white/5 px-4 py-3 text-xs text-slate-500">Dark-styled embed placeholder — swap with your verified Google Maps iframe.</p>
            </motion.div>

            <div className="flex flex-wrap gap-3">
              {[Linkedin, Twitter, Github].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href={idx === 0 ? 'https://linkedin.com' : idx === 1 ? 'https://twitter.com' : 'https://github.com'}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="pointer"
                  className="rounded-xl border border-white/10 p-3 text-slate-300"
                  whileHover={{ rotateX: 16, rotateY: -16, scale: 1.06 }}
                  transition={springSnappy}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.35} />
                </motion.a>
              ))}
            </div>

            <p className="text-sm text-slate-500">
              Prefer email?{' '}
              <a href="mailto:hello@ecomtherepy.co" className="font-semibold text-neutral-300 hover:text-white">
                hello@ecomtherepy.co
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
