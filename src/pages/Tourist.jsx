import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PLACES } from '../data/content.js'
import { Card, Eyebrow, I, Pill, SectionHead, bnNum } from '../components/ui.jsx'

const CATS = ['সব', 'সৈকত', 'পাহাড়', 'বন', 'হাওর', 'ঐতিহ্য']

export function TouristMapPage() {
  const [filter, setFilter] = useState('সব')
  const shown = useMemo(() => (filter === 'সব' ? PLACES : PLACES.filter((p) => p.cat === filter)), [filter])
  return (
    <div className="mx-auto max-w-[1300px] px-4 pt-10">
      <SectionHead eyebrow="০৫ · পর্যটন ম্যাপ" title="পর্যটন ম্যাপ" sub="ধরন অনুযায়ী বাংলাদেশের জনপ্রিয় পর্যটন স্থান খুঁজুন।" />
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {CATS.map((c) => <Pill key={c} active={filter === c} onClick={() => setFilter(c)}>{c}</Pill>)}
      </div>
      <p className="mt-4 text-center text-sm text-muted">{bnNum(shown.length)}টি জায়গা</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.slug} to={`/place/${p.slug}`}>
            <Card className="overflow-hidden p-0">
              <img src={p.img} alt={p.title} className="h-48 w-full object-cover" loading="lazy" />
              <div className="p-4">
                <p className="text-xs font-bold text-leaf-dark">{p.cat} · {p.district}, {p.division}</p>
                <h3 className="mt-1 text-lg font-bold text-teal-deep">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.excerpt}</p>
                <p className="mt-2 text-sm"><span className="font-bold">সেরা সময়:</span> {p.best}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function PlacePage() {
  const { slug } = useParams()
  const p = PLACES.find((x) => x.slug === slug)
  if (!p) return <div className="mx-auto max-w-2xl px-4 pt-16 text-center"><h1 className="text-2xl font-bold text-teal-deep">জায়গাটি পাওয়া যায়নি</h1><Link to="/tourist-map" className="mt-4 inline-block font-bold text-coral">পর্যটন ম্যাপ দেখুন</Link></div>
  return (
    <div className="mx-auto max-w-[900px] px-4 pt-10">
      <p className="text-sm text-muted"><Link to="/tourist-map" className="font-bold text-coral">পর্যটন ম্যাপ</Link> / {p.cat} · {p.district}, {p.division}</p>
      <h1 className="mt-2 text-3xl font-bold text-teal-deep sm:text-4xl">{p.title}</h1>
      <img src={p.img} alt={p.title} className="mt-5 h-64 w-full rounded-3xl object-cover sm:h-80" />
      <p className="mt-5 text-lg text-muted">{p.about}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Card className="text-center"><p className="text-sm text-muted">সেরা সময়</p><p className="mt-1 font-bold text-teal-deep">{p.best}</p></Card>
        <Card className="text-center"><p className="text-sm text-muted">বাজেট ধারণা</p><p className="mt-1 font-bold text-teal-deep">{p.budget}</p></Card>
        <Card className="text-center"><p className="text-sm text-muted">জরুরি নম্বর</p><p className="mt-1 font-bold text-teal-deep">৯৯৯</p></Card>
      </div>
      <Card className="mt-6">
        <h2 className="text-xl font-bold text-teal-deep">কী দেখবেন</h2>
        <ul className="mt-3 space-y-2">{p.see.map((s) => <li key={s} className="flex gap-2"><I name="check" className="mt-0.5 h-5 w-5 shrink-0 text-leaf-dark" />{s}</li>)}</ul>
      </Card>
      <Card className="mt-4">
        <h2 className="text-xl font-bold text-teal-deep">কিভাবে যাবেন</h2>
        <p className="mt-2 text-muted">{p.how}</p>
      </Card>
    </div>
  )
}
