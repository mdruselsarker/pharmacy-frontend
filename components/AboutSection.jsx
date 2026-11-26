export default function AboutSection() {
  return (
    <section className="bg-gray-50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              We are committed to providing the best healthcare services to our valued customers.
            </p>
            <div className="space-y-4">
              {[
                { icon: '✅', title: '100% Authentic Products', desc: 'All products are sourced directly from manufacturers' },
                { icon: '👨‍⚕️', title: 'Expert Pharmacists Available', desc: 'Consult our qualified pharmacists anytime' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-square bg-gradient-to-br from-brand-200 to-brand-300 rounded-xl flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-6xl mb-4">🤝</div>
                <p className="text-2xl font-bold">Your Health is Our Priority</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
