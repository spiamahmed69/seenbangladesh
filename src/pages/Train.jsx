import { useMemo, useState } from 'react'
import { TRAINS } from '../data/content.js'
import { Card, SectionHead, bnNum } from '../components/ui.jsx'

export function TrainPage() {
  const [q, setQ] = useState('')
  const shown = useMemo(() => TRAINS.filter((t) => !q.trim() || t.name.includes(q.trim()) || t.route.includes(q.trim())), [q])
  return (
    <div className="mx-auto max-w-[1000px] px-4 pt-10">
      <SectionHead eyebrow="০৪ · ট্রেনের সময়" title="ট্রেনের সময়সূচী" sub="জনপ্রিয় আন্তঃনগর ট্রেনের তালিকা — ট্রেন বা স্টেশনের নাম লিখে খুঁজুন।" />
      <Card className="mt-6 border-l-4 border-l-coral bg-[#FFF7F7]">
        <p className="text-sm font-bold text-teal-deep">নমুনা সময়সূচী — এটা সরকারি সময়সূচী নয়।</p>
        <p className="mt-1 text-sm text-muted">ছাড়ার সময় ও সাপ্তাহিক বন্ধের দিন আনুমানিক এবং পরিবর্তন হতে পারে। টিকিট কাটার আগে বাংলাদেশ রেলওয়ের অফিসিয়াল তথ্য থেকে যাচাই করুন। ভাড়া এখানে দেওয়া হয়নি।</p>
      </Card>
      <div className="mx-auto mt-6 max-w-md">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ট্রেন বা স্টেশন খুঁজুন…" aria-label="ট্রেন খুঁজুন" className="w-full rounded-full border border-teal-deep/15 bg-white px-4 py-3 outline-none" />
      </div>
      <p className="mt-4 text-center text-sm text-muted">{bnNum(shown.length)}টি ট্রেন দেখাচ্ছে</p>
      <div className="mt-4 overflow-x-auto rounded-3xl bg-white shadow-sm">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead><tr className="border-b border-teal-deep/10 text-muted"><th className="px-4 py-3">ট্রেন</th><th className="px-4 py-3">রুট</th><th className="px-4 py-3">ছাড়ার সময়</th><th className="px-4 py-3">সাপ্তাহিক বন্ধ</th></tr></thead>
          <tbody>
            {shown.map((t) => (
              <tr key={t.name} className="border-b border-teal-deep/5 last:border-0">
                <td className="px-4 py-3 font-bold text-teal-deep">{t.name}</td>
                <td className="px-4 py-3">{t.route}</td>
                <td className="px-4 py-3">{t.dep}</td>
                <td className="px-4 py-3">{t.off}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!shown.length && <p className="mt-6 text-center text-muted">এই নামে কোনো ট্রেন পাওয়া গেল না।</p>}
    </div>
  )
}
