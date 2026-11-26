'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Search, SlidersHorizontal, Star } from 'lucide-react'
import { productCategories, products } from '@/lib/catalog'
import { useStorefront } from '@/components/StorefrontProvider'

export default function CatalogPage() {
  const { addToCart } = useStorefront()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All products')
  const [sort, setSort] = useState('featured')
  const [inStockOnly, setInStockOnly] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setQuery(params.get('q') ?? '')
    const requestedCategory = params.get('category')
    if (productCategories.includes(requestedCategory)) setCategory(requestedCategory)
    if (['price-low', 'price-high', 'rating'].includes(params.get('sort'))) setSort(params.get('sort'))

    function syncSearch(event) {
      setQuery(event.detail)
    }

    window.addEventListener('pharmaeasy-search', syncSearch)
    return () => window.removeEventListener('pharmaeasy-search', syncSearch)
  }, [])

  const visibleProducts = useMemo(() => {
    const search = query.trim().toLowerCase()
    const filtered = products.filter((product) => {
      const matchesQuery = !search || `${product.name} ${product.detail} ${product.category} ${product.manufacturer}`.toLowerCase().includes(search)
      const matchesCategory = category === 'All products' || product.category === category
      const matchesStock = !inStockOnly || product.stock > 0
      return matchesQuery && matchesCategory && matchesStock
    })

    if (sort === 'price-low') return filtered.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') return filtered.sort((a, b) => b.price - a.price)
    if (sort === 'rating') return filtered.sort((a, b) => Number(b.rating) - Number(a.rating))
    return filtered
  }, [category, inStockOnly, query, sort])

  return (
    <main className="min-h-screen bg-[#f7f9f8] pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#0e6f67]">PharmaEasy store</p>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Shop healthcare essentials</h1>
            <p className="mt-2 text-sm text-slate-600">Browse the demo catalog. Product data and prices are sample content.</p>
          </div>
          <a href="/#home" className="flex items-center gap-1 text-sm font-bold text-[#0e6f67]">Home <ArrowRight size={15} /></a>
        </div>

        <div className="mb-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-[minmax(220px,1fr)_200px_200px_auto] sm:items-end">
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-slate-700">Search products</span>
            <span className="flex h-11 items-center gap-2 rounded-md border border-slate-200 px-3 focus-within:border-[#0e6f67]">
              <Search size={17} className="text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, type, brand..." className="min-w-0 flex-1 text-sm outline-none" />
            </span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-slate-700">Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#0e6f67]">
              {productCategories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-slate-700">Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#0e6f67]">
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
          <label className="flex h-11 items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} className="h-4 w-4 accent-[#0e6f67]" />
            In stock only
          </label>
        </div>

        <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
          <span className="flex items-center gap-2"><SlidersHorizontal size={16} />{visibleProducts.length} products</span>
          {(query || category !== 'All products' || inStockOnly || sort !== 'featured') && (
            <button type="button" onClick={() => { setQuery(''); setCategory('All products'); setInStockOnly(false); setSort('featured') }} className="font-semibold text-[#0e6f67] hover:underline">Clear filters</button>
          )}
        </div>

        {visibleProducts.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <a href={`/products/${product.slug}`} className="block">
                  <img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=640&q=80`} alt={product.name} className="h-36 w-full bg-[#f3f7f5] object-cover sm:h-48" />
                  <div className="p-3 sm:p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-[#0e6f67]">{product.category}</span>
                    <h2 className="mt-1 truncate text-sm font-bold text-slate-900 sm:text-base">{product.name}</h2>
                    <p className="mt-1 truncate text-xs text-slate-500">{product.detail}</p>
                    <div className="mt-2 flex items-center gap-1 text-amber-500"><Star size={13} fill="currentColor" /><span className="text-xs font-semibold text-slate-600">{product.rating}</span><span className="ml-auto text-[10px] text-slate-500">{product.stock ? 'In stock' : 'Out of stock'}</span></div>
                    <div className="mt-3 flex items-baseline gap-2"><strong className="text-sm text-[#0e6f67]">৳{product.price}</strong><del className="text-xs text-slate-400">৳{product.oldPrice}</del></div>
                  </div>
                </a>
                <div className="px-3 pb-3 sm:px-4 sm:pb-4">
                  <button type="button" disabled={!product.stock} onClick={() => addToCart(product)} className="w-full rounded-md bg-[#0e6f67] py-2.5 text-xs font-bold text-white hover:bg-[#09594f] disabled:cursor-not-allowed disabled:bg-slate-300">{product.stock ? 'Add to cart' : 'Unavailable'}</button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <h2 className="font-bold text-slate-900">No matching products</h2>
            <p className="mt-2 text-sm text-slate-500">Try another search or clear the selected filters.</p>
          </div>
        )}
      </div>
    </main>
  )
}