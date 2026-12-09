import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FARTHEST_PAIRS, GUESS_PLACES, PUZZLE_PAIRS, QUIZ_QUESTIONS } from '../data/content.js'
import { DIVISIONS } from '../data/districts.js'
import { Btn, Card, Eyebrow, SectionHead, bnNum, useLocal } from '../components/ui.jsx'

export function QuizPage() {
  return (
    <div className="mx-auto max-w-[1000px] px-4 pt-10">
      <SectionHead eyebrow="০৭ · কুইজ" title="ভ্রমণ কুইজ" sub="৪টি মোড — সব খেলাই এই ডিভাইসেই চলে, কোনো নাম বা স্কোর কোথাও পাঠানো হয় না।" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          { to: '/quiz', title: 'সাধারণ কুইজ', desc: 'বাংলাদেশ ভ্রমণ নিয়ে ১০টি প্রশ্ন।', mode: 'general' },
          { to: '/guess', title: 'জায়গা চেনার খেলা', desc: 'বর্ণনা পড়ে জায়গাটা চিনুন।', mode: 'guess' },
          { to: '/puzzle', title: 'ম্যাপ পাজল', desc: 'জেলার সঙ্গে বিভাগ মেলান।', mode: 'puzzle' },
          { to: '/farthest', title: 'সবচেয়ে দূরের জেলা', desc: 'ঢাকা থেকে কোন জেলাটা দূরে?', mode: 'farthest' },
        ].map((m) => (
          <Card key={m.mode}>
            <Eyebrow>কুইজ মোড</Eyebrow>
            <h3 className="mt-1 text-xl font-bold text-teal-deep">{m.title}</h3>
            <p className="mt-1 text-sm text-muted">{m.desc}</p>
            <div className="mt-4"><Btn to={m.to}>খেলুন</Btn></div>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted">স্কোর দেখতে <Link to="/leaderboard" className="font-bold text-coral">লিডারবোর্ড</Link> খুলুন — শুধু এই ডিভাইসের স্কোর।</p>
      <div className="mt-10 border-t border-teal-deep/10 pt-6">
        <GeneralQuizPage />
      </div>
    </div>
  )
}

export function GeneralQuizPage() {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)
  const [done, setDone] = useState(false)
  const [best, setBest] = useLocal('sb-quiz-best', 0)
  const q = QUIZ_QUESTIONS[i]
  const pick = (idx) => {
    if (picked !== null) return
    setPicked(idx)
    const s = score + (idx === q.a ? 1 : 0)
    setScore(s)
    if (i === QUIZ_QUESTIONS.length - 1) {
      setDone(true)
      if (s > best) setBest(s)
    }
  }
  const next = () => { setI(i + 1); setPicked(null) }
  const restart = () => { setI(0); setScore(0); setPicked(null); setDone(false) }
  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-10 text-center">
        <SectionHead eyebrow="সাধারণ কুইজ" title="ফলাফল" sub="" />
        <Card className="mt-6"><p className="text-5xl font-bold text-teal-deep">{bnNum(score)}/{bnNum(QUIZ_QUESTIONS.length)}</p><p className="mt-2 text-muted">সেরা স্কোর: {bnNum(Math.max(best, score))}/১০ (এই ডিভাইসে)</p>
        <div className="mt-4 flex justify-center gap-2"><Btn onClick={restart}>আবার খেলুন</Btn><Btn to="/leaderboard" variant="dark">লিডারবোর্ড</Btn></div></Card>
      </div>
    )
  }
  return (
    <div className="mx-auto max-w-2xl px-4 pt-10">
      <SectionHead eyebrow="সাধারণ কুইজ" title={`প্রশ্ন ${bnNum(i + 1)} / ${bnNum(QUIZ_QUESTIONS.length)}`} sub={`স্কোর: ${bnNum(score)}`} />
      <Card className="mt-6">
        <h2 className="text-xl font-bold text-teal-deep">{q.q}</h2>
        <div className="mt-4 space-y-2">
          {q.opts.map((o, idx) => {
            const isRight = picked !== null && idx === q.a
            const isWrong = picked === idx && idx !== q.a
            return (
              <button key={o} type="button" onClick={() => pick(idx)} className={`w-full rounded-2xl border px-4 py-3 text-left font-bold ${isRight ? 'border-leaf bg-mint-dark text-teal-deep' : isWrong ? 'border-coral bg-[#FFF0F0] text-coral' : 'border-teal-deep/15 bg-white text-teal-deep hover:border-leaf'}`}>
                {o} {isRight ? ' — সঠিক' : isWrong ? ' — ভুল' : ''}
              </button>
            )
          })}
        </div>
        {picked !== null && i < QUIZ_QUESTIONS.length - 1 && <div className="mt-4"><Btn onClick={next}>পরের প্রশ্ন</Btn></div>}
      </Card>
    </div>
  )
}

