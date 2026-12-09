import { Link, useParams } from 'react-router-dom'
import { BLOG_POSTS } from '../data/content.js'
import { Card, I, SectionHead } from '../components/ui.jsx'

export function BlogPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 pt-10">
      <SectionHead eyebrow="ভ্রমণ ডায়েরি" title="ভ্রমণ ডায়েরি" sub="ভ্রমণের গাইড আর অভিজ্ঞতার লেখা — SeenBangladesh-এর নিজের লেখা।" />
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
    </div>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const b = BLOG_POSTS.find((x) => x.slug === slug)
  if (!b) return <div className="mx-auto max-w-2xl px-4 pt-16 text-center"><h1 className="text-2xl font-bold text-teal-deep">লেখাটি পাওয়া যায়নি</h1><Link to="/blog" className="mt-4 inline-block font-bold text-coral">ভ্রমণ ডায়েরি দেখুন</Link></div>
  return (
    <div className="mx-auto max-w-[800px] px-4 pt-10">
      <p className="text-sm text-muted"><Link to="/blog" className="font-bold text-coral">ভ্রমণ ডায়েরি</Link></p>
      <h1 className="mt-2 text-3xl font-bold text-teal-deep sm:text-4xl">{b.title}</h1>
      <img src={b.img} alt={b.title} className="mt-5 h-64 w-full rounded-3xl object-cover sm:h-80" />
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/90">
        {b.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="mt-8 flex gap-2">
        <Link to="/blog" className="font-bold text-coral">← সব লেখা</Link>
      </div>
    </div>
  )
}
