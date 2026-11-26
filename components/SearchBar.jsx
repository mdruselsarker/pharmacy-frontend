'use client'

import { Search, MapPin, User, ShoppingBag, Upload } from 'lucide-react'
import { useState } from 'react'

export default function SearchBar({ placeholder = 'Search for medicine, healthcare products...', onSearch }) {
  const locations = [
    { id: '1', name: 'Dhaka', city: 'Mirpur, Dhaka' },
    { id: '2', name: 'Chattogram', city: 'GEC Circle, Chattogram' },
    { id: '3', name: 'Sylhet', city: 'Apparent, Sylhet' },
    { id: '4', name: 'Rajshahi', city: 'TS School Road, Rajshahi' },
  ]
  const [selectedLocation, setSelectedLocation] = useState(locations[0])
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchQuery)
    }
  }

  return (
    <div className="flex items-center gap-2">
      {/* Delivery Location Dropdown */}
      <div className="relative">
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
          <MapPin className="w-4 h-4 text-brand-200" />
          <div className="text-left">
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Deliver to</p>
            <p className="text-sm font-semibold text-gray-900">{selectedLocation.name}</p>
          </div>
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50 hidden group-hover:block">
          <div className="p-3 bg-gray-50 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Select Location</p>
          </div>
          <div className="py-1">
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => {
                  setSelectedLocation(location)
                }}
                className="w-full px-4 py-3 text-left hover:bg-brand-50 transition-colors flex items-start gap-3"
              >
                <MapPin className="w-4 h-4 text-brand-200 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{location.name}</p>
                  <p className="text-xs text-gray-500">{location.city}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative">
        <div className="flex items-center w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-transparent text-gray-900 placeholder-gray-400"
          />
          <button
            type="submit"
            className="absolute right-3 px-4 py-2 bg-brand-200 hover:bg-brand-300 text-white rounded-lg transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
        {/* Category Filters */}
        <div className="flex items-center gap-2 mt-2">
          {['All', 'Medicine', 'Healthcare', 'Personal Care', 'Baby & Mom'].map((category) => (
            <button
              key={category}
              className="px-3 py-1 text-sm text-gray-600 hover:text-brand-200 hover:bg-brand-50 rounded-full transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </form>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 ml-2">
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-200 hover:bg-brand-300 text-white rounded-lg transition-colors font-medium">
          <Upload className="w-4 h-4" />
          <span className="hidden sm:inline">Upload Prescription</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-colors">
          <User className="w-4 h-4" />
          <span className="hidden sm:inline">Login</span>
        </button>

        <button className="relative p-2.5 bg-brand-200 hover:bg-brand-300 text-white rounded-lg transition-colors">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>
      </div>
    </div>
  )
}
