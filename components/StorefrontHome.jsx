'use client'

import { useRef, useState } from 'react'
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  ChevronRight,
  FlaskConical,
  HeartPulse,
  Leaf,
  PawPrint,
  Pill,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Truck,
  Upload,
} from 'lucide-react'
import { products } from '@/lib/catalog'
import { useStorefront } from '@/components/StorefrontProvider'

const categories = [
  { label: 'Medicines', note: 'Prescription & OTC', icon: Pill, color: 'bg-[#e2f2ef] text-[#0e6f67]', href: '/products?category=Supplements' },
  { label: 'Healthcare', note: 'Devices & essentials', icon: HeartPulse, color: 'bg-[#fff0e8] text-[#d75b3f]', href: '/products?category=Medical%20supplies' },
  { label: 'Beauty', note: 'Skin & hair care', icon: Sparkles, color: 'bg-[#f3edff] text-[#7652a6]', href: '/products?category=Skin%20care' },
  { label: 'Baby & Mom', note: 'For growing families', icon: Baby, color: 'bg-[#eaf3ff] text-[#4373a4]', href: '/products' },
  { label: 'Lab tests', note: 'At-home collection', icon: FlaskConical, color: 'bg-[#fff4d9] text-[#a46a0c]', href: '/services/lab-tests' },
  { label: 'Herbal care', note: 'Everyday wellbeing', icon: Leaf, color: 'bg-[#eaf5e7] text-[#4c8043]', href: '/products?category=Supplements' },
  { label: 'Doctor care', note: 'Talk to a professional', icon: Stethoscope, color: 'bg-[#fcecef] text-[#aa5368]', href: '/services/doctor' },
  { label: 'Pet care', note: 'Health for every paw', icon: PawPrint, color: 'bg-[#edf1f5] text-[#54677a]', href: '/products' },
]

const campaigns = [
  {
    eyebrow: 'Your health, made easier',
    title: 'Everyday care, delivered with care.',
    description: 'Shop trusted wellness essentials and get them delivered to your doorstep.',
    offer: 'Up to 30% off',
    image: 'photo-1556229010-6c3f2c9ca5f8',
  },
  {
    eyebrow: 'Small steps, brighter days',
    title: 'Wellness essentials for your routine.',
    description: 'Discover practical picks for everyday health and personal care.',
    offer: 'Everyday favorites',
    image: 'photo-1608248543803-ba4f8c70ae0b',
  },
  {
    eyebrow: 'Care for the whole family',
    title: 'Your trusted health shop, all in one place.',
    description: 'Find family care, pharmacy essentials, and helpful services.',
    offer: 'Explore the store',
    image: 'photo-1584308666744-24d5c474f2ae',
  },
]