export function GuessPage() {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)
  const [done, setDone] = useState(false)
  const [best, setBest] = useLocal('sb-guess-best', 0)
  const g = GUESS_PLACES[i]
  const pick = (idx) => {
    if (picked !== null) return
    setPicked(idx)
    const s = score + (idx === g.a ? 1 : 0)
    setScore(s)
    if (i === GUESS_PLACES.length - 1) { setDone(true); if (s > best) setBest(s) }
  }
  const next = () => { setI(i + 1); setPicked(null) }
  if (done) return <div className="mx-auto max-w-2xl px-4 pt-10 text-center"><SectionHead eyebrow="জায়গা চেনার খেলা" title="ফলাফল" sub="" /><Card className="mt-6"><p className="text-5xl font-bold text-teal-deep">{bnNum(score)}/{bnNum(GUESS_PLACES.length)}</p><p className="mt-2 text-muted">সেরা স্কোর: {bnNum(Math.max(best, score))} (এই ডিভাইসে)</p><div className="mt-4"><Btn onClick={() => { setI(0); setScore(0); setPicked(null); setDone(false) }}>আবার খেলুন</Btn></div></Card></div>
  return (
    <div className="mx-auto max-w-2xl px-4 pt-10">
      <SectionHead eyebrow="জায়গা চেনার খেলা" title={`ধাঁধা ${bnNum(i + 1)} / ${bnNum(GUESS_PLACES.length)}`} sub={`স্কোর: ${bnNum(score)}`} />
      <Card className="mt-6">
        <p className="text-lg text-teal-deep">{g.hint}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {g.opts.map((o, idx) => {
            const isRight = picked !== null && idx === g.a
            const isWrong = picked === idx && idx !== g.a
            return <button key={o} type="button" onClick={() => pick(idx)} className={`rounded-2xl border px-4 py-3 font-bold ${isRight ? 'border-leaf bg-mint-dark' : isWrong ? 'border-coral bg-[#FFF0F0] text-coral' : 'border-teal-deep/15 bg-white hover:border-leaf'}`}>{o}</button>
          })}
        </div>
        {picked !== null && i < GUESS_PLACES.length - 1 && <div className="mt-4"><Btn onClick={next}>পরের ধাঁধা</Btn></div>}
      </Card>
    </div>
  )
}

