import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DISTRICTS, DIVISIONS } from '../data/districts.js'
import { BLOG_POSTS, FOODS, HERO_IMG, PLACES, TRAINS } from '../data/content.js'
import { Btn, Card, Eyebrow, I, SectionHead, bnNum, useLocal } from '../components/ui.jsx'
import { useLang } from '../components/Layout.jsx'

const KEYWORDS = [
  { words: ['সমুদ্র', 'সৈকত', 'বিচ', 'sea', 'beach'], place: 'coxs-bazar-beach' },
  { words: ['পাহাড়', 'মেঘ', 'hill', 'mountain'], place: 'sajek-valley' },
  { words: ['চা', 'tea'], place: 'sreemangal' },
  { words: ['বন', 'forest', 'ম্যানগ্রোভ'], place: 'sundarbans' },
  { words: ['হাওর', 'haor'], place: 'nikli-haor' },
  { words: ['ঝরনা', 'জলপ্রপাত', 'waterfall'], place: 'sreemangal' },
  { words: ['ইতিহাস', 'মসজিদ', 'বিহার', 'heritage'], place: 'paharpur' },
  { words: ['নৌকা', 'boat', 'নদী'], place: 'ratargul' },
  { words: ['সূর্যোদয়', 'সূর্যাস্ত', 'sunset'], place: 'kuakata' },
  { words: ['চা-বাগান', 'বাগান'], place: 'sreemangal' },
]

function Suggester() {
  const { t } = useLang()
  const [q, setQ] = useState('')
  const hits = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return []
    const matched = []
    for (const k of KEYWORDS) {
      if (k.words.some((w) => query.includes(w.toLowerCase()))) {
        const p = PLACES.find((x) => x.slug === k.place)
        if (p && !matched.includes(p)) matched.push(p)
      }
    }
    if (!matched.length) {
      for (const p of PLACES) {
        if (p.title.includes(q.trim()) || p.excerpt.includes(q.trim()) || p.cat.includes(q.trim())) matched.push(p)
      }
    }
    return matched.slice(0, 3)
  }, [q])
  return (
    <div className="rounded-3xl bg-white/10 p-4 backdrop-blur-md sm:p-5">
      <div className="flex items-center gap-2 text-sm font-bold text-white"><I name="compass" /> {t('helperTitle')}</div>
      <p className="mt-1 text-xs text-white/70">{t('helperNote')}</p>
      <div className="mt-3 flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="সমুদ্র, পাহাড়, চা, হাওর…" aria-label="ভ্রমণ সহায়ক" className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-sm text-ink outline-none placeholder:text-muted" />
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-coral text-white"><I name="search" /></span>
      </div>
      {q.trim() && (
        <div className="mt-3 space-y-2">
          {hits.length ? hits.map((p) => (
            <Link key={p.slug} to={`/place/${p.slug}`} className="flex items-center justify-between gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-teal-deep">
              <span>{p.title} <span className="font-normal text-muted">· {p.district}</span></span>
              <I name="arrow" className="h-4 w-4 shrink-0" />
            </Link>
          )) : <p className="rounded-2xl bg-white/15 px-4 py-2.5 text-sm text-white">এই শব্দে কিছু মিলল না — “সমুদ্র”, “পাহাড়”, “চা” বা “হাওর” লিখে দেখুন।</p>}
        </div>
      )}
    </div>
  )
}

const TOOLS = [
  { n: '০১', icon: 'map', to: '/map', title: 'ভ্রমণ ম্যাপ', desc: 'যে জেলায় গেছেন চিহ্ন দিন — ৬৪ জেলার মধ্যে কতটা ঘোরা হয়েছে দেখুন।' },
  { n: '০২', icon: 'book', to: '/guide', title: 'ট্যুর গাইড', desc: '৬৪ জেলার গাইড — কী দেখবেন, কিভাবে যাবেন, বিখ্যাত খাবার।' },
  { n: '০৩', icon: 'plan', to: '/plan', title: 'ট্রিপ প্ল্যানার', desc: 'গন্তব্য, দিন আর মানুষ বেছে দিনভিত্তিক পরিকল্পনা আর আনুমানিক বাজেট বানান।' },
  { n: '০৪', icon: 'train', to: '/train', title: 'ট্রেনের সময়', desc: 'জনপ্রিয় আন্তঃনগর ট্রেনের নমুনা সময়সূচী — খুঁজে দেখুন।' },
  { n: '০৫', icon: 'compass', to: '/tourist-map', title: 'পর্যটন ম্যাপ', desc: 'সৈকত, পাহাড়, বন, হাওর আর ঐতিহ্য — ধরন অনুযায়ী জায়গা খুঁজুন।' },
  { n: '০৬', icon: 'food', to: '/famous', title: 'বিখ্যাত খাবার ও পণ্য', desc: 'জেলা অনুযায়ী বাংলাদেশের বিখ্যাত খাবার আর পণ্য।' },
  { n: '০৭', icon: 'quiz', to: '/quiz', title: 'কুইজ', desc: 'সাধারণ কুইজ, জায়গা চেনা, ম্যাপ পাজল আর দূরত্বের খেলা — ৪টি মোড।' },
]

