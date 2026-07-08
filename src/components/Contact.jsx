import { useState } from 'react'
import Section from './Section'
import { profile } from '../data/profile'
import { submitContact } from '../data/contact'

/* Terminal-styled, not terminal-simulated: a real form with prompt-style
   labels under a headline that fills the row. */
const FIELDS = [
  { name: 'name', label: '> your_name:', type: 'text', autoComplete: 'name' },
  { name: 'email', label: '> reply_to:', type: 'email', autoComplete: 'email' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const { ok } = await submitContact(data)
    if (ok) setSent(true)
  }

  const inputClass =
    'w-full border border-line bg-bg1 px-4 py-3 font-mono text-sm text-hi placeholder:text-lo/50 transition-colors duration-150'

  return (
    <Section id="contact" index="05" label="CONTACT — CLOSE THE SESSION" title="Open a channel">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <form onSubmit={onSubmit} className="reveal-item space-y-5" style={{ '--i': 1 }}>
          {FIELDS.map((f) => (
            <div key={f.name}>
              <label
                htmlFor={`contact-${f.name}`}
                className="mb-2 block font-mono text-xs text-accent"
              >
                {f.label}
              </label>
              <input
                id={`contact-${f.name}`}
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                required
                className={inputClass}
              />
            </div>
          ))}
          <div>
            <label htmlFor="contact-message" className="mb-2 block font-mono text-xs text-accent">
              {'> message:'}
            </label>
            <textarea id="contact-message" name="message" rows="5" required className={inputClass} />
          </div>
          <button
            type="submit"
            className={`border px-8 py-3 font-mono text-xs font-medium tracking-[0.15em] transition-colors duration-150 ${
              sent
                ? 'border-ok/60 bg-ok/10 text-ok'
                : 'border-accent bg-accent/10 text-accent hover:bg-accent hover:text-bg0'
            }`}
          >
            {sent ? 'TRANSMITTED ✓' : 'SEND →'}
          </button>
        </form>

        <aside className="reveal-item self-start font-mono text-sm" style={{ '--i': 2 }}>
          <p className="text-xs tracking-[0.2em] text-lo">DIRECT CHANNELS</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
                {profile.email}
              </a>
            </li>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lo transition-colors duration-150 hover:text-hi"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-lo/70">
            Based in {profile.location}. Open to security, ML, and data engineering internships.
          </p>
        </aside>
      </div>
    </Section>
  )
}
