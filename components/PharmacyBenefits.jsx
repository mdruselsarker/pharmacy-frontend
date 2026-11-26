export default function PharmacyBenefits() {
  const benefits = [
    { icon: '🚚', title: 'Free Home Delivery', desc: 'On orders above ৳500 in Dhaka' },
    { icon: '✅', title: '100% Authentic', desc: 'Direct from manufacturers' },
    { icon: '👨‍⚕️', title: 'Expert Advice', desc: 'Qualified pharmacists available' },
    { icon: '💳', title: 'Easy Payment', desc: 'Cash, bKash, Cards, Bank Transfer' },
    { icon: '🕐', title: '24/7 Support', desc: 'Always here to help' },
    { icon: '🎖️', title: 'Trusted Brand', desc: 'Serving 10+ years' },
  ]

  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {benefits.map((benefit, i) => (
            <div key={i} className="text-center p-4 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="text-3xl mb-2">{benefit.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
              <p className="text-xs text-gray-600">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