export default function Home() {
  const { t } = useLang()
  const [visited] = useLocal('sb-visited', [])
  const visitedCount = DISTRICTS.filter((d) => visited.includes(d.slug)).length
  const pct = Math.round((visitedCount / 64) * 100)
  const divisionsVisited = DIVISIONS.filter((dv) => DISTRICTS.some((d) => d.division === dv.name && visited.includes(d.slug))).length

  return (
    <div>
      {/* Hero */}
      <section className="relative -mt-20 overflow-hidden bg-teal-dark pt-28 pb-12 text-white sm:pt-32">
        <img src={HERO_IMG} alt="বাংলাদেশের সবুজ চা-বাগান ও পাহাড়" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-dark via-teal-dark/40 to-teal-dark/30" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1300px] gap-8 px-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <Eyebrow light>{t('heroEyebrow')}</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold leading-tight xs:text-[2.6rem] sm:text-5xl lg:text-6xl 3xl:text-7xl">
              {t('heroTitleA')}<br /><span className="grad-text bg-none text-leaf">{t('heroTitleB')}</span>
            </h1>
            <p className="mt-4 max-w-xl text-white/85">{t('heroSub')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Btn to="/map">ভ্রমণ ম্যাপ দেখুন</Btn>
              <Btn to="/guide" variant="dark">৬৪ জেলার গাইড</Btn>
            </div>
          </div>
          <Suggester />
        </div>
      </section>

      {/* Stats row — only counts we actually build */}
      <section className="mx-auto max-w-[1300px] px-4 pt-10" aria-label="পরিসংখ্যান">
        <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 ml:gap-4 lg:grid-cols-4 lt:grid-cols-4">
          {[
            { n: bnNum(64), label: 'জেলার গাইড', sub: 'সব জেলার আলাদা পেজ' },
            { n: bnNum(PLACES.length), label: 'জনপ্রিয় জায়গা', sub: 'বিস্তারিত গাইডসহ' },
            { n: bnNum(TRAINS.length), label: 'ট্রেনের তালিকা', sub: 'নমুনা সময়সূচী' },
            { n: bnNum(8), label: 'বিভাগ', sub: 'সব বিভাগের গাইড' },
          ].map((s) => (
            <Card key={s.label} className="text-center">
              <p className="text-3xl font-bold text-teal-deep sm:text-4xl">{s.n}</p>
              <p className="mt-1 font-bold">{s.label}</p>
              <p className="text-sm text-muted">{s.sub}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Tools 01-07 */}
      <section className="mx-auto max-w-[1300px] px-4 pt-14">
        <SectionHead eyebrow="টুলবক্স" title={t('toolsTitle')} sub="নম্বর ধরে ধরে দেখুন — প্রতিটা টুলেই ছোট প্রিভিউ আছে, ভেতরে গেলে পুরো টুলটা কাজ করে।" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Card key={tool.n} className="flex flex-col">
              <div className="flex items-start justify-between">
                <span className="outline-num text-5xl">{tool.n}</span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint text-leaf-dark"><I name={tool.icon} /></span>
              </div>
              <Eyebrow>{tool.n === '০১' ? 'ভ্রমণ ম্যাপ' : tool.n === '০২' ? 'ট্যুর গাইড' : tool.n === '০৩' ? 'ট্রিপ প্ল্যানার' : tool.n === '০৪' ? 'ট্রেনের সময়' : tool.n === '০৫' ? 'পর্যটন ম্যাপ' : tool.n === '০৬' ? 'বিখ্যাত খাবার' : 'কুইজ'}</Eyebrow>
              <h3 className="mt-1 text-xl font-bold text-teal-deep">{tool.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted">{tool.desc}</p>
              {tool.n === '০১' && (
                <div className="mt-4 rounded-2xl bg-mint p-3">
                  <div className="flex justify-between text-sm font-bold text-teal-deep"><span>ঘোরা হয়েছে</span><span>{bnNum(visitedCount)}/৬৪ · {bnNum(pct)}%</span></div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-leaf transition-all" style={{ width: `${pct}%` }} /></div>
                  <p className="mt-2 text-xs text-muted">{bnNum(divisionsVisited)}টি বিভাগে ঘোরা হয়েছে (এই ডিভাইসে সংরক্ষিত)।</p>
                </div>
              )}
              {tool.n === '০২' && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {['ঢাকা', 'কক্সবাজার', 'সিলেট'].map((d) => <span key={d} className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-teal-deep">{d}</span>)}
                  <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-muted">+ আরও ৬১টি</span>
                </div>
              )}
              {tool.n === '০৪' && (
                <div className="mt-4 space-y-1.5 text-sm">
                  {TRAINS.slice(0, 3).map((tr) => <p key={tr.name} className="flex justify-between gap-2 rounded-xl bg-mint px-3 py-2"><span className="font-bold text-teal-deep">{tr.name}</span><span className="text-muted">{tr.route}</span></p>)}
                </div>
              )}
              {tool.n === '০৫' && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {['সৈকত', 'পাহাড়', 'বন', 'হাওর', 'ঐতিহ্য'].map((c) => <span key={c} className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-teal-deep">{c}</span>)}
                </div>
              )}
              {tool.n === '০৬' && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {FOODS.slice(0, 3).map((f) => <span key={f.food} className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-teal-deep">{f.food}</span>)}
                </div>
              )}
              {tool.n === '০৭' && (
                <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs font-bold">
                  <span className="rounded-xl bg-lavender px-2 py-2 text-teal-deep">সাধারণ কুইজ</span>
                  <span className="rounded-xl bg-lavender px-2 py-2 text-teal-deep">জায়গা চেনা</span>
                  <span className="rounded-xl bg-lavender px-2 py-2 text-teal-deep">ম্যাপ পাজল</span>
                  <span className="rounded-xl bg-lavender px-2 py-2 text-teal-deep">দূরত্বের খেলা</span>
                </div>
              )}
              <Link to={tool.to} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-coral">খুলুন <I name="arrow" className="h-4 w-4" /></Link>
            </Card>
          ))}
          <Card className="flex flex-col justify-center bg-teal-deep text-white">
            <h3 className="text-xl font-bold">শুরু করবেন কোথা থেকে?</h3>
            <p className="mt-2 text-sm text-white/80">প্রথমে ভ্রমণ ম্যাপে নিজের ঘোরা জেলাগুলো চিহ্ন দিন, তারপর পছন্দের জেলার গাইড পড়ুন।</p>
            <div className="mt-4"><Btn to="/map">ম্যাপ খুলুন</Btn></div>
          </Card>
        </div>
      </section>

      {/* Map band */}
      <section className="mt-16 bg-white py-14">
        <div className="mx-auto max-w-[1300px] px-4">
          <SectionHead eyebrow="ম্যাপ" title={t('mapTitle')} sub="বিভাগ অনুযায়ী কতটি জেলা আছে — এক নজরে দেখুন।" />
          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {DIVISIONS.map((d) => (
              <div key={d.slug} className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-right text-sm font-bold text-teal-deep">{d.name}</span>
                <div className="h-8 flex-1 overflow-hidden rounded-full bg-mint">
                  <div className="flex h-full items-center rounded-full bg-leaf px-3 text-sm font-bold text-white" style={{ width: `${(d.districts / 13) * 100}%` }}>{bnNum(d.districts)}টি জেলা</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">মোট {bnNum(64)}টি জেলা · {bnNum(8)}টি বিভাগ। বিস্তারিত দেখতে <Link to="/map" className="font-bold text-coral">ভ্রমণ ম্যাপ</Link> খুলুন।</p>
        </div>
      </section>

      {/* App section — honest */}
      <section className="mx-auto max-w-[1300px] px-4 pt-14">
        <Card className="grid gap-6 bg-lavender p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <Eyebrow>{t('appTitle')}</Eyebrow>
            <h2 className="mt-2 text-2xl font-bold text-teal-deep sm:text-3xl">SeenBangladesh অ্যাপ — শীঘ্রই আসছে</h2>
            <p className="mt-2 max-w-xl text-muted">অ্যান্ড্রয়েড অ্যাপটি এখনো তৈরি হয়নি। তৈরি হলে এখানেই ডাউনলোডের লিংক দেওয়া হবে। এখন ওয়েবসাইট থেকেই ম্যাপ, গাইড আর কুইজ ব্যবহার করা যাবে।</p>
          </div>
          <div className="flex items-center gap-3 rounded-3xl bg-white px-5 py-4 shadow-sm">
            <I name="phone" className="h-8 w-8 text-leaf-dark" />
            <div><p className="font-bold text-teal-deep">অ্যাপ আসেনি এখনো</p><p className="text-sm text-muted">কোনো ডাউনলোড সংখ্যা নেই</p></div>
          </div>
        </Card>
      </section>

      {/* Blog */}
      <section className="mx-auto max-w-[1300px] px-4 pt-14">
        <SectionHead eyebrow={t('diaryTitle')} title="ভ্রমণ ডায়েরি থেকে" sub="ভ্রমণের গাইড আর অভিজ্ঞতার লেখা — SeenBangladesh-এর নিজের লেখা।" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {BLOG_POSTS.map((b) => (
            <Card key={b.slug} className="overflow-hidden p-0">
              <img src={b.img} alt={b.title} className="h-44 w-full object-cover" loading="lazy" />
              <div className="p-5">
                <h3 className="text-lg font-bold text-teal-deep">{b.title}</h3>
                <p className="mt-1 text-sm text-muted">{b.excerpt}</p>
                <Link to={`/blog/${b.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-coral">পড়ুন <I name="arrow" className="h-4 w-4" /></Link>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-6 text-center"><Btn to="/blog" variant="dark">সব লেখা দেখুন</Btn></div>
      </section>
    </div>
  )
}
