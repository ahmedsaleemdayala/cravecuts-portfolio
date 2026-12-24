import { useState } from 'react'
import Reel from './components/Reel.jsx'
import Slide from './components/Slide.jsx'
import Contact from './components/Contact.jsx'
import { Button, Icon, Logo } from './components/ui.jsx'
import { CONTACT, REELS, CATEGORIES, FEATURES, STEPS, PACKAGES, MONTHLY, ADDONS, FAQ, OFFER, OFFER_LIVE, offerPrice } from './data.js'

const YEAR = new Date().getFullYear()
const NAV = [['Work', '#work'], ['Packages', '#packages'], ['How it works', '#how'], ['FAQ', '#faq']]
const FIRST = 8 // reels shown before "Show all"

function SectionTitle({ title, children }) {
  return (
    <Slide className="mb-12 grid items-end gap-4 md:grid-cols-[1.3fr_1fr] md:gap-12">
      <h2 className="text-3xl leading-tight text-balance sm:text-5xl">{title}</h2>
      {children && <p className="max-w-md text-muted md:justify-self-end">{children}</p>}
    </Slide>
  )
}

function OfferBar() {
  if (!OFFER_LIVE) return null
  return (
    <a href="#packages" className="block bg-cream px-5 py-2.5 text-center text-sm text-ink transition hover:bg-brand">
      <strong>New Year offer:</strong> reels from ${Math.min(...Object.values(OFFER.prices))} for the first 3 clients, until {OFFER.endsLabel}. <span className="font-bold underline underline-offset-2">See prices</span>
    </a>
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

const HERO_REELS = [
  { slug: 'blaze-and-bun', brand: 'Blaze & Bun' },
  { slug: 'velvet-and-crumb', brand: 'Velvet & Crumb' },
  { slug: 'zaitoon-grill', brand: 'Zaitoon Grill' },
]
// Place in the fan, counted from the front reel: front, right, left.
const FAN = [
  'z-20',
  'z-10 translate-x-1/2 rotate-8 scale-[0.74] opacity-75 hover:opacity-100',
  'z-10 -translate-x-1/2 -rotate-8 scale-[0.74] opacity-75 hover:opacity-100',
]

function HeroReels() {
  const [front, setFront] = useState(0)
  const [picked, setPicked] = useState(false)
  return (
    <div className="relative mx-auto aspect-[9/16] w-[62%] max-w-[17rem]">
      {HERO_REELS.map((r, i) => {
        const place = (i - front + HERO_REELS.length) % HERO_REELS.length
        return (
          <div key={r.slug} className={`absolute inset-0 transition duration-500 ease-out motion-reduce:transition-none ${FAN[place]}`}>
            <Reel slug={r.slug} label={`${r.brand} concept reel`} eager={i === 0} active={place === 0} force={picked} className={place === 0 ? 'ring-4 ring-brand/80' : ''} />
            {place !== 0 && (
              <button
                onClick={() => { setFront(i); setPicked(true) }}
                aria-label={`Play ${r.brand} concept reel`}
                className="group absolute inset-0 cursor-pointer rounded-3xl focus-visible:outline-4 focus-visible:outline-brand"
              >
                <span className={`absolute top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink transition group-hover:bg-brand ${place === 1 ? 'left-3/4' : 'left-1/4'}`}>
                  <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
                </span>
              </button>
            )}
          </div>
        )
      })}
      <span className="absolute -bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full bg-cream px-4 py-1.5 text-xs font-bold whitespace-nowrap text-ink">
        Concept reels · sample work
      </span>
    </div>
  )
}

function Hero({ setCat }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-brand/30 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:gap-8 md:py-20">
        <div className="hero-in">
          <h1 className="text-[2.6rem] leading-[1.08] sm:text-6xl md:text-[2.7rem] lg:text-[3.6rem]">
            Food people <span className="text-brand">crave.</span><br />On every scroll.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-cream/85">
            Promo reels for restaurants and cafes. Your dishes, menu prices and offers on screen, cut to the beat. Ready for Instagram, TikTok and Shorts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact">Get a reel</Button>
            <Button href="#work" variant="ghost">See sample reels</Button>
          </div>
          <p className="mt-5 text-sm text-muted">
            Selling a product online? I make short AI product ads too.{' '}
            <a href="#work" onClick={() => setCat('Product ads')} className="font-bold whitespace-nowrap text-cream underline decoration-brand decoration-2 underline-offset-4 transition hover:text-brand">See the sample</a>
          </p>
          <dl className="mt-10 flex max-w-lg flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            {[[`$${PACKAGES[0].price}`, 'Starting price'], ['3–4 days', 'Single reel delivery'], ['EN + AR', 'On-screen text']].map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="text-sm text-muted">{l}</dt>
                <dd className="heading text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroReels />
      </div>
    </section>
  )
}

function StyleStrip() {
  const styles = REELS.map((r) => r.style)
  return (
    <div className="overflow-hidden bg-brand py-3 text-ink" aria-hidden="true">
      <div className="marquee flex w-max">
        {[0, 1].map((n) => (
          <div key={n} className="flex shrink-0 text-lg font-bold">
            {styles.map((s) => <span key={s} className="px-5 whitespace-nowrap">{s}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

function Work({ cat, setCat }) {
  const [all, setAll] = useState(false)
  const matches = cat === 'All' ? REELS : REELS.filter((r) => r.cat === cat)
  const shown = cat === 'All' && !all ? matches.slice(0, FIRST) : matches
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionTitle title="Pick a style that fits your brand">
        Concept reels made for fictional brands, to show what your place or product could look like. Tap the speaker for sound.
      </SectionTitle>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter reels by style">
        {['All', ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${cat === c ? 'border-brand bg-brand text-ink' : 'border-line text-cream/85 hover:border-brand hover:text-brand'}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((r) => (
          <figure key={r.slug} className="reveal group">
            <Reel slug={r.slug} label={`${r.brand} concept reel`} className="transition duration-300 group-hover:-translate-y-1.5 group-hover:ring-2 group-hover:ring-brand" />
            <figcaption className="mt-3 px-1">
              <span className="block font-bold">{r.style}</span>
              <span className="block truncate text-sm text-muted">{r.brand} · {r.city}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {shown.length < matches.length && (
        <div className="mt-10 text-center">
          <Button type="button" variant="ghost" onClick={() => setAll(true)}>Show all {matches.length} reels</Button>
        </div>
      )}
      <p className="mt-8 text-center text-sm text-muted">All brands above are fictional. Concept / sample work, not client projects.</p>
    </section>
  )
}

// Hook headline: one line, then the punchline in orange.
function Hook({ first, second, children }) {
  return (
    <Slide className="mb-14 max-w-3xl">
      <h2 className="text-4xl leading-tight sm:text-6xl">{first}<br /><span className="text-brand">{second}</span></h2>
      <p className="mt-5 max-w-lg text-lg text-cream/85">{children}</p>
    </Slide>
  )
}

function FeatureList({ items, flip }) {
  return (
    <div className="grid content-center gap-10 sm:grid-cols-3 lg:grid-cols-1 lg:gap-14">
      {items.map((f) => (
        <div key={f.title} className={`reveal flex flex-col items-start ${flip ? 'lg:items-end lg:text-right' : ''}`}>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-ink"><Icon name={f.icon} /></span>
          <h3 className="mt-4 text-xl font-bold">{f.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
        </div>
      ))}
    </div>
  )
}

function Features() {
  return (
    <section className="relative overflow-hidden border-y border-line/60 bg-card/40">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand/25 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Hook first="Make them hungry." second="Then show the price.">
          Every reel is built to sell the dish, from the first bite to the offer.
        </Hook>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_18rem_1fr] lg:gap-14">
          <div className="mx-auto w-full max-w-[16rem] lg:order-2 lg:max-w-none">
            <Reel slug="ember-and-slice" label="Ember & Slice concept reel" className="ring-4 ring-brand/80" />
            <p className="mt-3 text-center text-sm text-muted">Ember & Slice · concept reel</p>
          </div>
          <div className="lg:order-1"><FeatureList items={FEATURES.slice(0, 3)} flip /></div>
          <div className="lg:order-3"><FeatureList items={FEATURES.slice(3)} /></div>
        </div>
      </div>
    </section>
  )
}

// One burger, from a photo to a posted reel (frames of the Double Cheeseburger concept reel).
const Shot = ({ n, className = '' }) => (
  <img src={`/media/step-${n}.jpg`} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />
)
const STEP_ART = [
  <Shot key="send" n={5} />,
  <div key="plan" className="grid h-full grid-cols-2 gap-1.5 p-1.5">
    {[1, 2, 3, 4].map((n) => <div key={n} className="min-h-0 overflow-hidden rounded-lg"><Shot n={n} className="object-bottom" /></div>)}
  </div>,
  <div key="draft" className="relative h-full">
    <Shot n={3} />
    <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink">
      <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-current"><path d="M7 4v16l13-8z" /></svg>
    </span>
  </div>,
  <div key="final" className="relative h-full">
    <Shot n={6} />
    <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5">
      {['Instagram', 'TikTok', 'Shorts'].map((p) => <span key={p} className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-ink">{p}</span>)}
    </div>
  </div>,
]

function How() {
  return (
    <section id="how" className="overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Hook first="You send photos." second="I send back a reel.">
          Four steps. No filming day, and your kitchen stays open.
        </Hook>
        <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Slide as="li" key={s.title} delay={i * 220}>
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-card ring-1 ring-line" aria-hidden="true">{STEP_ART[i]}</div>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-ink">{i + 1}</span>
                <h3 className="heading text-2xl">{s.title}</h3>
                <span className="h-0.5 flex-1 bg-brand/50" aria-hidden="true" />
              </div>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </Slide>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Packages({ setPkg }) {
  return (
    <section id="packages" className="overflow-hidden border-y border-line/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionTitle title="Simple, fixed prices">
          Order on Fiverr, Upwork or directly (Payoneer: 50% upfront, 50% on delivery). Prices in USD.
        </SectionTitle>
        {OFFER_LIVE && (
          <p className="mb-10 rounded-2xl border border-brand/60 p-5">
            <strong className="text-brand">New Year offer</strong> for the first 3 clients who order directly with me (contact form, WhatsApp or DM), until {OFFER.endsLabel}. In return: an honest review and permission to show your reel as my work.
          </p>
        )}
        <div className="grid items-start gap-6 md:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Slide
              key={p.tier}
              delay={i * 220}
              className={`relative rounded-3xl bg-ink p-8 ${p.popular ? 'border-2 border-brand md:-mt-4 md:pb-12' : 'border border-line/70'}`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-bold text-ink">RECOMMENDED</span>
              )}
              <p className="text-sm font-bold tracking-[0.2em] text-brand uppercase">{p.tier}</p>
              {offerPrice(p.tier) ? (
                <p className="mt-3 heading text-5xl">${offerPrice(p.tier)} <s className="text-2xl font-normal text-muted"><span className="sr-only">normal price </span>${p.price}</s></p>
              ) : (
                <p className="mt-3 heading text-5xl">${p.price}</p>
              )}
              <p className="mt-1 text-muted">{p.name}</p>
              <ul className="mt-6 space-y-3 border-t border-line/70 pt-6 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />{it}</li>
                ))}
              </ul>
              <a
                href="#contact-form"
                onClick={() => setPkg(p.tier)}
                className={`mt-8 block rounded-full py-3 text-center font-bold transition ${p.popular ? 'bg-brand text-ink hover:bg-cream' : 'border border-line hover:border-brand hover:text-brand'}`}
              >
                Choose {p.tier}
              </a>
            </Slide>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-line/70 bg-ink p-8">
            <p className="text-sm font-bold tracking-[0.2em] text-brand uppercase">Monthly</p>
            <p className="mt-3 heading text-5xl">${MONTHLY.price}<span className="text-base font-normal tracking-normal text-muted"> / month</span></p>
            <p className="mt-3 text-sm text-muted">{MONTHLY.body}</p>
            <Button href="#contact-form" variant="ghost" className="mt-6" onClick={() => setPkg('Monthly')}>Choose Monthly</Button>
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
      <SectionTitle title="Good questions" />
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
      className="group fixed right-0.5 top-1/2 z-50 flex -translate-y-1/2 items-center gap-2 rounded-full bg-[#25D366] p-2.5 sm:p-3 text-white shadow-lg shadow-black/40 ring-1 ring-white/20 transition hover:scale-105 hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:right-5"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current sm:h-7 sm:w-7" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29.04 23.18 29.04 16S23.2 3 16.04 3Zm0 23.65c-1.97 0-3.9-.53-5.58-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.63 4.77 10.63 10.63 0 5.87-4.77 10.65-10.63 10.65Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.21-.18-.32-.02-.5.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.67.77.25 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.14-.29-.22-.61-.38Z"/>
      </svg>
      <span className="hidden pr-1 text-sm font-bold sm:group-hover:inline">WhatsApp</span>
    </a>
  )
}

export default function App() {
  const [pkg, setPkg] = useState('Not sure yet') // package picked in Packages, preselected in the contact form
  const [cat, setCat] = useState('All') // reel filter in Work, also set by the product-ad link in Hero
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-brand focus:px-3 focus:py-2 focus:text-ink">Skip to work</a>
      <OfferBar />
      <Header />
      <main>
        <Hero setCat={setCat} />
        <StyleStrip />
        <Work cat={cat} setCat={setCat} />
        <Features />
        <How />
        <Packages setPkg={setPkg} />
        <Faq />
        <Contact pkg={pkg} setPkg={setPkg} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
