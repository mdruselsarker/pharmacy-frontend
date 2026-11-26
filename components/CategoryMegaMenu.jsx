 'use client'

import { ChevronRight, Menu } from 'lucide-react'
import { useState } from 'react'

const categories = [
  { id: 1, name: 'Medicine', icon: '💊' },
  { id: 2, name: 'Healthcare', icon: '🏥' },
  { id: 3, name: 'Personal Care', icon: '✨' },
  { id: 4, name: 'Baby & Mom', icon: '👶' },
  { id: 5, name: 'Diabetic Care', icon: '💉' },
  { id: 6, name: 'Sexual Wellness', icon: '💆' },
  { id: 7, name: 'Lab Tests', icon: '🔬' },
  { id: 8, name: 'Vitamins', icon: '💊' },
  { id: 9, name: 'Devices', icon: '📱' },
  { id: 10, name: 'Ayurvedic', icon: '🌿' },
  { id: 11, name: 'Orthopedics', icon: '🦴' },
  { id: 12, name: 'Diagnostics', icon: '👁️' },
]

export default function CategoryMegaMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(null)

  const handleHover = (categoryName) => {
    setActiveCategory(categoryName)
  }

  return (
    <div className="relative">
      <button
        onMouseEnter={() => handleHover('main')}
        onMouseLeave={() => setActiveCategory(null)}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-6 py-3 bg-brand-200 hover:bg-brand-300 text-white font-medium transition-colors"
      >
        <Menu className="w-5 h-5" />
        <span>Shop by Category</span>
        <ChevronRight className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      {/* Mega Menu */}
      <div
        className={`absolute top-full left-0 w-[600px] bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50 transition-all duration-200 ${
          isOpen || activeCategory === 'main' ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'
        }`}
      >
        <div className="max-h-[350px] overflow-y-auto custom-scrollbar p-5">
          <div className="grid grid-cols-4 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                onMouseEnter={() => setActiveCategory(category.name)}
                onMouseLeave={() => setActiveCategory(null)}
                className="group cursor-pointer"
              >
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-brand-50 transition-colors">
                  <span className="text-2xl">{category.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-brand-200 transition-colors">
                      {category.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 hidden sm:block">Click to explore</p>
                  </div>
                </div>

                {/* Sub-category Dropdown for each item */}
                {activeCategory === category.name && (
                  <div className="absolute left-full top-0 ml-4 w-48 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50 hidden group-hover:block">
                    {[
                      'Popular',
                      'Featured',
                      'Discounted',
                      'Essential'
                    ].map((sub) => (
                      <div
                        key={sub}
                        className="px-4 py-2 text-sm text-gray-700 hover:bg-brand-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0"
                      >
                        {sub}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="p-3 bg-brand-50 border-t border-brand-100 flex justify-between items-center">
          <span className="text-sm font-medium text-brand-200">120+ Categories Available</span>
          <button className="text-sm font-semibold text-brand-200 hover:text-brand-300 px-3 py-1 transition-colors">
            View All →
          </button>
        </div>
      </div>
    </div>
  )
}
