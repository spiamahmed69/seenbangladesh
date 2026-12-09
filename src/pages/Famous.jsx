import { useMemo, useState } from 'react'
import { FOODS } from '../data/content.js'
import { Card, I, SectionHead, bnNum, useLocal } from '../components/ui.jsx'

export function FamousPage() {
  const [q, setQ] = useState('')
  const [saved, setSaved] = useLocal('sb-foods', [])
  const [toast, setToast] = useState('')
  const shown = useMemo(() => FOODS.filter((f) => !q.trim() || f.district.includes(q.trim()) || f.food.includes(q.trim())), [q])
  const toggle = (food) => {
    setSaved(saved.includes(food) ? saved.filter((x) => x !== food) : [...saved, food])
    setToast(saved.includes(food) ? 'তালিকা থেকে সরানো হয়েছে।' : 'তালিকায় সংরক্ষিত হয়েছে।')
    setTimeout(() => setToast(''), 2000)
  }
  return (
    <div className="mx-auto max-w-[1000px] px-4 pt-10">
      <SectionHead eyebrow="০৬ · বিখ্যাত খাবার ও পণ্য" title="বিখ্যাত খাবার ও পণ্য" sub="জেলা বা খাবারের নাম লিখে খুঁজুন। পছন্দের খাবার তালিকায় সংরক্ষণ করুন — হিসাব এই ডিভাইসেই থাকে।" />
      <div className="mx-auto mt-6 max-w-md">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="জেলা বা খাবার খুঁজুন…" aria-label="খাবার খুঁজুন" className="w-full rounded-full border border-teal-deep/15 bg-white px-4 py-3 outline-none" />
      </div>
      <p className="mt-4 text-center text-sm text-muted">{bnNum(shown.length)}টি খাবার · {bnNum(saved.length)}টি সংরক্ষিত</p>
      {toast && <p className="mx-auto mt-4 w-fit rounded-full bg-teal-deep px-4 py-2 text-sm font-bold text-white" role="status">{toast}</p>}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {shown.map((f) => {
          const on = saved.includes(f.food)
          return (
            <Card key={f.food} className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-leaf-dark">{f.district}</p>
                <h3 className="text-lg font-bold text-teal-deep">{f.food}</h3>
                <p className="mt-1 text-sm text-muted">{f.note}</p>
              </div>
              <button type="button" onClick={() => toggle(f.food)} aria-label={`${f.food} ${on ? 'সংরক্ষিত' : 'সংরক্ষণ করুন'}`} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${on ? 'bg-leaf text-white' : 'bg-mint text-teal-deep'}`}>
                <I name={on ? 'check' : 'star'} />
              </button>
            </Card>
          )
        })}
      </div>
      {!shown.length && <p className="mt-6 text-center text-muted">এই নামে কোনো খাবার পাওয়া গেল না।</p>}
    </div>
  )
}
