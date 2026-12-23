export function Logo({ size = 'h-10 w-10' }) {
  return (
    <span className={`${size} inline-flex items-center justify-center rounded-full border-2 border-brand font-display text-cream`}>
      CC
    </span>
  )
}

export function Button({ href, children, variant = 'solid', className = '', ...rest }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60'
  const styles = variant === 'solid'
    ? 'bg-brand text-ink hover:bg-cream'
    : 'border border-cream/30 text-cream hover:border-brand hover:text-brand'
  const Tag = href ? 'a' : 'button'
  return <Tag href={href} className={`${base} ${styles} ${className}`} {...rest}>{children}</Tag>
}

const PATHS = {
  menu: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6',
  offer: 'M3 12V4h8l10 10-8 8L3 12zM7.5 8.5h.01',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  camera: 'M3 7h11v10H3zM14 11l7-4v10l-7-4M2 2l20 20',
  language: 'M3 5h10M8 3v2M11 5c-1 5-4 8-8 10M5 9c2 3 4 5 7 6M12 21l4.5-11L21 21M13.7 17h5.6',
  phone: 'M7 2h10v20H7zM11 18h2',
}

export function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
