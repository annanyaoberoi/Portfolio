import { useRef, useState } from 'react'
import HUDPanel from '../components/HUDPanel'
import SectionHeading from '../components/SectionHeading'
import FormField from '../components/FormField'
import DecryptText from '../components/DecryptText'
import { useToast } from '../components/AchievementToast'
import { useReducedMotion } from '../hooks/useMotionPrefs'
import { profile } from '../data/profile'
import { submitContact } from '../data/contact'

const GLYPHS = '!<>-_\\/[]{}=+*^?#$%&01'
const IDLE_LABEL = 'SEND SECURE MESSAGE →'

function validate({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'HANDLE REQUIRED'
  if (!email.trim()) errors.email = 'RETURN ADDRESS REQUIRED'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'INVALID ADDRESS FORMAT'
  if (!message.trim()) errors.message = 'EMPTY PAYLOAD'
  else if (message.trim().length < 10) errors.message = 'PAYLOAD TOO SHORT (MIN 10 CHARS)'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [label, setLabel] = useState(IDLE_LABEL)
  const busy = useRef(false)
  const toast = useToast()
  const reduced = useReducedMotion()

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined })
  }

  // Button text scrambles through glyphs (~400ms "encrypting…") before submit.
  const scrambleThenSend = async () => {
    if (busy.current) return
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    busy.current = true
    if (!reduced) {
      const start = performance.now()
      await new Promise((resolve) => {
        const tick = (now) => {
          const progress = (now - start) / 400
          if (progress >= 1) return resolve()
          const tail = Array.from({ length: IDLE_LABEL.length - 11 }, () =>
            GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          ).join('')
          setLabel(`ENCRYPTING ${tail}`)
          requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
    }
    await submitContact(form)
    setLabel(IDLE_LABEL)
    toast('Message Sent — Encrypted in Transit')
    setForm({ name: '', email: '', message: '' })
    busy.current = false
  }

  return (
    <main className="mx-auto max-w-[760px] px-6 pt-12 pb-24 md:px-10 md:pt-18">
      <div className="mb-10">
        <SectionHeading
          center
          kicker="SECURE UPLINK"
          decrypt={<DecryptText text="Open an encrypted channel" />}
          subtitle="Recruiting, internships, or collabs — I reply within 24h."
        />
      </div>

      <HUDPanel inset className="flex flex-col gap-5 border-neon/30 p-6 md:p-10">
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault()
            scrambleThenSend()
          }}
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              label="HANDLE (NAME)"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Jane Doe"
              error={errors.name}
            />
            <FormField
              label="RETURN ADDRESS (EMAIL)"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="jane@company.com"
              error={errors.email}
            />
          </div>
          <FormField
            label="PAYLOAD (MESSAGE)"
            name="message"
            rows={5}
            value={form.message}
            onChange={onChange}
            placeholder="What are we building?"
            error={errors.message}
          />
          <button
            type="submit"
            className="ease-game cursor-pointer rounded-[3px] border-none bg-neon p-4 font-display text-base font-bold tracking-[3px] whitespace-pre text-void transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(61,245,140,0.35)] active:translate-y-0"
          >
            {label}
          </button>
          <div className="text-center font-mono text-[11px] tracking-[1px] text-dimmest">
            TRANSMISSION ROUTED VIA YOUR MAIL CLIENT · RESPONSE TIME &lt; 24H
          </div>
        </form>
      </HUDPanel>

      <div className="mt-8 flex flex-wrap justify-center gap-7 font-mono text-[13px]">
        <a
          href={`mailto:${profile.email}`}
          className="text-neon no-underline transition-all hover:[text-shadow:0_0_10px_rgba(61,245,140,0.7)]"
        >
          {profile.email}
        </a>
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="text-muted no-underline transition-colors hover:text-neon"
          >
            {s.label} ↗
          </a>
        ))}
      </div>
    </main>
  )
}
