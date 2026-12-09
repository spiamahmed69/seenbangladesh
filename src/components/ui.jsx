import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const BN = '০১২৩৪৫৬৭৮৯'
export const bnNum = (n) => String(n).replace(/[0-9]/g, (d) => BN[+d])
export const enNum = (n) => String(n).replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d))

export function useLocal(key, initial) {
  const [v, setV] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage unavailable */ }
  }, [key, v])
  return [v, setV]
}

export function Btn({ to, children, variant = 'primary', className = '', ...rest }) {
  const cls = variant === 'primary'
    ? 'bg-coral text-white hover:bg-[#c93a3f]'
    : variant === 'dark'
      ? 'bg-teal-deep text-white hover:bg-teal-dark'
      : 'bg-white text-teal-deep border border-teal-deep/20 hover:border-leaf'
  const inner = <span className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-sm transition ${cls} ${className}`}>{children}</span>
  return to ? <Link to={to} {...rest}>{inner}</Link> : <button type="button" {...rest}>{inner}</button>
}

export function Eyebrow({ children, light }) {
  return <p className={`text-xs font-bold tracking-[0.18em] uppercase ${light ? 'text-white/80' : 'text-leaf-dark'}`}>{children}</p>
}

export function SectionHead({ eyebrow, title, sub }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-2xl font-bold text-teal-deep sm:text-3xl lg:text-4xl">{title}</h2>
      {sub ? <p className="mt-2 text-muted">{sub}</p> : null}
    </div>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(11,61,46,0.08)] ${className}`}>{children}</div>
}

export function Pill({ active, children, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${active ? 'bg-teal-deep text-white' : 'bg-white text-teal-deep border border-teal-deep/15 hover:border-leaf'}`}>
      {children}
    </button>
  )
}

// Inline SVG icons only — no emoji.
const paths = {
  map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zm0 0v14m6-12v14',
  pin: 'M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zm0 16a2 2 0 0 1 2-2h13',
  plan: 'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01',
  train: 'M5 17V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v10l-2 2H7l-2-2zm3-9h8M7 13h10M9 21v-2m6 2v-2',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm-1.5-6.5 5-5-2.5 5-2.5.5z',
  food: 'M5 3v7a3 3 0 0 0 6 0V3M8 3v18M15 3c-2 0-3 2-3 4v2h3v12',
  quiz: 'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4m0 3h.01',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm10 2-4.5-4.5',
  check: 'M5 12l5 5L20 7',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8L12 3z',
  phone: 'M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18',
  camera: 'M4 8h3l2-2h6l2 2h3v11H4V8zm8 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  print: 'M7 8V3h10v5M7 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3m-8 1h8v5H7v-5z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-13v5l3 3',
  users: 'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1m20 0v-1a4 4 0 0 0-3-3.9M15 5.1a4 4 0 0 1 0 7.8',
  x: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
}
export function I({ name, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name] || paths.pin} />
    </svg>
  )
}
