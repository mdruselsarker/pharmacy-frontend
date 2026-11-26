export default function PharmacyImagePanel() {
  return (
    <div className="bg-gray-100 p-8 md:p-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Welcome to S Tomari Baddar
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Your trusted online pharmacy in Bangladesh. We provide authentic medicines,
            healthcare products, and lab tests at best prices with fast delivery.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-brand-200 hover:bg-brand-300 text-white rounded-lg font-semibold transition-colors">
              Learn More
            </button>
            <button className="px-6 py-3 border border-gray-300 hover:bg-gray-5 text-gray-700 rounded-lg font-semibold transition-colors">
              Contact Us
            </button>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="aspect-square bg-gradient-to-br from-brand-200 to-brand-300 rounded-xl flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-6xl mb-4">💊</div>
              <p className="text-2xl font-bold">S Tomari Baddar</p>
              <p className="text-lg opacity-80">Your Trusted Pharmacy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
