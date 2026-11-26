export default function CTASection() {
  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Join Our Newsletter
        </h2>
        <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
          Subscribe to get exclusive offers, health tips, and updates on new products.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <input
            type="email"
            placeholder="Enter your email address"
            className="px-6 py-3 rounded-lg w-full max-w-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
          <button className="px-8 py-3 bg-brand-200 hover:bg-brand-300 text-white rounded-lg font-semibold transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  )
}
