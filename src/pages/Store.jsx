import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BUNDLES, PRODUCTS } from '../data/content.js'
import { DISTRICTS, DIVISIONS } from '../data/districts.js'
import { Btn, Card, SectionHead, bnNum } from '../components/ui.jsx'

export function StorePage() {
  const [cart, setCart] = useState({})
  const [toast, setToast] = useState('')
  const add = (name) => {
    setCart({ ...cart, [name]: (cart[name] || 0) + 1 })
    setToast(`${name} কার্টে যোগ হয়েছে।`)
    setTimeout(() => setToast(''), 2000)
  }
  const total = useMemo(() => PRODUCTS.reduce((s, p) => s + p.price * (cart[p.name] || 0), 0), [cart])
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  return (
    <div className="mx-auto max-w-[1000px] px-4 pt-10">
      <SectionHead eyebrow="স্টোর" title="SeenBangladesh স্টোর" sub="ম্যাপ পোস্টার, ডায়েরি আর ভ্রমণের জিনিস — সব দাম নমুনা মূল্য। কার্ট শুধু এই পেজেই থাকে, কোনো অর্ডার বা পেমেন্ট নেই।" />
      {toast && <p className="mx-auto mt-4 w-fit rounded-full bg-teal-deep px-4 py-2 text-sm font-bold text-white" role="status">{toast}</p>}
      <p className="mt-6 text-center font-bold text-teal-deep">কার্টে {bnNum(count)}টি পণ্য · মোট ৳{bnNum(total.toLocaleString('en-US'))} (নমুনা মূল্য)</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <Card key={p.name}>
            <div className="grid h-28 place-items-center rounded-2xl bg-mint text-4xl font-bold text-leaf-dark">{p.name[0]}</div>
            <h3 className="mt-3 text-lg font-bold text-teal-deep">{p.name}</h3>
            <p className="text-sm text-muted">{p.note}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xl font-bold text-teal-deep">৳{bnNum(p.price)} <span className="text-xs font-normal text-muted">নমুনা মূল্য</span></span>
              <Btn onClick={() => add(p.name)}>কার্টে নিন {cart[p.name] ? `(${bnNum(cart[p.name])})` : ''}</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function BundlesPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 pt-10">
      <SectionHead eyebrow="ম্যাপ বান্ডল" title="ম্যাপ বান্ডল" sub="প্রিন্টের জন্য ম্যাপ বান্ডল — প্রিন্ট বোতাম চাপলে ব্রাউজারের প্রিন্ট উইন্ডো খুলবে। কোনো ফাইল ডাউনলোড হয় না।" />
      <div className="mt-8 space-y-4">
        {BUNDLES.map((b) => (
          <Card key={b.slug}>
            <h3 className="text-xl font-bold text-teal-deep">{b.title}</h3>
            <p className="mt-1 text-muted">{b.desc}</p>
            <div className="mt-4"><Btn variant="dark" onClick={() => window.print()}>প্রিন্ট করুন</Btn></div>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-center"><Link to="/bangladesh-maps" className="font-bold text-coral">বাংলাদেশের ম্যাপ দেখুন</Link></p>
    </div>
  )
}

export function BangladeshMapsPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 pt-10">
      <SectionHead eyebrow="বাংলাদেশের ম্যাপ" title="বাংলাদেশের ম্যাপ" sub="বিভাগ অনুযায়ী জেলার সংখ্যা — প্রিন্ট করে রাখার মতো সহজ তালিকা।" />
      <Card className="mt-8">
        <div className="space-y-3">
          {DIVISIONS.map((d) => (
            <div key={d.slug} className="flex items-center gap-3">
              <span className="w-24 shrink-0 font-bold text-teal-deep">{d.name}</span>
              <div className="h-8 flex-1 overflow-hidden rounded-full bg-mint"><div className="flex h-full items-center rounded-full bg-leaf px-3 text-sm font-bold text-white" style={{ width: `${(d.districts / 13) * 100}%` }}>{bnNum(d.districts)}টি জেলা</div></div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Btn onClick={() => window.print()}>প্রিন্ট করুন</Btn>
          <Btn to="/map-bundles" variant="dark">ম্যাপ বান্ডল</Btn>
        </div>
      </Card>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {DISTRICTS.map((d) => <span key={d.slug} className="rounded-2xl bg-white px-3 py-2 text-center text-sm font-bold text-teal-deep shadow-sm">{d.name} · {d.division}</span>)}
      </div>
    </div>
  )
}
