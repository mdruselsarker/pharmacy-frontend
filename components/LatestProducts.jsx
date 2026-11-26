export default function LatestProducts() {
  const products = [
    { name: 'Vitamin D3 Drops', price: '৳85', oldPrice: '৳109', rating: 4.8, stock: 50 },
    { name: 'Multivitamin Tablets', price: '৳120', oldPrice: '৳149', rating: 4.7, stock: 120 },
    { name: 'Omega-3 Fish Oil', price: '৳550', oldPrice: '৳799', rating: 4.9, stock: 35 },
    { name: 'Protein Supplement', price: '৳890', oldPrice: '৳1199', rating: 4.8, stock: 80 },
  ]

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            📦 Popular Products
          </h2>
          <button className="text-brand-200 hover:text-brand-300 font-medium">
            View All →
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer border border-gray-100">
              <div className="relative">
                <div className="text-center">
                  <div className="text-5xl mb-3">💊</div>
                </div>
                <div className="absolute top-2 left-2 px-2 py-1 bg-orange-100 text-orange-600 text-xs font-bold rounded">
                  HOT
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-yellow-400 text-sm">
                  {'★'.repeat(Math.floor(product.rating))}
                  {'☆'.repeat(5 - Math.floor(product.rating))}
                </div>
                <span className="text-sm text-gray-500">({product.rating})</span>
              </div>
              <div className="space-y-1">
                <p className="text-lg font-bold text-brand-200">{product.price}</p>
                <p className="text-sm text-gray-400 line-through">{product.oldPrice}</p>
                <p className="text-xs text-green-600 font-medium">In Stock: {product.stock}+</p>
              </div>
              <button className="mt-4 w-full py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
