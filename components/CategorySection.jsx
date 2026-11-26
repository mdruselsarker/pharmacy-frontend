export default function CategorySection({ title, items }) {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">{title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow hover:-translate-y-1 cursor-pointer">
              <div className="text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{item.count}</p>
                <button className="mt-3 text-sm font-medium text-brand-200 hover:text-brand-300">
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
