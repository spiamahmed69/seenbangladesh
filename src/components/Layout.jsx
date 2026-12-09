import { createContext, useContext, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { I } from './ui.jsx'

const STR = {
  bn: {
    navMap: 'ম্যাপ', navGuide: 'গাইড', navPlan: 'প্ল্যানার', navTrain: 'ট্রেন', navFood: 'খাবার', navQuiz: 'কুইজ', navBlog: 'ব্লগ', navStore: 'স্টোর',
    heroEyebrow: 'বাংলাদেশের ভ্রমণ গাইড', heroTitleA: 'বাংলাদেশকে আবার', heroTitleB: 'নতুন করে চিনুন', heroSub: '৬৪ জেলার গাইড, ভ্রমণ ম্যাপ, ট্রিপ প্ল্যানার আর কুইজ — বাংলাদেশ ঘোরার সবকিছু এক জায়গায়, সহজ বাংলায়।',
    helperTitle: 'ভ্রমণ সহায়ক', helperNote: 'সহজ সহায়ক — আসল এআই নয়। শব্দ লিখলে মিলে যাওয়া জায়গা দেখাবে।',
    toolsTitle: 'ভ্রমণের সবকিছু, এক জায়গায়',
    mapTitle: 'ম্যাপে বাংলাদেশকে জানুন', appTitle: 'অ্যান্ড্রয়েড অ্যাপ', diaryTitle: 'ভ্রমণ ডায়েরি',
    footerTag: 'বাংলাদেশের ৬৪ জেলার ভ্রমণ তথ্য সহজ বাংলায়।',
  },
  en: {
    navMap: 'Map', navGuide: 'Guide', navPlan: 'Planner', navTrain: 'Train', navFood: 'Food', navQuiz: 'Quiz', navBlog: 'Blog', navStore: 'Store',
    heroEyebrow: 'Bangladesh Travel Guide', heroTitleA: 'Discover Bangladesh', heroTitleB: 'all over again', heroSub: 'Guides to all 64 districts, travel maps, a trip planner and quizzes — everything about travelling Bangladesh in one place, in simple Bengali.',
    helperTitle: 'Travel Helper', helperNote: 'A simple helper — not real AI. Type a word and it shows matching places.',
    toolsTitle: 'Everything for travel, in one place',
    mapTitle: 'Know Bangladesh on the map', appTitle: 'Android App', diaryTitle: 'Travel Diary',
    footerTag: 'Travel information for all 64 districts of Bangladesh, in simple Bengali.',
  },
}

const LangCtx = createContext({ lang: 'bn', setLang: () => {}, t: (k) => STR.bn[k] || k })
export const useLang = () => useContext(LangCtx)

const NAV = [
  { to: '/map', key: 'navMap', icon: 'map' },
  { to: '/guide', key: 'navGuide', icon: 'book' },
  { to: '/plan', key: 'navPlan', icon: 'plan' },
  { to: '/train', key: 'navTrain', icon: 'train' },
  { to: '/famous', key: 'navFood', icon: 'food' },
  { to: '/quiz', key: 'navQuiz', icon: 'quiz' },
  { to: '/blog', key: 'navBlog', icon: 'book' },
  { to: '/store', key: 'navStore', icon: 'star' },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="SeenBangladesh হোম">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" /><circle cx="12" cy="11" r="2.2" fill="#E5484D" stroke="none" />
        </svg>
      </span>
      <span className="text-lg font-bold leading-none text-teal-deep">Seen<span className="text-leaf-dark">Bangladesh</span></span>
    </Link>
  )
}

