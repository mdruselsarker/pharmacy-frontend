'use client'

import { useState } from 'react'
import { ArrowLeft, Check, ShieldCheck, Star, Truck } from 'lucide-react'
import { useStorefront } from '@/components/StorefrontProvider'

export default function ProductDetail({ product }) {
  const { addToCart } = useStorefront()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addToCart(product)
    setAdded(true)
  }

  return (
    <main className="min-h-screen bg-[#f7f9f8] pb-16">
      <div className="mx-auto max-w-7xl px-4 py-7">
        <a href="/products" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0e6f67]"><ArrowLeft size={17} /> Back to products</a>
        <div className="grid gap-6 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2 sm:gap-10 sm:p-8">
          <img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=1100&q=85`} alt={product.name} className="aspect-square w-full rounded-md bg-[#f3f7f5] object-cover" />
          <div className="flex flex-col justify-center py-1 sm:py-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0e6f67]">{product.category}</p>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">{product.name}</h1>
            <p className="mt-2 text-sm text-slate-500">{product.detail}</p>
            <div className="mt-4 flex items-center gap-1 text-amber-500"><Star size={16} fill="currentColor" /><span className="text-sm font-bold text-slate-700">{product.rating}</span><span className="text-xs text-slate-500">sample rating</span></div>
            <div className="mt-5 flex items-baseline gap-3"><span className="text-2xl font-extrabold text-[#0e6f67]">৳{product.price}</span><del className="text-sm text-slate-400">৳{product.oldPrice}</del><span className="text-xs font-semibold text-emerald-700">Save {Math.round((1 - product.price / product.oldPrice) * 100)}%</span></div>
            <p className="mt-5 text-sm leading-6 text-slate-600">{product.description}</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-slate-100 py-4 text-sm">
              <div><dt className="text-xs text-slate-500">Manufacturer</dt><dd className="mt-1 font-semibold text-slate-800">{product.manufacturer}</dd></div>
              <div><dt className="text-xs text-slate-500">Availability</dt><dd className="mt-1 font-semibold text-slate-800">{product.stock ? `${product.stock} in stock` : 'Out of stock'}</dd></div>
            </dl>
            <button type="button" disabled={!product.stock} onClick={handleAdd} className="mt-5 flex items-center justify-center gap-2 rounded-md bg-[#0e6f67] py-3 text-sm font-bold text-white hover:bg-[#09594f] disabled:bg-slate-300">{added ? <><Check size={17} /> Added to cart</> : 'Add to cart'}</button>
            <div className="mt-5 grid gap-3 text-xs text-slate-600 sm:grid-cols-2"><span className="flex items-center gap-2"><Truck size={16} className="text-[#0e6f67]" />Delivery estimate at checkout</span><span className="flex items-center gap-2"><ShieldCheck size={16} className="text-[#0e6f67]" />Demo catalog item</span></div>
          </div>
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-500">Sample storefront content only. Confirm product details and directions on the manufacturer packaging. This page does not provide medical advice.</p>
      </div>
    </main>
  )
}