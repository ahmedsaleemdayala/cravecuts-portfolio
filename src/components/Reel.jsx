import { useEffect, useRef, useState } from 'react'

// A 9:16 reel that autoplays muted while on screen; tap to toggle sound.
// active=false keeps it paused on its first frame. force plays it even with reduced motion (the visitor asked for it).
export default function Reel({ slug, label, className = '', eager = false, active = true, force = false }) {
  const ref = useRef(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const v = ref.current
    if (!v || !active) return
    v.currentTime = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (!reduce || force)) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.35 })
    io.observe(v)
    return () => {
      io.disconnect()
      v.pause()
      v.muted = true
      setMuted(true)
    }
  }, [active, force])

  const toggle = () => {
    const v = ref.current
    v.muted = !v.muted
    setMuted(v.muted)
    if (v.paused) v.play().catch(() => {})
  }

  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-3xl bg-card shadow-2xl shadow-black/50 ${className}`}>
      <video
        ref={ref}
        src={`/media/${slug}.mp4`}
        poster={`/media/${slug}.jpg`}
        muted
        loop
        playsInline
        preload={eager ? 'auto' : 'none'}
        className="h-full w-full object-cover"
        aria-label={label}
      />
      {active && <button
        onClick={toggle}
        className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
        aria-label={muted ? `Unmute ${label}` : `Mute ${label}`}
      >
        {muted ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="m23 9-6 6M17 9l6 6" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
        )}
      </button>}
    </div>
  )
}
