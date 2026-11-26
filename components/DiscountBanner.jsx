'use client'

import { Heart, Percent, CheckCircle2 } from 'lucide-react'

interface DiscountBannerProps {
  title: string
  discount: string
  items: number
  expiry?: string
}

export default function DiscountBanner({ title, discount, items, expiry = 'Today Only' }: DiscountBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-xl h-64 md:h-80">
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-200 to-brand-300"
        style={{ backgroundColor: '#10847E' }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full -ml-24 -mb-24" />
        </div>
      </div>

      <div className="relative h-full flex items-center px-8 md:px-16">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <Percent className="w-8 h-8 text-white" />
            <span className="text-sm font-semibold text-white/80 uppercase tracking-wide">Limited Time Offer</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
            {title}
          </h2>
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-2xl font-bold text-white">
              {discount}
            </span>
            <span className="text-white/80">on {items}+ products</span>
          </div>
          <div className="flex items-center gap-2 text-white/90">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm">Free delivery on orders from ৳500</span>
          </div>
        </div>

        <div className="hidden lg:block ml-16">
          <div className="bg-white rounded-xl p-6 shadow-2xl max-w-xs">
            <div className="text-center mb-4">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Expires In</span>
              <div className="text-2xl font-bold text-gray-900 mt-2">{expiry}</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">20% Off</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-brand-200 rounded-full" style={{ width: '20%' }} />
              </div>
            </div>
            <button className="w-full mt-6 py-3 bg-brand-200 hover:bg-brand-300 text-white font-semibold rounded-lg transition-colors">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
