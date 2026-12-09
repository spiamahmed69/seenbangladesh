import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DISTRICTS, DIVISIONS } from '../data/districts.js'
import { COUNTRIES, PLACES } from '../data/content.js'
import { Btn, Card, Eyebrow, I, Pill, SectionHead, bnNum, useLocal } from '../components/ui.jsx'

export function TravelMapPage() {
  const [visited, setVisited] = useLocal('sb-visited', [])
  const [filter, setFilter] = useState('সব')
  const toggle = (slug) => setVisited(visited.includes(slug) ? visited.filter((s) => s !== slug) : [...visited, slug])
  const count = visited.length
  const pct = Math.round((count / 64) * 100)
  const shown = filter === 'সব' ? DIVISIONS : DIVISIONS.filter((d) => d.name === filter)
  return (
    <div className="mx-auto max-w-[1300px] px-4 pt-10">
      <SectionHead eyebrow="০১ · ভ্রমণ ম্যাপ" title="ভ্রমণ ম্যাপ — ৬৪ জেলা" sub="যে জেলায় গেছেন সেটাতে ট্যাপ করুন। হিসাব এই ডিভাইসেই সংরক্ষিত থাকে।" />
      <Card className="mx-auto mt-8 max-w-2xl text-center">
        <p className="text-4xl font-bold text-teal-deep">{bnNum(count)}<span className="text-2xl text-muted">/৬৪</span></p>
        <div className="mx-auto mt-3 h-3 max-w-md overflow-hidden rounded-full bg-mint"><div className="h-full rounded-full bg-leaf transition-all" style={{ width: `${pct}%` }} /></div>
        <p className="mt-2 text-sm text-muted">{bnNum(pct)}% ঘোরা হয়েছে · {bnNum(DIVISIONS.filter((dv) => DISTRICTS.some((d) => d.division === dv.name && visited.includes(d.slug)))).length}টি বিভাগে গেছেন</p>
        <div className="mt-4 flex justify-center gap-2">
          <Btn variant="outline" onClick={() => { if (window.confirm('সব চিহ্ন মুছে ফেলবেন?')) setVisited([]) }}>সব মুছুন</Btn>
          <Btn to="/guide">গাইড দেখুন</Btn>
        </div>
      </Card>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Pill active={filter === 'সব'} onClick={() => setFilter('সব')}>সব</Pill>
        {DIVISIONS.map((d) => <Pill key={d.slug} active={filter === d.name} onClick={() => setFilter(d.name)}>{d.name}</Pill>)}
      </div>
      {shown.map((dv) => (
        <div key={dv.slug} className="mt-8">
          <h2 className="text-xl font-bold text-teal-deep">{dv.name} বিভাগ <span className="text-sm font-normal text-muted">({bnNum(DISTRICTS.filter((d) => d.division === dv.name && visited.includes(d.slug)).length)}/{bnNum(dv.districts)} ঘোরা)</span></h2>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {DISTRICTS.filter((d) => d.division === dv.name).map((d) => {
              const on = visited.includes(d.slug)
              return (
                <div key={d.slug} className={`flex items-center justify-between gap-2 rounded-2xl border p-3 ${on ? 'border-leaf bg-mint-dark' : 'border-teal-deep/10 bg-white'}`}>
                  <Link to={`/guide/${d.slug}`} className="font-bold text-teal-deep">{d.name}</Link>
                  <button type="button" onClick={() => toggle(d.slug)} aria-label={`${d.name} ${on ? 'ঘোরা হয়েছে' : 'চিহ্ন দিন'}`} className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${on ? 'bg-leaf text-white' : 'bg-mint text-teal-deep'}`}>
                    {on ? <I name="check" className="h-4 w-4" /> : <I name="pin" className="h-4 w-4" />}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export function WorldMapPage() {
  const [visited, setVisited] = useLocal('sb-countries', [])
  const [q, setQ] = useState('')
  const toggle = (c) => setVisited(visited.includes(c) ? visited.filter((x) => x !== c) : [...visited, c])
  const shown = COUNTRIES.filter((c) => c.includes(q.trim()))
  return (
    <div className="mx-auto max-w-[1300px] px-4 pt-10">
      <SectionHead eyebrow="বিশ্ব ম্যাপ" title="বিশ্ব ম্যাপ" sub="কোন দেশে গেছেন চিহ্ন দিন — মোট ১৯৪টি দেশের মধ্যে এখানে পরিচিত ৪০টি দেশের চেকলিস্ট আছে।" />
      <Card className="mx-auto mt-8 max-w-2xl text-center">
        <p className="text-4xl font-bold text-teal-deep">{bnNum(visited.length)}<span className="text-2xl text-muted">/{bnNum(COUNTRIES.length)}</span></p>
        <p className="mt-2 text-sm text-muted">এই তালিকার মধ্যে ঘোরা দেশ · হিসাব এই ডিভাইসেই সংরক্ষিত</p>
      </Card>
      <div className="mx-auto mt-6 max-w-md">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="দেশ খুঁজুন…" aria-label="দেশ খুঁজুন" className="w-full rounded-full border border-teal-deep/15 bg-white px-4 py-3 outline-none" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((c) => {
          const on = visited.includes(c)
          return (
            <button key={c} type="button" onClick={() => toggle(c)} className={`flex items-center justify-between rounded-2xl border p-3 text-left font-bold ${on ? 'border-leaf bg-mint-dark text-teal-deep' : 'border-teal-deep/10 bg-white text-teal-deep'}`}>
              {c} {on && <I name="check" className="h-4 w-4 text-leaf-dark" />}
            </button>
          )
        })}
      </div>
      {!shown.length && <p className="mt-6 text-center text-muted">এই নামে কোনো দেশ তালিকায় নেই।</p>}
    </div>
  )
}

export function PhotoMapPage() {
  const [photos, setPhotos] = useLocal('sb-photos', [])
  const toggle = (slug) => setPhotos(photos.includes(slug) ? photos.filter((s) => s !== slug) : [...photos, slug])
  const items = PLACES.slice(0, 12)
  return (
    <div className="mx-auto max-w-[1300px] px-4 pt-10">
      <SectionHead eyebrow="ফটো ম্যাপ" title="ফটো ম্যাপ" sub="যে জায়গার ছবি তুলেছেন সেটা চিহ্ন দিন। ছবি আপলোড হয় না — শুধু চেকলিস্ট।" />
      <p className="mt-6 text-center text-sm text-muted">{bnNum(photos.length)}টি জায়গার ছবি তোলা হয়েছে বলে চিহ্নিত (এই ডিভাইসে)।</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => {
          const on = photos.includes(p.slug)
          return (
            <Card key={p.slug} className="overflow-hidden p-0">
              <img src={p.img} alt={p.title} className="h-44 w-full object-cover" loading="lazy" />
              <div className="flex items-center justify-between gap-2 p-4">
                <div><p className="font-bold text-teal-deep">{p.title}</p><p className="text-sm text-muted">{p.district} · {p.cat}</p></div>
                <button type="button" onClick={() => toggle(p.slug)} aria-label={`${p.title} ছবি চিহ্ন`} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${on ? 'bg-leaf text-white' : 'bg-mint text-teal-deep'}`}><I name="camera" /></button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export function PassportPage() {
  const [visited] = useLocal('sb-visited', [])
  const [countries] = useLocal('sb-countries', [])
  const [best] = useLocal('sb-quiz-best', 0)
  const pct = Math.round((visited.length / 64) * 100)
  return (
    <div className="mx-auto max-w-[900px] px-4 pt-10">
      <SectionHead eyebrow="ট্রাভেল পাসপোর্ট" title="আপনার ভ্রমণ পাসপোর্ট" sub="ঘোরা জেলা, দেশ আর কুইজের সেরা স্কোর — সব এক জায়গায়।" />
      <Card className="mt-8">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-leaf text-white"><I name="globe" className="h-6 w-6" /></span>
          <div><h2 className="text-xl font-bold text-teal-deep">SeenBangladesh ভ্রমণকারী</h2><p className="text-sm text-muted">এই ডিভাইসের হিসাব</p></div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-mint p-4 text-center"><p className="text-3xl font-bold text-teal-deep">{bnNum(visited.length)}/৬৪</p><p className="text-sm font-bold">জেলা ঘোরা</p><p className="text-xs text-muted">{bnNum(pct)}% সম্পূর্ণ</p></div>
          <div className="rounded-2xl bg-mint p-4 text-center"><p className="text-3xl font-bold text-teal-deep">{bnNum(countries.length)}</p><p className="text-sm font-bold">দেশ ঘোরা</p><p className="text-xs text-muted">বিশ্ব ম্যাপের তালিকা থেকে</p></div>
          <div className="rounded-2xl bg-lavender p-4 text-center"><p className="text-3xl font-bold text-teal-deep">{bnNum(best)}/১০</p><p className="text-sm font-bold">কুইজে সেরা স্কোর</p><p className="text-xs text-muted">সাধারণ কুইজ</p></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Btn to="/map">ম্যাপ খুলুন</Btn>
          <Btn to="/quiz" variant="dark">কুইজ খেলুন</Btn>
          <Btn variant="outline" onClick={() => window.print()}>প্রিন্ট করুন</Btn>
        </div>
      </Card>
      <p className="mt-4 text-center text-sm text-muted">পাসপোর্টের তথ্য শুধু এই ডিভাইসে সংরক্ষিত — কোথাও পাঠানো হয় না।</p>
    </div>
  )
}