function ProductRail({ items, onAddToCart }) {
  if (!items.length) {
    return <p className="py-10 text-center text-sm text-slate-500">No products match your search yet.</p>
  }

  return (
    <div className="product-rail flex gap-4 overflow-x-auto pb-3">
      {items.map((product) => (
        <article key={product.name} className="w-[214px] shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-md sm:w-[232px]">
          <div className="relative h-40 overflow-hidden bg-[#f3f7f5]">
            <img
              src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=560&q=80`}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
            <span className="absolute left-3 top-3 rounded-sm bg-[#e85b43] px-2 py-1 text-[10px] font-bold text-white">SAVE {Math.round((1 - product.price / product.oldPrice) * 100)}%</span>
          </div>
          <div className="p-3.5">
            <div className="mb-1 flex items-center gap-1 text-amber-500"><Star size={13} fill="currentColor" /><span className="text-xs font-semibold text-slate-600">{product.rating}</span></div>
            <a href={`/products/${product.slug}`} className="block truncate text-sm font-bold text-slate-900 hover:text-[#0e6f67]">{product.name}</a>
            <p className="mt-1 truncate text-xs text-slate-500">{product.detail}</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-base font-extrabold text-[#0e6f67]">৳{product.price}</span>
              <span className="text-xs text-slate-400 line-through">৳{product.oldPrice}</span>
            </div>
            <button type="button" onClick={() => onAddToCart(product)} className="mt-3 w-full rounded-md border border-[#0e6f67] py-2 text-xs font-bold text-[#0e6f67] transition-colors hover:bg-[#0e6f67] hover:text-white">ADD TO CART</button>
          </div>
        </article>
      ))}
    </div>
  )
}

function ProductSection({ title, eyebrow, items, onAddToCart, id }) {
  return (
    <section id={id} className="scroll-mt-64 border-b border-slate-100 py-8 sm:py-10">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          {eyebrow && <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0e6f67]">{eyebrow}</p>}
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{title}</h2>
        </div>
        <a href="/products" className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#0e6f67] sm:text-sm">View all <ArrowRight size={15} /></a>
      </div>
      <ProductRail items={items} onAddToCart={onAddToCart} />
    </section>
  )
}

export default function StorefrontHome() {
  const { addToCart } = useStorefront()
  const [activeCampaign, setActiveCampaign] = useState(0)
  const [prescriptionName, setPrescriptionName] = useState('')
  const [prescriptionError, setPrescriptionError] = useState('')
  const prescriptionInput = useRef(null)
  const campaign = campaigns[activeCampaign]

  function handlePrescriptionChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (file.size > 10 * 1024 * 1024) {
      setPrescriptionError('Choose a file smaller than 10 MB.')
      setPrescriptionName('')
      return
    }
    setPrescriptionName(file.name)
    setPrescriptionError('')
  }

  return (
    <main id="home" className="min-h-screen bg-white pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4">
        <section className="relative mt-4 min-h-[230px] overflow-hidden rounded-xl bg-[#164e49] sm:mt-6 sm:min-h-[280px]">
          <img
            src={`https://images.unsplash.com/${campaign.image}?auto=format&fit=crop&w=1800&q=85`}
            alt="Carefully selected skincare and wellness products"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-950/45" />
          <div className="relative flex min-h-[230px] max-w-xl flex-col justify-center px-6 py-8 text-white sm:min-h-[280px] sm:px-10">
            <span className="mb-3 w-fit rounded-sm bg-[#e85b43] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider">{campaign.eyebrow}</span>
            <h1 className="max-w-lg text-3xl font-extrabold leading-tight sm:text-4xl">{campaign.title}</h1>
            <p className="mt-2 max-w-md text-sm leading-6 text-white/90 sm:text-base">{campaign.description}</p>
            <a href="#best-picks" className="mt-5 flex w-fit items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#0e6f67] hover:bg-emerald-50">Explore best picks <ArrowRight size={16} /></a>
          </div>
          <div className="absolute bottom-4 right-5 hidden rounded-md bg-white/95 px-4 py-2 text-right text-[#0e6f67] sm:block">
            <span className="block text-[10px] font-bold uppercase tracking-wider">Selected essentials</span>
            <span className="text-lg font-extrabold">{campaign.offer}</span>
          </div>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-4">
            {campaigns.map((item, index) => (
              <button
                key={item.eyebrow}
                type="button"
                aria-label={`Show campaign ${index + 1}`}
                aria-pressed={activeCampaign === index}
                onClick={() => setActiveCampaign(index)}
                className={`h-2 rounded-full transition-all ${activeCampaign === index ? 'w-5 bg-white' : 'w-2 bg-white/60 hover:bg-white'}`}
              />
            ))}
          </div>
        </section>

        <section id="services" className="grid grid-cols-2 gap-3 border-b border-slate-100 py-5 sm:grid-cols-4 sm:gap-4 sm:py-6">
          {[
            { title: 'Order medicines', text: 'Browse health essentials', icon: Pill, href: '#best-picks', color: 'text-[#0e6f67] bg-[#e4f3ef]' },
            { title: 'Upload prescription', text: 'We will help with the rest', icon: Upload, href: '#prescription', color: 'text-[#d75b3f] bg-[#fff0e8]' },
            { title: 'Book a lab test', text: 'Sample collection at home', icon: FlaskConical, href: '/services/lab-tests', color: 'text-[#8061a3] bg-[#f3edff]' },
            { title: 'Talk to a doctor', text: 'Care from trusted experts', icon: Stethoscope, href: '/services/doctor', color: 'text-[#3e78a0] bg-[#eaf3ff]' },
          ].map(({ title, text, icon: Icon, href, color }) => (
            <a key={title} href={href} className="flex min-h-[76px] items-center gap-2 rounded-lg border border-slate-200 p-2.5 transition-colors hover:border-[#0e6f67]/40 hover:bg-emerald-50/40 sm:min-h-0 sm:gap-3 sm:p-4">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${color}`}><Icon size={20} /></span>
              <span className="min-w-0 flex-1"><span className="block text-[11px] font-bold leading-4 text-slate-900 sm:text-sm">{title}</span><span className="mt-1 block text-[10px] leading-4 text-slate-500 sm:text-xs">{text}</span></span>
            </a>
          ))}
        </section>

        <ProductSection id="best-picks" title="Best picks" eyebrow="Popular right now" items={products} onAddToCart={addToCart} />

        <ProductSection id="offers" title="Offers worth a look" eyebrow="Current sample deals" items={products.filter((product) => product.oldPrice > product.price)} onAddToCart={addToCart} />

        <section id="categories" className="scroll-mt-64 border-b border-slate-100 py-8 sm:py-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div><p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0e6f67]">Find what you need</p><h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">All you need</h2></div>
            <a href="/products" className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#0e6f67] sm:text-sm">Browse all <ArrowRight size={15} /></a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {categories.map(({ label, note, icon: Icon, color, href }) => (
              <a key={label} href={href} className="flex min-h-[86px] items-center gap-3 rounded-lg border border-slate-200 p-3 transition-shadow hover:shadow-sm sm:min-h-[100px] sm:gap-4 sm:p-4">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${color}`}><Icon size={21} /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold leading-4 text-slate-900">{label}</span><span className="mt-1 block text-[10px] leading-4 text-slate-500 sm:text-xs">{note}</span></span>
                <ChevronRight className="ml-auto hidden shrink-0 text-slate-400 sm:block" size={16} />
              </a>
            ))}
          </div>
        </section>

        <ProductSection id="everyday" title="Everyday essentials" eyebrow="Small things, better days" items={products.slice().reverse()} onAddToCart={addToCart} />

        <section id="prescription" className="my-8 grid overflow-hidden rounded-xl border border-slate-200 bg-[#f2f8f6] sm:my-10 sm:grid-cols-[1.4fr_1fr]">
          <div className="p-5 sm:p-8">
            <input ref={prescriptionInput} type="file" accept="image/*,.pdf" onChange={handlePrescriptionChange} className="hidden" />
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#0e6f67]"><Upload size={20} /></span>
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Need help with a prescription?</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">Share your prescription with our pharmacy team and get support finding the items you need.</p>
            <button type="button" onClick={() => prescriptionInput.current?.click()} className="mt-5 rounded-md bg-[#0e6f67] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#09594f]">{prescriptionName ? 'Choose a different file' : 'Choose prescription file'}</button>
            {prescriptionName && <p className="mt-3 text-sm font-semibold text-[#0e6f67]">Selected: {prescriptionName}</p>}
            {prescriptionError && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{prescriptionError}</p>}
            <p className="mt-2 text-xs text-slate-500">Image or PDF, up to 10 MB. Files are not sent from this demo.</p>
          </div>
          <div className="hidden items-center justify-center border-l border-emerald-100 bg-[#e2f0eb] sm:flex">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-[#0e6f67]"><BadgeCheck size={52} strokeWidth={1.5} /></div>
          </div>
        </section>

        <section id="care" className="mb-9 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { title: 'Sample catalog', text: 'Verify real product information before launch', icon: ShieldCheck },
            { title: 'Delivery area preview', text: 'Choose a city to explore the demo flow', icon: Truck },
            { title: 'Local demo requests', text: 'Orders and bookings are not submitted', icon: HeartPulse },
          ].map(({ title, text, icon: Icon }) => (
            <div key={title} className="flex items-center gap-3 px-4 py-4 sm:justify-center sm:px-5">
              <Icon size={22} className="shrink-0 text-[#0e6f67]" />
              <div><h3 className="text-sm font-bold text-slate-900">{title}</h3><p className="mt-1 text-xs text-slate-500">{text}</p></div>
            </div>
          ))}
        </section>

        <section id="faq" className="border-t border-slate-200 py-8 sm:py-10">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0e6f67]">Helpful information</p>
          <h2 className="mb-4 text-xl font-extrabold text-slate-900 sm:text-2xl">Frequently asked questions</h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {[
              ['Are these real products and prices?', 'No. The catalog is sample content for the storefront demo. Confirm product details, availability, and pricing with a pharmacy before purchase.'],
              ['Does checkout submit an order?', 'No. Checkout saves a demo order in this browser only. It does not contact a pharmacy or process a payment.'],
              ['Can I send a prescription to a pharmacist?', 'The file picker only previews a local selection. Prescription files are not uploaded or reviewed in this demo.'],
              ['Are service bookings confirmed?', 'Lab and doctor forms save local demo requests only. No clinic, laboratory, or healthcare professional receives them.'],
            ].map(([question, answer]) => (
              <details key={question} className="group py-4">
                <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-slate-900 marker:hidden">{question}</summary>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-[#f7f9f8]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 text-sm sm:grid-cols-3">
          <div><p className="font-extrabold text-slate-900">PharmaEasy</p><p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">A sample pharmacy storefront. No real products, orders, payments, or consultations are connected.</p></div>
          <div><h2 className="text-xs font-bold uppercase tracking-wide text-slate-800">Explore</h2><div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600"><a href="/products" className="hover:text-[#0e6f67]">Products</a><a href="/services/lab-tests" className="hover:text-[#0e6f67]">Lab tests</a><a href="/services/doctor" className="hover:text-[#0e6f67]">Doctor</a><a href="#faq" className="hover:text-[#0e6f67]">FAQ</a></div></div>
          <div><h2 className="text-xs font-bold uppercase tracking-wide text-slate-800">Support</h2><a href="tel:+8801700000000" className="mt-3 inline-block text-xs text-slate-600 hover:text-[#0e6f67]">Call 1700-000000</a></div>
        </div>
        <div className="border-t border-slate-200 py-3 text-center text-[11px] text-slate-500">© 2026 PharmaEasy · Demonstration storefront</div>
      </footer>
    </main>
  )
}