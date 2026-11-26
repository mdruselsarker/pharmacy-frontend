export default function Offers() {
  return (
    <section className="bg-brand-200 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
          🔥 Hot Deals & Offers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: '20% Off Personal Care', desc: 'Free delivery', badge: 'HOT' },
            { title: 'Buy 1 Get 1', desc: 'On selected items', badge: 'NEW' },
            { title: 'Free Lab Tests', desc: 'With medicines ৳3000', badge: 'FLASH' },
            { title: 'Cashbacks', desc: 'Up to 10% on bKash', badge: 'BEST' },
          ].map((offer, i) => (
            <div key={i} className="bg-white rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="text-center">
                <span className="text-3xl mb-3 block">🎉</span>
                <h3 className="font-bold text-gray-900 mb-2">{offer.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{offer.desc}</p>
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                  i === 0 ? 'bg-red-500' : i === 1 ? 'bg-orange-500' : i === 2 ? 'bg-blue-500' : 'bg-green-500'
                } text-white`}>
                  {offer.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