export function PuzzlePage() {
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [best, setBest] = useLocal('sb-puzzle-best', 0)
  const score = PUZZLE_PAIRS.filter((p) => answers[p.district] === p.division).length
  const check = () => { setChecked(true); if (score > best) setBest(score) }
  return (
    <div className="mx-auto max-w-2xl px-4 pt-10">
      <SectionHead eyebrow="ম্যাপ পাজল" title="জেলার সঙ্গে বিভাগ মেলান" sub="প্রতিটা জেলার সঠিক বিভাগ বেছে নিন, তারপর যাচাই করুন।" />
      <Card className="mt-6">
        <div className="space-y-3">
          {PUZZLE_PAIRS.map((p) => (
            <div key={p.district} className="flex flex-col gap-2 rounded-2xl bg-mint p-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-bold text-teal-deep">{p.district}</span>
              <select value={answers[p.district] || ''} onChange={(e) => setAnswers({ ...answers, [p.district]: e.target.value })} className="rounded-full border border-teal-deep/15 bg-white px-3 py-2 outline-none" aria-label={`${p.district} জেলার বিভাগ`}>
                <option value="">বিভাগ বেছে নিন</option>
                {DIVISIONS.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
              </select>
              {checked && <span className={`text-sm font-bold ${answers[p.district] === p.division ? 'text-leaf-dark' : 'text-coral'}`}>{answers[p.district] === p.division ? 'সঠিক' : `সঠিক উত্তর: ${p.division}`}</span>}
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Btn onClick={check}>যাচাই করুন</Btn>
          {checked && <p className="font-bold text-teal-deep">স্কোর: {bnNum(score)}/{bnNum(PUZZLE_PAIRS.length)} · সেরা: {bnNum(Math.max(best, score))}</p>}
        </div>
      </Card>
    </div>
  )
}

export function FarthestPage() {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)
  const [done, setDone] = useState(false)
  const [best, setBest] = useLocal('sb-farthest-best', 0)
  const pair = FARTHEST_PAIRS[i]
  const far = pair.a.km >= pair.b.km ? 'a' : 'b'
  const pick = (side) => {
    if (picked !== null) return
    setPicked(side)
    const s = score + (side === far ? 1 : 0)
    setScore(s)
    if (i === FARTHEST_PAIRS.length - 1) { setDone(true); if (s > best) setBest(s) }
  }
  const next = () => { setI(i + 1); setPicked(null) }
  if (done) return <div className="mx-auto max-w-2xl px-4 pt-10 text-center"><SectionHead eyebrow="দূরত্বের খেলা" title="ফলাফল" sub="" /><Card className="mt-6"><p className="text-5xl font-bold text-teal-deep">{bnNum(score)}/{bnNum(FARTHEST_PAIRS.length)}</p><p className="mt-2 text-muted">সেরা স্কোর: {bnNum(Math.max(best, score))} (এই ডিভাইসে)</p><div className="mt-4"><Btn onClick={() => { setI(0); setScore(0); setPicked(null); setDone(false) }}>আবার খেলুন</Btn></div></Card></div>
  return (
    <div className="mx-auto max-w-2xl px-4 pt-10">
      <SectionHead eyebrow="দূরত্বের খেলা" title="ঢাকা থেকে কোনটা দূরে?" sub={`রাউন্ড ${bnNum(i + 1)} / ${bnNum(FARTHEST_PAIRS.length)} · স্কোর: ${bnNum(score)}`} />
      <p className="mt-4 text-center text-sm text-muted">দূরত্ব আনুমানিক সড়কপথের হিসাব — যাচাইকৃত সরকারি তথ্য নয়।</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {[{ side: 'a', d: pair.a }, { side: 'b', d: pair.b }].map(({ side, d }) => (
          <button key={side} type="button" onClick={() => pick(side)} className={`rounded-3xl border p-6 text-center font-bold ${picked === side ? (side === far ? 'border-leaf bg-mint-dark' : 'border-coral bg-[#FFF0F0] text-coral') : 'border-teal-deep/15 bg-white hover:border-leaf'}`}>
            <span className="text-2xl text-teal-deep">{d.name}</span>
            {picked !== null && <span className="mt-2 block text-sm text-muted">আনুমানিক {bnNum(d.km)} কিমি</span>}
          </button>
        ))}
      </div>
      {picked !== null && i < FARTHEST_PAIRS.length - 1 && <div className="mt-4 text-center"><Btn onClick={next}>পরের রাউন্ড</Btn></div>}
    </div>
  )
}

export function LeaderboardPage() {
  const [quizBest] = useLocal('sb-quiz-best', 0)
  const [guessBest] = useLocal('sb-guess-best', 0)
  const [puzzleBest] = useLocal('sb-puzzle-best', 0)
  const [farthestBest] = useLocal('sb-farthest-best', 0)
  const rows = [
    { mode: 'সাধারণ কুইজ', score: `${bnNum(quizBest)}/১০` },
    { mode: 'জায়গা চেনার খেলা', score: `${bnNum(guessBest)}/${bnNum(6)}` },
    { mode: 'ম্যাপ পাজল', score: `${bnNum(puzzleBest)}/${bnNum(8)}` },
    { mode: 'দূরত্বের খেলা', score: `${bnNum(farthestBest)}/${bnNum(5)}` },
  ]
  return (
    <div className="mx-auto max-w-2xl px-4 pt-10">
      <SectionHead eyebrow="লিডারবোর্ড" title="লিডারবোর্ড — এই ডিভাইসে" sub="এখানে শুধু এই ডিভাইসে খেলা আপনার সেরা স্কোর দেখা যায়। অন্য কারো নাম বা স্কোর এখানে নেই।" />
      <Card className="mt-8">
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.mode} className="flex items-center justify-between rounded-2xl bg-mint px-4 py-3">
              <span className="font-bold text-teal-deep">{r.mode}</span><span className="font-bold">{r.score}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">স্কোর বাড়াতে কুইজগুলো আবার খেলুন।</p>
        <div className="mt-4"><Btn to="/quiz">কুইজ খেলুন</Btn></div>
      </Card>
    </div>
  )
}
