import { useState } from 'react'
import Reel from './components/Reel.jsx'
import { CONTACT, REELS, FEATURES, STEPS, PACKAGES, MONTHLY, ADDONS, FAQ } from './data.js'

const YEAR = new Date().getFullYear()
const NAV = [['Work', '#work'], ['Packages', '#packages'], ['How it works', '#how'], ['FAQ', '#faq']]
const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Reel for my restaurant')}`

function Logo({ size = 'h-10 w-10' }) {
  return (
    <span className={`${size} inline-flex items-center justify-center rounded-full border-2 border-brand font-display text-cream`}>
      CC
    </span>
  )
}

function Button({ href, children, variant = 'solid', ...rest }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
  const styles = variant === 'solid'
    ? 'bg-brand text-ink hover:bg-cream'
    : 'border border-cream/30 text-cream hover:border-brand hover:text-brand'
  return <a href={href} className={`${base} ${styles}`} {...rest}>{children}</a>
}

function SectionTitle({ kicker, title, children }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-bold tracking-[0.2em] text-brand uppercase">{kicker}</p>
      <h2 className="font-display text-4xl leading-tight uppercase sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-muted">{children}</p>}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-3 font-bold tracking-wide">
          <Logo /> CRAVE CUTS
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map(([l, h]) => <a key={h} href={h} className="text-sm text-muted transition hover:text-cream">{l}</a>)}
          <Button href="#contact">Get a reel</Button>
        </nav>
        <button
          className="rounded-lg p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-line/60 px-5 py-4 md:hidden" aria-label="Mobile">
          {[...NAV, ['Contact', '#contact']].map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 hover:bg-card">{l}</a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-brand/25 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
        <div>
          <p className="mb-4 text-sm font-bold tracking-[0.2em] text-brand uppercase">Promo reels for restaurants & cafes</p>
          <h1 className="font-display text-6xl leading-[0.95] uppercase sm:text-7xl lg:text-8xl">
            Food people <span className="text-brand">crave.</span><br />On every scroll.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-cream/85">
            Short 9:16 reels with your dishes, menu prices and offers on screen, cut to the beat. Ready for Instagram, TikTok and Shorts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#work">See sample reels</Button>
            <Button href="#packages" variant="ghost">Packages from $45</Button>
          </div>
          <p className="mt-8 text-sm text-muted">Gulf · UK · USA</p>
        </div>
        <div className="relative mx-auto w-full max-w-[19rem]">
          <Reel slug="blaze-and-bun" label="Blaze & Bun concept reel" eager className="ring-4 ring-brand/80" />
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-cream px-4 py-1.5 text-xs font-bold whitespace-nowrap text-ink">
            Concept reel · sample work
          </span>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle kicker="Sample work" title="Thirteen styles, one formula">
        Concept reels made for fictional brands, to show what your place could look like. Tap the speaker for sound.
      </SectionTitle>
      {/* flex-wrap + justify-center so an odd last reel sits centred instead of alone on the left */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {REELS.map((r, i) => (
          <figure key={r.slug} className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]">
            <Reel slug={r.slug} label={`${r.brand} concept reel`} />
            <figcaption className="mt-3 px-1">
              <span className="block font-bold"><span className="text-brand">{String(i + 1).padStart(2, '0')}</span> {r.style}</span>
              <span className="block truncate text-xs text-muted">{r.brand} · {r.city}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 text-center text-xs text-muted">All brands above are fictional. Concept / sample work, not client projects.</p>
    </section>
  )
}

function Features() {
  return (
    <section className="border-y border-line/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle kicker="What you get" title="Built to sell the dish" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-3xl border border-line/70 bg-ink p-7">
              <span className="mb-5 block h-1.5 w-10 rounded-full bg-brand" />
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function How() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle kicker="How it works" title="Four steps, no filming day" />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-3xl bg-card p-7">
            <span className="font-display text-6xl text-brand">{i + 1}</span>
            <h3 className="mt-3 font-display text-2xl uppercase">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Packages() {
  return (
    <section id="packages" className="border-y border-line/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle kicker="Packages" title="Simple, fixed prices">
          Order on Fiverr, Upwork or directly (Payoneer: 50% upfront, 50% on delivery). Prices in USD.
        </SectionTitle>
        <div className="grid items-start gap-6 md:grid-cols-3">
          {PACKAGES.map((p) => (
            <div
              key={p.tier}
              className={`relative rounded-3xl bg-ink p-8 ${p.popular ? 'border-2 border-brand md:-mt-4 md:pb-12' : 'border border-line/70'}`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-bold text-ink">MOST POPULAR</span>
              )}
              <p className="text-sm font-bold tracking-[0.2em] text-brand uppercase">{p.tier}</p>
              <p className="mt-3 font-display text-6xl">${p.price}</p>
              <p className="mt-1 text-muted">{p.name}</p>
              <ul className="mt-6 space-y-3 border-t border-line/70 pt-6 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />{it}</li>
                ))}
              </ul>
              <a
                href={`${mail}&body=${encodeURIComponent(`Hi Ahmed, I'm interested in the ${p.tier} package for my restaurant.`)}`}
                className={`mt-8 block rounded-full py-3 text-center font-bold transition ${p.popular ? 'bg-brand text-ink hover:bg-cream' : 'border border-line hover:border-brand hover:text-brand'}`}
              >
                Choose {p.tier}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-line/70 bg-ink p-8">
            <p className="text-sm font-bold tracking-[0.2em] text-brand uppercase">Monthly</p>
            <p className="mt-3 font-display text-5xl">${MONTHLY.price}<span className="font-sans text-base text-muted"> / month</span></p>
            <p className="mt-3 text-sm text-muted">{MONTHLY.body}</p>
          </div>
          <div className="rounded-3xl border border-line/70 bg-ink p-8">
            <p className="text-sm font-bold tracking-[0.2em] text-brand uppercase">Add-ons</p>
            <ul className="mt-4 divide-y divide-line/70 text-sm">
              {ADDONS.map(([n, p]) => (
                <li key={n} className="flex justify-between py-2.5"><span>{n}</span><span className="font-bold">{p}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
      <SectionTitle kicker="FAQ" title="Good questions" />
      <div className="space-y-3">
        {FAQ.map((f) => (
          <details key={f.q} className="group rounded-2xl bg-card px-6 py-5 open:ring-1 open:ring-brand/60">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
              {f.q}
              <span className="text-2xl leading-none text-brand transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  // mailto does nothing on PCs without a mail app, so also copy the address and say so.
  const copyEmail = () => {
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
    <section id="contact" className="relative overflow-hidden border-t border-line/60">
      <div className="pointer-events-none absolute -bottom-52 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[140px]" />
      <div className="relative mx-auto max-w-3xl px-5 py-24 text-center">
        <Logo size="h-20 w-20 text-3xl" />
        <h2 className="mt-8 font-display text-5xl uppercase sm:text-6xl">Want one for <span className="text-brand">your place?</span></h2>
        <p className="mx-auto mt-5 max-w-xl text-cream/85">
          Tell me your restaurant name, city and the dishes you want to push. I'll reply with a plan and the right package.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={mail} onClick={copyEmail}>Email {CONTACT.email}</Button>
          <Button href={CONTACT.instagram} variant="ghost" target="_blank" rel="noopener">DM "REEL" on Instagram</Button>
          {CONTACT.whatsapp && <Button href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.whatsappText)}`} variant="ghost" target="_blank" rel="noopener">WhatsApp</Button>}
          {CONTACT.fiverr && <Button href={CONTACT.fiverr} variant="ghost" target="_blank" rel="noopener">Order on Fiverr</Button>}
          {CONTACT.upwork && <Button href={CONTACT.upwork} variant="ghost" target="_blank" rel="noopener">Hire on Upwork</Button>}
        </div>
        <p className="mt-5 text-sm text-cream/70" aria-live="polite">
          {copied
            ? <span className="font-bold text-brand">Email address copied. Paste it into Gmail, Outlook or any mail app.</span>
            : <>Or write to <span className="select-all font-bold text-cream">{CONTACT.email}</span> from any mail app.</>}
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs text-muted sm:flex-row">
        <p>© {YEAR} Crave Cuts by Ahmed · Promo reels for restaurants & cafes</p>
        <p>Sample reels are concept work for fictional brands.</p>
      </div>
    </footer>
  )
}

function WhatsAppButton() {
  if (!CONTACT.whatsapp) return null
  const href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.whatsappText)}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed right-3 top-1/2 z-50 flex -translate-y-1/2 items-center gap-2 rounded-full bg-[#25D366] p-3 text-white shadow-lg shadow-black/40 ring-1 ring-white/20 transition hover:scale-105 hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:right-5"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29.04 23.18 29.04 16S23.2 3 16.04 3Zm0 23.65c-1.97 0-3.9-.53-5.58-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.63 4.77 10.63 10.63 0 5.87-4.77 10.65-10.63 10.65Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.21-.18-.32-.02-.5.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.67.77.25 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.14-.29-.22-.61-.38Z"/>
      </svg>
      <span className="hidden pr-1 text-sm font-bold sm:group-hover:inline">WhatsApp</span>
    </a>
  )
}

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-brand focus:px-3 focus:py-2 focus:text-ink">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Features />
        <How />
        <Packages />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
