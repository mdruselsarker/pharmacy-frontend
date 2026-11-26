'use client'

import { useEffect, useState } from 'react'
import {
  ChevronDown,
  FlaskConical,
  HeartPulse,
  House,
  MapPin,
  Plus,
  Search,
  ShoppingBag,
  Stethoscope,
  Trash2,
  UserRound,
  X,
} from 'lucide-react'

const services = [
  { label: 'All', icon: House, href: '/' },
  { label: 'Medicine', icon: Plus, href: '/products' },
  { label: 'Lab tests', icon: FlaskConical, href: '/services/lab-tests' },
  { label: 'Doctor', icon: Stethoscope, href: '/services/doctor' },
]

const categories = [
  { label: 'Home', href: '/' },
  { label: 'Medicine', href: '/products?category=Supplements' },
  { label: 'Healthcare', href: '/products?category=Medical%20supplies' },
  { label: 'Beauty', href: '/products?category=Skin%20care' },
  { label: 'Baby & Mom', href: '/products' },
  { label: 'Wellness', href: '/products?category=Supplements' },
  { label: 'Personal care', href: '/products?category=Skin%20care' },
  { label: 'Offers', href: '/products?sort=price-low' },
]

export default function Navbar({ cartCount = 0, cartItems = [], orders = [], profile = {}, onRemoveCartItem, onPlaceOrder, onSaveProfile, onSearch }) {
  const [searchText, setSearchText] = useState('')
  const [location, setLocation] = useState('Dhaka')
  const [locationOpen, setLocationOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderConfirmation, setOrderConfirmation] = useState('')
  const [accountOpen, setAccountOpen] = useState(false)
  const [accountName, setAccountName] = useState(profile.name ?? '')
  const [accountPhone, setAccountPhone] = useState(profile.phone ?? '')
  const [profileSaved, setProfileSaved] = useState(false)
  const [checkoutFields, setCheckoutFields] = useState({ name: profile.name ?? '', phone: profile.phone ?? '', address: '', payment: 'Cash on delivery' })
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  useEffect(() => {
    setAccountName(profile.name ?? '')
    setAccountPhone(profile.phone ?? '')
    setCheckoutFields((fields) => ({ ...fields, name: profile.name ?? '', phone: profile.phone ?? '' }))
  }, [profile])

  function submitSearch(event) {
    event.preventDefault()
    onSearch?.(searchText.trim())
  }

  function closeCart() {
    setCartOpen(false)
    setCheckoutOpen(false)
    setOrderConfirmation('')
  }

  function submitCheckout(event) {
    event.preventDefault()
    const order = onPlaceOrder?.(checkoutFields)
    if (order) setOrderConfirmation(order.id)
  }

  function submitProfile(event) {
    event.preventDefault()
    onSaveProfile?.({ name: accountName.trim(), phone: accountPhone.trim() })
    setProfileSaved(true)
  }

  return (
    <>
      <div className="bg-[#0e6f67] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:text-sm">
          <p className="truncate">Care that comes to your door, across Bangladesh</p>
          <a className="hidden shrink-0 font-semibold sm:block" href="tel:+8801700000000">Need help? 1700-000000</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex min-h-[72px] items-center gap-3 sm:gap-5">
            <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="PharmaEasy home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0e6f67] text-white">
                <Plus size={25} strokeWidth={3} />
              </span>
              <span>
                <span className="block text-lg font-extrabold leading-tight text-slate-900">PharmaEasy</span>
                <span className="hidden text-[11px] leading-tight text-slate-500 sm:block">Care for every day</span>
              </span>
            </a>

            <div className="relative ml-auto">
              <button
                type="button"
                onClick={() => setLocationOpen((open) => !open)}
                aria-expanded={locationOpen}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-slate-50 sm:px-3"
              >
                <MapPin className="hidden text-[#0e6f67] sm:block" size={20} />
                <span>
                  <span className="block text-[10px] font-medium uppercase tracking-wide text-slate-500">Deliver to</span>
                  <span className="flex items-center gap-1 text-sm font-bold text-slate-900">{location}<ChevronDown size={14} /></span>
                </span>
              </button>
              {locationOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                  {['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi'].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => { setLocation(city); setLocationOpen(false) }}
                      className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button type="button" aria-label="Account" onClick={() => setAccountOpen(true)} className="hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100 sm:block">
              <UserRound size={21} />
            </button>
            <button type="button" aria-label={`Cart, ${cartCount} items`} onClick={() => setCartOpen(true)} className="relative rounded-lg p-2 text-slate-800 hover:bg-slate-100">
              <ShoppingBag size={22} />
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#e95c43] px-1 text-[10px] font-bold text-white">{cartCount}</span>
            </button>
          </div>

          <form onSubmit={submitSearch} role="search" className="flex gap-2 pb-3">
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 focus-within:border-[#0e6f67] focus-within:ring-2 focus-within:ring-emerald-100">
              <Search size={20} className="shrink-0 text-slate-500" />
              <input
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search medicines, wellness and more"
                className="h-11 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              {searchText && (
                <button type="button" aria-label="Clear search" onClick={() => { setSearchText(''); onSearch('') }} className="text-slate-400 hover:text-slate-700">
                  <X size={17} />
                </button>
              )}
            </label>
            <button type="submit" className="rounded-lg bg-[#0e6f67] px-5 text-sm font-bold text-white transition-colors hover:bg-[#09594f]">Search</button>
          </form>

          <nav aria-label="Services" className="flex justify-center gap-2 border-b border-slate-200 sm:gap-8">
            {services.map(({ label, icon: Icon, href }) => (
              <a key={label} href={href} className="flex min-w-[68px] flex-col items-center gap-1 border-b-2 border-transparent px-3 pb-2 pt-1 text-xs font-semibold text-slate-600 hover:border-[#0e6f67] hover:text-[#0e6f67] sm:min-w-[88px] sm:flex-row sm:justify-center sm:gap-2 sm:py-3 sm:text-sm">
                <Icon size={18} />{label}
              </a>
            ))}
          </nav>

          <nav aria-label="Product categories" className="-mx-4 flex gap-7 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category, index) => (
              <a key={category.label} href={category.href} className={`shrink-0 border-b-2 py-3 text-sm font-medium ${index === 0 ? 'border-[#0e6f67] text-[#0e6f67]' : 'border-transparent text-slate-700 hover:text-[#0e6f67]'}`}>
                {category.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-slate-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 shadow-[0_-4px_18px_rgba(15,23,42,0.06)] backdrop-blur md:hidden">
        <a href="/" className="flex flex-col items-center gap-1 py-1 text-[11px] text-[#0e6f67]"><House size={20} />Home</a>
        <button type="button" onClick={() => setCartOpen(true)} className="flex flex-col items-center gap-1 py-1 text-[11px] text-slate-500"><ShoppingBag size={20} />Order</button>
        <a href="/services/lab-tests" className="flex flex-col items-center gap-1 py-1 text-[11px] text-slate-500"><HeartPulse size={20} />Health</a>
        <button type="button" onClick={() => setAccountOpen(true)} className="flex flex-col items-center gap-1 py-1 text-[11px] text-slate-500"><UserRound size={20} />Account</button>
      </nav>

      {cartOpen && (
        <div className="fixed inset-0 z-[60]">
          <button type="button" aria-label="Close cart" onClick={closeCart} className="absolute inset-0 bg-slate-950/40" />
          <aside role="dialog" aria-modal="true" aria-labelledby="cart-title" className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div><h2 id="cart-title" className="text-lg font-extrabold text-slate-900">Your cart</h2><p className="text-xs text-slate-500">{cartCount} {cartCount === 1 ? 'item' : 'items'}</p></div>
              <button type="button" aria-label="Close cart" onClick={closeCart} className="rounded-md p-2 text-slate-500 hover:bg-slate-100"><X size={20} /></button>
            </div>
            {orderConfirmation ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><ShoppingBag size={26} /></span>
                <h3 className="text-lg font-bold text-slate-900">Demo order saved</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Reference <strong>{orderConfirmation}</strong>. This is stored only in this browser; no order or payment was sent.</p>
                <button type="button" onClick={closeCart} className="mt-5 rounded-md bg-[#0e6f67] px-4 py-2 text-sm font-bold text-white hover:bg-[#09594f]">Done</button>
              </div>
            ) : checkoutOpen ? (
              <form onSubmit={submitCheckout} className="flex flex-1 flex-col overflow-y-auto p-5">
                <h3 className="text-base font-bold text-slate-900">Delivery details</h3>
                <p className="mb-4 mt-1 text-xs text-slate-500">Demo checkout · no payment will be processed</p>
                <label className="mb-3 text-xs font-semibold text-slate-700">Full name<input required value={checkoutFields.name} onChange={(event) => setCheckoutFields({ ...checkoutFields, name: event.target.value })} className="mt-1.5 h-10 w-full rounded-md border border-slate-200 px-3 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
                <label className="mb-3 text-xs font-semibold text-slate-700">Phone number<input required type="tel" pattern="[0-9]{7,15}" value={checkoutFields.phone} onChange={(event) => setCheckoutFields({ ...checkoutFields, phone: event.target.value })} className="mt-1.5 h-10 w-full rounded-md border border-slate-200 px-3 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
                <label className="mb-3 text-xs font-semibold text-slate-700">Delivery address<textarea required rows={3} value={checkoutFields.address} onChange={(event) => setCheckoutFields({ ...checkoutFields, address: event.target.value })} className="mt-1.5 w-full rounded-md border border-slate-200 px-3 py-2 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
                <label className="mb-4 text-xs font-semibold text-slate-700">Payment method<select value={checkoutFields.payment} onChange={(event) => setCheckoutFields({ ...checkoutFields, payment: event.target.value })} className="mt-1.5 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm font-normal outline-none focus:border-[#0e6f67]"><option>Cash on delivery</option><option>bKash (demo only)</option><option>Card (demo only)</option></select></label>
                <div className="mt-auto border-t border-slate-200 pt-4"><div className="mb-3 flex justify-between text-sm"><span className="text-slate-600">Total</span><strong>৳{subtotal}</strong></div><button type="submit" className="w-full rounded-md bg-[#0e6f67] py-3 text-sm font-bold text-white hover:bg-[#09594f]">Save demo order</button><button type="button" onClick={() => setCheckoutOpen(false)} className="mt-2 w-full py-2 text-sm font-semibold text-slate-600 hover:text-slate-900">Back to cart</button></div>
              </form>
            ) : cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <ShoppingBag size={34} className="text-slate-300" />
                <h3 className="mt-4 font-bold text-slate-900">Your cart is empty</h3>
                <p className="mt-1 text-sm text-slate-500">Add something from Best picks to get started.</p>
                <button type="button" onClick={closeCart} className="mt-5 rounded-md bg-[#0e6f67] px-4 py-2 text-sm font-bold text-white hover:bg-[#09594f]">Continue shopping</button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  {cartItems.map((item) => (
                    <div key={item.name} className="flex items-center gap-3 border-b border-slate-100 py-4">
                      <img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=120&q=70`} alt="" className="h-16 w-16 rounded-md bg-slate-100 object-cover" />
                      <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-bold text-slate-900">{item.name}</h3><p className="mt-1 text-xs text-slate-500">Qty {item.quantity} · ৳{item.price} each</p><p className="mt-1 text-sm font-bold text-[#0e6f67]">৳{item.price * item.quantity}</p></div>
                      <button type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemoveCartItem?.(item.id)} className="rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={17} /></button>
                    </div>
                  ))}
                </div>
                <div className="border-t border-slate-200 px-5 py-4">
                  <div className="mb-4 flex justify-between text-sm"><span className="text-slate-600">Subtotal</span><strong className="text-slate-900">৳{subtotal}</strong></div>
                  <button type="button" onClick={() => setCheckoutOpen(true)} className="w-full rounded-md bg-[#0e6f67] py-3 text-sm font-bold text-white hover:bg-[#09594f]">Continue to checkout</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {accountOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <button type="button" aria-label="Close account panel" onClick={() => setAccountOpen(false)} className="absolute inset-0 bg-slate-950/40" />
          <section role="dialog" aria-modal="true" aria-labelledby="account-title" className="relative w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl">
            <button type="button" aria-label="Close account panel" onClick={() => setAccountOpen(false)} className="absolute right-3 top-3 rounded-md p-2 text-slate-500 hover:bg-slate-100"><X size={19} /></button>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e2f2ef] text-[#0e6f67]"><UserRound size={22} /></span>
            <h2 id="account-title" className="mt-4 text-lg font-extrabold text-slate-900">Your PharmaEasy account</h2>
            <p className="mt-1 text-xs text-slate-500">Saved locally in this browser; no sign-in service is connected.</p>
            <form onSubmit={submitProfile} className="mt-4 space-y-3">
              <label className="block text-xs font-semibold text-slate-700">Name<input value={accountName} onChange={(event) => { setAccountName(event.target.value); setProfileSaved(false) }} className="mt-1.5 h-10 w-full rounded-md border border-slate-200 px-3 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
              <label className="block text-xs font-semibold text-slate-700">Phone<input type="tel" value={accountPhone} onChange={(event) => { setAccountPhone(event.target.value); setProfileSaved(false) }} className="mt-1.5 h-10 w-full rounded-md border border-slate-200 px-3 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
              <button type="submit" className="w-full rounded-md bg-[#0e6f67] py-2.5 text-sm font-bold text-white hover:bg-[#09594f]">Save profile</button>
              {profileSaved && <p role="status" className="text-xs font-semibold text-emerald-700">Profile saved on this device.</p>}
            </form>
            <div className="mt-5 border-t border-slate-200 pt-4">
              <h3 className="text-sm font-bold text-slate-900">Recent orders</h3>
              {orders.length ? <ul className="mt-2 max-h-32 space-y-2 overflow-y-auto">{orders.slice(0, 3).map((order) => <li key={order.id} className="flex justify-between gap-3 text-xs"><span className="font-semibold text-slate-700">{order.id}</span><span className="text-slate-500">৳{order.total} · {order.status}</span></li>)}</ul> : <p className="mt-2 text-xs text-slate-500">Your saved orders will appear here.</p>}
            </div>
          </section>
        </div>
      )}
    </>
  )
}
