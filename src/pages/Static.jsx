import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Btn, Card, SectionHead } from '../components/ui.jsx'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[800px] px-4 pt-10">
      <SectionHead eyebrow="আমাদের সম্পর্কে" title="SeenBangladesh কী?" sub="" />
      <Card className="mt-6">
        <p className="leading-relaxed">SeenBangladesh বানানো হয়েছে একটাই কারণে — বাংলাদেশের ৬৪ জেলার ভ্রমণ তথ্য যেন সহজ বাংলায়, এক জায়গায় পাওয়া যায়। এখানে জেলার গাইড, ভ্রমণ ম্যাপ, ট্রিপ প্ল্যানার, ট্রেনের নমুনা সময়সূচী, বিখ্যাত খাবারের তালিকা আর কুইজ আছে।</p>
        <p className="mt-3 leading-relaxed">আমরা নিজেরা ঘুরে, পড়ে আর যাচাই করে গাইড লিখি। কোনো তথ্য নিশ্চিত না হলে সেটা আনুমানিক বলে দিই, আর ভ্রমণের আগে যাচাই করতে বলি। এই সাইটে কোনো বানানো সংখ্যা, রিভিউ বা ডাউনলোডের দাবি নেই।</p>
      </Card>
    </div>
  )
}

function Legal({ title, children }) {
  return (
    <div className="mx-auto max-w-[800px] px-4 pt-10">
      <SectionHead eyebrow="SeenBangladesh" title={title} sub="" />
      <Card className="mt-6 space-y-3 leading-relaxed">{children}</Card>
    </div>
  )
}

export function PrivacyPage() {
  return <Legal title="প্রাইভেসি পলিসি">
    <p>SeenBangladesh আপনার কোনো ব্যক্তিগত তথ্য সংগ্রহ করে না। ভ্রমণ ম্যাপে চিহ্ন দেওয়া জেলা, কুইজের স্কোর আর সংরক্ষিত খাবারের তালিকা শুধু আপনার ডিভাইসের ব্রাউজারে (localStorage) থাকে — আমাদের সার্ভারে পাঠানো হয় না।</p>
    <p>যোগাযোগ ফর্মটি ডেমো — ফর্ম থেকে কিছু পাঠানো বা সংরক্ষণ করা হয় না, কারণ এই সাইটের কোনো ব্যাকএন্ড নেই।</p>
  </Legal>
}

export function TermsPage() {
  return <Legal title="শর্তাবলী">
    <p>এই সাইটের সব লেখা SeenBangladesh-এর নিজের লেখা। জায়গার নাম ও সাধারণ তথ্য ছাড়া অন্য কোনো সাইটের লেখা এখানে ব্যবহার করা হয়নি।</p>
    <p>ট্রেনের সময়সূচী, ভ্রমণের তারিখ ও বাজেটের হিসাব আনুমানিক — ভ্রমণের আগে অফিসিয়াল উৎস থেকে যাচাই করে নিন। ভ্রমণে কোনো অসুবিধা হলে তার দায়িত্ব ভ্রমণকারীর।</p>
  </Legal>
}

export function RefundPage() {
  return <Legal title="রিফান্ড নীতি">
    <p>স্টোরের সব পণ্যের দাম নমুনা মূল্য, আর কার্ট শুধু এই পেজেই থাকে — কোনো অর্ডার নেওয়া হয় না, কোনো পেমেন্ট নেওয়া হয় না। তাই রিফান্ডের প্রশ্নই আসে না।</p>
    <p>ভবিষ্যতে যদি আসল পণ্য বিক্রি শুরু হয়, তখন এখানে পূর্ণ রিফান্ড নীতি দেওয়া হবে।</p>
  </Legal>
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  return (
    <div className="mx-auto max-w-[700px] px-4 pt-10">
      <SectionHead eyebrow="যোগাযোগ" title="যোগাযোগ করুন" sub="মতামত বা ভ্রমণ কাহিনী পাঠাতে চাইলে নিচের ফর্মটি ব্যবহার করুন।" />
      <Card className="mt-6">
        <p className="rounded-2xl bg-mint px-4 py-3 text-sm font-bold text-teal-deep">ডেমো ফর্ম — কিছু পাঠানো বা সংরক্ষণ করা হয় না।</p>
        {sent ? <p className="mt-4 font-bold text-teal-deep">ধন্যবাদ! (ডেমো — বার্তাটি কোথাও পাঠানো হয়নি।)</p> : (
          <form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <input required placeholder="আপনার নাম" aria-label="নাম" className="w-full rounded-2xl border border-teal-deep/15 px-4 py-3 outline-none" />
            <input type="email" placeholder="ইমেইল (ঐচ্ছিক)" aria-label="ইমেইল" className="w-full rounded-2xl border border-teal-deep/15 px-4 py-3 outline-none" />
            <textarea required rows={4} placeholder="আপনার বার্তা" aria-label="বার্তা" className="w-full rounded-2xl border border-teal-deep/15 px-4 py-3 outline-none" />
            <Btn type="submit">পাঠান</Btn>
          </form>
        )}
      </Card>
    </div>
  )
}

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pt-16 text-center">
      <h1 className="text-3xl font-bold text-teal-deep">পেজটি পাওয়া যায়নি</h1>
      <p className="mt-2 text-muted">ঠিকানাটা যাচাই করে আবার চেষ্টা করুন।</p>
      <div className="mt-6"><Btn to="/">হোমে ফিরুন</Btn></div>
    </div>
  )
}
