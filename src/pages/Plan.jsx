import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DISTRICTS } from '../data/districts.js'
import { Btn, Card, SectionHead, bnNum } from '../components/ui.jsx'

const TRANSPORTS = [
  { name: 'বাস', perDay: 1200 },
  { name: 'ট্রেন', perDay: 1000 },
  { name: 'লঞ্চ', perDay: 1100 },
  { name: 'গাড়ি (দলগত)', perDay: 1800 },
]

export function PlanPage() {
  const [district, setDistrict] = useState('coxs-bazar')
  const [days, setDays] = useState(2)
  const [people, setPeople] = useState(2)
  const [transport, setTransport] = useState('বাস')
  const d = DISTRICTS.find((x) => x.slug === district) || DISTRICTS[0]
  const t = TRANSPORTS.find((x) => x.name === transport)
  const plan = useMemo(() => {
    const daysArr = []
    for (let i = 0; i < days; i++) {
      const place = d.places[i % d.places.length]
      daysArr.push({ day: i + 1, place, note: i === 0 ? 'পৌঁছে বিশ্রাম নিয়ে বিকেলে ঘুরুন।' : i === days - 1 ? 'সকালে ঘুরে দুপুরে ফিরে আসুন।' : 'সকাল থেকে সন্ধ্যা পর্যন্ত ঘোরার দিন।' })
    }
    return daysArr
  }, [d, days])
  const low = t.perDay * days * people
  const high = Math.round(t.perDay * 1.8) * days * people
  return (
    <div className="mx-auto max-w-[900px] px-4 pt-10">
      <SectionHead eyebrow="০৩ · ট্রিপ প্ল্যানার" title="ট্রিপ প্ল্যানার" sub="গন্তব্য, দিন আর মানুষ বেছে নিন — দিনভিত্তিক পরিকল্পনা আর আনুমানিক বাজেট পাবেন।" />
      <Card className="mt-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="text-sm font-bold text-teal-deep">গন্তব্য জেলা</span>
            <select value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-1 w-full rounded-2xl border border-teal-deep/15 bg-white px-3 py-3 outline-none">
              {DISTRICTS.map((x) => <option key={x.slug} value={x.slug}>{x.name} ({x.division})</option>)}
            </select>
          </label>
          <label className="block"><span className="text-sm font-bold text-teal-deep">যাতায়াত</span>
            <select value={transport} onChange={(e) => setTransport(e.target.value)} className="mt-1 w-full rounded-2xl border border-teal-deep/15 bg-white px-3 py-3 outline-none">
              {TRANSPORTS.map((x) => <option key={x.name}>{x.name}</option>)}
            </select>
          </label>
          <label className="block"><span className="text-sm font-bold text-teal-deep">দিনের সংখ্যা: {bnNum(days)}</span>
            <input type="range" min="1" max="5" value={days} onChange={(e) => setDays(+e.target.value)} className="mt-3 w-full" aria-label="দিনের সংখ্যা" />
          </label>
          <label className="block"><span className="text-sm font-bold text-teal-deep">মানুষের সংখ্যা: {bnNum(people)}</span>
            <input type="range" min="1" max="10" value={people} onChange={(e) => setPeople(+e.target.value)} className="mt-3 w-full" aria-label="মানুষের সংখ্যা" />
          </label>
        </div>
      </Card>
      <h2 className="mt-8 text-2xl font-bold text-teal-deep">{d.name} — {bnNum(days)} দিনের পরিকল্পনা</h2>
      <div className="mt-4 space-y-3">
        {plan.map((p) => (
          <Card key={p.day}>
            <p className="text-xs font-bold tracking-wide text-leaf-dark">দিন {bnNum(p.day)}</p>
            <h3 className="mt-1 text-lg font-bold text-teal-deep">{p.place}</h3>
            <p className="text-sm text-muted">{p.note}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6 bg-teal-deep text-white">
        <p className="text-sm text-white/80">আনুমানিক বাজেট ({bnNum(people)} জন, {bnNum(days)} দিন, {transport})</p>
        <p className="mt-1 text-3xl font-bold">৳{bnNum(low.toLocaleString('en-US'))} – ৳{bnNum(high.toLocaleString('en-US'))}</p>
        <p className="mt-2 text-sm text-white/75">আনুমানিক বাজেট — থাকা, খাওয়া আর যাতায়াতের ধারণা মাত্র। আসল ভাড়া ও দাম যাত্রার আগে যাচাই করে নিন।</p>
        <div className="mt-4"><Btn to={`/guide/${d.slug}`}>{d.name} গাইড পড়ুন</Btn></div>
      </Card>
    </div>
  )
}
