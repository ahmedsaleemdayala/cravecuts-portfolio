import { useState } from 'react'
import { CONTACT, PACKAGES, OFFER, OFFER_LIVE } from '../data.js'
import { Button } from './ui.jsx'

const FIELD = 'mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-base font-normal text-cream placeholder:text-muted/70 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40'

function Field({ label, optional, children }) {
  return (
    <label className="block text-sm font-bold">
      {label}{optional && <span className="font-normal text-muted"> (optional)</span>}
      {children}
    </label>
  )
}

const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

function ContactForm({ pkg, setPkg }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [fallback, setFallback] = useState('') // typed message, reused for the WhatsApp link if sending fails

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (OFFER_LIVE && data.get('package') === OFFER.tier) data.set('package', `${OFFER.tier}, New Year offer $${OFFER.price}`)
    setFallback(`Hi Ahmed, I'm ${data.get('name')} from ${data.get('restaurant')}. Package: ${data.get('package')}. ${data.get('message')}`)
    data.append('access_key', CONTACT.web3formsKey)
    data.append('subject', `New reel enquiry: ${data.get('restaurant')}`)
    data.append('from_name', 'Crave Cuts website')
    setStatus('sending')
    try {
      if (!CONTACT.web3formsKey) throw new Error('CONTACT.web3formsKey is empty in src/data.js')
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(20000),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.body?.message || json.message || `HTTP ${res.status}`)
      form.reset()
      setPkg('Not sure yet')
      setStatus('sent')
    } catch (err) {
      console.error('Contact form:', err)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" ref={(el) => el?.scrollIntoView({ block: 'center' })} className="flex min-h-96 flex-col items-center justify-center rounded-3xl border border-brand/60 bg-card p-8 text-center">
        <svg viewBox="0 0 24 24" className="h-16 w-16 text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m7.5 12.5 3 3 6-6.5" /></svg>
        <h3 className="mt-5 heading text-3xl">Message sent</h3>
        <p className="mt-3 max-w-sm text-cream/85">Thank you. I'll reply to your email with a plan and the right package.</p>
        <Button type="button" variant="ghost" className="mt-6" onClick={() => setStatus('idle')}>Send another message</Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line/70 bg-card p-6 shadow-2xl shadow-black/40 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name"><input name="name" required maxLength={100} autoComplete="name" className={FIELD} /></Field>
        <Field label="Email"><input name="email" type="email" required maxLength={150} autoComplete="email" className={FIELD} /></Field>
        <Field label="Restaurant and city"><input name="restaurant" required maxLength={150} placeholder="e.g. Your Cafe, Dubai" className={FIELD} /></Field>
        <Field label="Instagram or website" optional><input name="instagram_or_website" maxLength={200} className={FIELD} /></Field>
      </div>
      <div className="mt-5 space-y-5">
        <Field label="Package">
          <select name="package" value={pkg} onChange={(e) => setPkg(e.target.value)} className={FIELD}>
            <option value="Not sure yet">Not sure yet</option>
            {PACKAGES.map((p) => <option key={p.tier} value={p.tier}>{p.tier}: {p.name}, {OFFER_LIVE && p.tier === OFFER.tier ? `$${OFFER.price} (New Year offer)` : `$${p.price}`}</option>)}
            <option value="Monthly">Monthly</option>
          </select>
        </Field>
        <Field label="What should the reel show?">
          <textarea name="message" required rows={4} maxLength={2000} placeholder="Dishes, prices, any offer you want to push" className={FIELD} />
        </Field>
      </div>
      {/* Honeypot: people never see it, simple bots tick it */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
      <Button type="submit" disabled={status === 'sending'} className="mt-6 w-full">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </Button>
      {status === 'error' && (
        <p role="alert" className="mt-4 rounded-xl border border-brand/60 p-4 text-sm">
          Your message did not go through. Please try again, or{' '}
          <a href={waLink(fallback)} target="_blank" rel="noopener" className="font-bold text-brand underline">send it on WhatsApp</a>
          {' '}or to <span className="font-bold break-all select-all">{CONTACT.email}</span>.
        </p>
      )}
      <p className="mt-4 text-center text-xs text-muted">Your details are only used to reply to you.</p>
    </form>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  // mailto does nothing on PCs without a mail app, so also copy the address and say so.
  const copy = () => {
    let ok = false
    try { // sync copy works inside the click on every browser
      const t = document.createElement('textarea')
      t.value = CONTACT.email
      t.setAttribute('readonly', '')
      t.style.position = 'fixed'; t.style.opacity = '0'
      document.body.appendChild(t); t.select()
      ok = document.execCommand('copy')
      t.remove()
    } catch { /* ignore */ }
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 5000) }
    if (ok) done()
    else navigator.clipboard?.writeText(CONTACT.email).then(done).catch(() => {})
  }
  return (
    <p className="mt-8" aria-live="polite">
      <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Reel for my restaurant')}`} onClick={copy} className="font-bold break-all underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">{CONTACT.email}</a>
      {copied && <span className="mt-2 block text-sm text-brand">Address copied. Paste it into any mail app.</span>}
    </p>
  )
}

export default function Contact({ pkg, setPkg }) {
  const links = [
    CONTACT.whatsapp && ['WhatsApp', waLink(CONTACT.whatsappText)],
    ['DM "REEL" on Instagram', CONTACT.instagram],
    CONTACT.fiverr && ['Order on Fiverr', CONTACT.fiverr],
    CONTACT.upwork && ['Hire on Upwork', CONTACT.upwork],
  ].filter(Boolean)
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line/60">
      <div className="pointer-events-none absolute -bottom-52 left-0 h-[30rem] w-[50rem] rounded-full bg-brand/25 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.15fr] md:py-28">
        <div>
          <h2 className="text-4xl leading-tight sm:text-5xl">Want one for <span className="text-brand">your place?</span></h2>
          <p className="mt-6 max-w-md text-lg text-cream/85">
            Tell me your restaurant, city and the dishes you want to push. I'll reply with a plan and the right package.
          </p>
          <CopyEmail />
          <ul className="mt-8 max-w-md divide-y divide-line border-y border-line">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener" className="group flex items-center justify-between py-4 font-bold transition hover:text-brand">
                  {label}<span aria-hidden="true" className="text-brand transition group-hover:translate-x-1">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div id="contact-form"><ContactForm pkg={pkg} setPkg={setPkg} /></div>
      </div>
    </section>
  )
}
