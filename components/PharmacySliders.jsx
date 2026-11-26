export default function PharmacySliders() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          💊 You Might Be Interested In
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Panadol Extra', price: '৳59', oldPrice: '৳79', icon: '💊', discount: '25% OFF' },
            { name: 'Combiflam', price: '৳45', oldPrice: '৳59', icon: '💊', discount: '24% OFF' },
            { name: 'Crocin Advance', price: '৳57', oldPrice: '৳75', icon: '💊', discount: '24% OFF' },
            { name: 'Oralide', price: '৳49', oldPrice: '৳65', icon: '💊', discount: '25% OFF' },
          ].map((product, i) => (
            <div key={i} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border border-gray-100">
              <div className="text-center">
                <div className="text-5xl mb-3">{product.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                <div className="space-y-1">
                  <p className="text-lg font-bold text-brand-200">{product.price}</p>
                  <p className="text-sm text-gray-400 line-through">{product.oldPrice}</p>
                  <span className="inline-block px-2 py-0.5 bg-orange-100 text-orange-600 text-xs font-semibold rounded">
                    {product.discount}
                  </span>
                </div>
                <button className="mt-4 w-full py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