export default function Layout() {
  const [lang, setLang] = useState('bn')
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const t = (k) => (STR[lang] && STR[lang][k]) || STR.bn[k] || k
  const close = () => setOpen(false)

  return (
    <LangCtx.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen">
        <header className="sticky top-3 z-50 mx-auto max-w-[1300px] px-3 sm:px-4 xl:max-w-[1360px] 2xl:max-w-[1440px] 3xl:max-w-[1560px]">
          <div className="flex items-center justify-between gap-2 rounded-full bg-white/95 py-2 pl-3 pr-2 shadow-[0_10px_30px_rgba(11,61,46,0.15)] backdrop-blur">
            <Logo />
            <nav className="hidden items-center gap-1 lg:flex" aria-label="প্রধান ন্যাভিগেশন">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} className={({ isActive }) => `rounded-full px-3 py-2 text-sm font-bold ${isActive ? 'bg-mint-dark text-teal-deep' : 'text-teal-deep/80 hover:bg-mint'}`}>
                  {t(n.key)}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <div className="flex rounded-full border border-teal-deep/15 p-0.5 text-xs font-bold" role="group" aria-label="ভাষা">
                <button type="button" onClick={() => setLang('bn')} className={`rounded-full px-3 py-1.5 ${lang === 'bn' ? 'bg-teal-deep text-white' : 'text-teal-deep'}`}>বাংলা</button>
                <button type="button" onClick={() => setLang('en')} className={`rounded-full px-3 py-1.5 ${lang === 'en' ? 'bg-teal-deep text-white' : 'text-teal-deep'}`}>EN</button>
              </div>
              <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-teal-deep text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="মেনু" aria-expanded={open}>
                <I name={open ? 'x' : 'menu'} />
              </button>
            </div>
          </div>
          {open && (
            <nav className="mt-2 rounded-3xl bg-white p-3 shadow-xl lg:hidden" aria-label="মোবাইল মেনু">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} onClick={close} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold ${isActive ? 'bg-mint-dark text-teal-deep' : 'text-teal-deep/85 hover:bg-mint'}`}>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint text-leaf-dark"><I name={n.icon} className="h-5 w-5" /></span>
                  {t(n.key)}
                </NavLink>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-teal-deep/10 pt-3">
                <Link to="/tourist-map" onClick={close} className="rounded-2xl bg-mint px-3 py-2.5 text-center text-sm font-bold text-teal-deep">পর্যটন ম্যাপ</Link>
                <Link to="/explore" onClick={close} className="rounded-2xl bg-mint px-3 py-2.5 text-center text-sm font-bold text-teal-deep">ঘুরে দেখুন</Link>
              </div>
            </nav>
          )}
        </header>

        <main key={pathname}>
          <Outlet />
        </main>

        <footer className="mt-16 bg-teal-deep text-white">
          <div className="mx-auto grid max-w-[1300px] gap-10 px-4 py-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:max-w-[1360px] 2xl:max-w-[1440px] 3xl:max-w-[1560px]">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-white">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" /><circle cx="12" cy="11" r="2.2" fill="#E5484D" stroke="none" /></svg>
                </span>
                <span className="text-lg font-bold">Seen<span className="text-leaf">Bangladesh</span></span>
              </div>
              <p className="mt-3 max-w-sm text-sm text-white/75">{t('footerTag')}</p>
              <p className="mt-3 text-sm text-white/60">জরুরি প্রয়োজনে: ৯৯৯ (জাতীয় জরুরি সেবা)</p>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white/90">ম্যাপ</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                <li><Link to="/map">ভ্রমণ ম্যাপ</Link></li>
                <li><Link to="/world">বিশ্ব ম্যাপ</Link></li>
                <li><Link to="/photomap">ফটো ম্যাপ</Link></li>
                <li><Link to="/passport">ট্রাভেল পাসপোর্ট</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white/90">ভ্রমণ</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                <li><Link to="/guide">৬৪ জেলার গাইড</Link></li>
                <li><Link to="/plan">ট্রিপ প্ল্যানার</Link></li>
                <li><Link to="/train">ট্রেনের সময়</Link></li>
                <li><Link to="/tourist-map">পর্যটন ম্যাপ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white/90">কুইজ ও আরও</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                <li><Link to="/quiz">ভ্রমণ কুইজ</Link></li>
                <li><Link to="/guess">জায়গা চেনার খেলা</Link></li>
                <li><Link to="/famous">বিখ্যাত খাবার</Link></li>
                <li><Link to="/store">স্টোর</Link></li>
                <li><Link to="/blog">ভ্রমণ ডায়েরি</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/15">
            <div className="mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-3 px-4 py-4 text-sm text-white/70 sm:flex-row">
              <p>© SeenBangladesh ২০২৬ · সর্বস্বত্ব সংরক্ষিত</p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/privacy">প্রাইভেসি</Link>
                <Link to="/terms">শর্তাবলী</Link>
                <Link to="/refund">রিফান্ড</Link>
                <Link to="/contact">যোগাযোগ</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </LangCtx.Provider>
  )
}
