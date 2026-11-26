export default function HeroBanner() {
  return (
    <section className="bg-brand-200 py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Welcome to S Tomari Baddar
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-2 max-w-2xl mx-auto">
          Your Trusted Online Pharmacy & Healthcare Services
        </p>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">
          Offering authentic medicines, healthcare products, lab tests, and free home delivery in Dhaka.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button className="px-8 py-3 bg-white hover:bg-gray-100 text-gray-900 rounded-lg font-semibold transition-colors">
            Shop Now
          </button>
          <button className="px-8 py-3 border-2 border-white hover:bg-white/10 text-white rounded-lg font-semibold transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
