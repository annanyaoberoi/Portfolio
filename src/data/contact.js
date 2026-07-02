import { profile } from './profile'

/**
 * Contact form submit handler — PLACEHOLDER.
 *
 * Default behavior: opens the visitor's mail client with a prefilled message
 * (mailto fallback). To wire a real backend or email service (Formspree,
 * EmailJS, your own API), replace the body of this function and return a
 * promise that resolves on success.
 */
export async function submitContact({ name, email, message }) {
  const subject = encodeURIComponent(`[AO.SEC] Secure uplink from ${name}`)
  const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  return { ok: true }
}
