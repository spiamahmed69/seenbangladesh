import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DISTRICTS, DIVISIONS } from '../data/districts.js'
import { PLACES } from '../data/content.js'
import { Card, Eyebrow, I, Pill, SectionHead, bnNum } from '../components/ui.jsx'

export function GuidePage() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('সব')
  const shown = useMemo(() => DISTRICTS.filter((d) => (filter === 'সব' || d.division === filter) && (!q.trim() || d.name.includes(q.trim()) || d.places.some((p) => p.includes(q.trim())))), [q, filter])
  return (
    <div className="mx-auto max-w-[1300px] px-4 pt-10">
      <SectionHead eyebrow="০২ · ট্যুর গাইড" title="৬৪ জেলার ট্যুর গাইড" sub="জেলা বা জায়গার নাম লিখে খুঁজুন, অথবা বিভাগ বেছে নিন।" />
      <div className="mx-auto mt-6 max-w-md">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="জেলা বা জায়গা খুঁজুন…" aria-label="জেলা খুঁজুন" className="w-full rounded-full border border-teal-deep/15 bg-white px-4 py-3 outline-none" />
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Pill active={filter === 'সব'} onClick={() => setFilter('সব')}>সব</Pill>
        {DIVISIONS.map((d) => <Pill key={d.slug} active={filter === d.name} onClick={() => setFilter(d.name)}>{d.name} ({bnNum(d.districts)})</Pill>)}
      </div>
      <p className="mt-6 text-center text-sm text-muted">{bnNum(shown.length)}টি জেলা দেখাচ্ছে</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((d) => (
          <Link key={d.slug} to={`/guide/${d.slug}`} className="block">
            <Card className="h-full transition hover:shadow-lg">
              <div className="flex items-center justify-between"><Eyebrow>{d.division} বিভাগ</Eyebrow><I name="arrow" className="h-4 w-4 text-coral" /></div>
              <h3 className="mt-1 text-xl font-bold text-teal-deep">{d.name}</h3>
              <p className="mt-1 text-sm text-muted">{d.places.join(' · ')}</p>
              <p className="mt-2 text-sm"><span className="font-bold">বিখ্যাত:</span> {d.food}</p>
            </Card>
          </Link>
        ))}
      </div>
      {!shown.length && <p className="mt-8 text-center text-muted">এই নামে কোনো জেলা পাওয়া গেল না।</p>}
    </div>
  )
}

export function DistrictPage() {
  const { slug } = useParams()
  const idx = DISTRICTS.findIndex((d) => d.slug === slug)
  const d = DISTRICTS[idx]
  if (!d) return <div className="mx-auto max-w-2xl px-4 pt-16 text-center"><h1 className="text-2xl font-bold text-teal-deep">জেলাটি পাওয়া যায়নি</h1><p className="mt-2 text-muted">ঠিকানাটা যাচাই করে আবার চেষ্টা করুন।</p><Link to="/guide" className="mt-4 inline-block font-bold text-coral">সব জেলা দেখুন</Link></div>
  const prev = DISTRICTS[(idx - 1 + DISTRICTS.length) % DISTRICTS.length]
  const next = DISTRICTS[(idx + 1) % DISTRICTS.length]
  return (
    <div className="mx-auto max-w-[900px] px-4 pt-10">
      <p className="text-sm text-muted"><Link to="/guide" className="font-bold text-coral">৬৪ জেলার গাইড</Link> / {d.division} বিভাগ</p>
      <h1 className="mt-2 text-3xl font-bold text-teal-deep sm:text-4xl">{d.name} ভ্রমণ গাইড</h1>
      <p className="mt-3 text-lg text-muted">{d.about}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Card className="text-center"><p className="text-sm text-muted">সেরা সময়</p><p className="mt-1 font-bold text-teal-deep">{d.best}</p></Card>
        <Card className="text-center"><p className="text-sm text-muted">বিখ্যাত খাবার</p><p className="mt-1 font-bold text-teal-deep">{d.food}</p></Card>
        <Card className="text-center"><p className="text-sm text-muted">জরুরি নম্বর</p><p className="mt-1 font-bold text-teal-deep">৯৯৯</p></Card>
      </div>
      <Card className="mt-6">
        <h2 className="text-xl font-bold text-teal-deep">কী দেখবেন</h2>
        <ul className="mt-3 space-y-2">{d.places.map((p) => <li key={p} className="flex gap-2"><I name="check" className="mt-0.5 h-5 w-5 shrink-0 text-leaf-dark" />{p}</li>)}</ul>
      </Card>
      <Card className="mt-4">
        <h2 className="text-xl font-bold text-teal-deep">কিভাবে যাবেন</h2>
        <p className="mt-2 text-muted">{d.how} ভাড়া ও সময় যাত্রার আগে যাচাই করে নিন।</p>
      </Card>
      <div className="mt-8 flex justify-between gap-3">
        <Link to={`/guide/${prev.slug}`} className="font-bold text-coral">← {prev.name}</Link>
        <Link to={`/guide/${next.slug}`} className="font-bold text-coral">{next.name} →</Link>
      </div>
    </div>
  )
}

export function ExplorePage() {
  const [filter, setFilter] = useState('সব')
  const cats = ['সব', 'সৈকত', 'পাহাড়', 'বন', 'হাওর', 'ঐতিহ্য']
  const shown = filter === 'সব' ? PLACES : PLACES.filter((p) => p.cat === filter)
  return (
    <div className="mx-auto max-w-[1300px] px-4 pt-10">
      <SectionHead eyebrow="ঘুরে দেখুন" title="ঘুরে দেখুন — জেলা আর জায়গা" sub="জনপ্রিয় জায়গা আর ৬৪ জেলার গাইড একসঙ্গে।" />
      <h2 className="mt-10 text-2xl font-bold text-teal-deep">জনপ্রিয় জায়গা</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {cats.map((c) => <Pill key={c} active={filter === c} onClick={() => setFilter(c)}>{c}</Pill>)}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.slug} to={`/place/${p.slug}`}>
            <Card className="overflow-hidden p-0">
              <img src={p.img} alt={p.title} className="h-44 w-full object-cover" loading="lazy" />
              <div className="p-4"><p className="text-xs font-bold text-leaf-dark">{p.cat} · {p.district}</p><h3 className="mt-1 font-bold text-teal-deep">{p.title}</h3><p className="mt-1 text-sm text-muted">{p.excerpt}</p></div>
            </Card>
          </Link>
        ))}
      </div>
      <h2 className="mt-12 text-2xl font-bold text-teal-deep">সব জেলা</h2>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {DISTRICTS.map((d) => <Link key={d.slug} to={`/guide/${d.slug}`} className="rounded-2xl bg-white px-3 py-3 text-center text-sm font-bold text-teal-deep shadow-sm hover:shadow">{d.name}</Link>)}
      </div>
    </div>
  )
}
