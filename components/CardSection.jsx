export default function CardSection({ title, subtitle }) {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '🚚', title: 'Free Delivery', desc: 'Unlimited ৳500+ orders get free doorstep delivery' },
            { icon: '🙏', title: 'Return Policy', desc: 'Easy returns within 7 days for unused items' },
            { icon: '💬', title: 'Customer Support', desc: '24/7 chat, call, and WhatsApp support' },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="font-bold text-lg mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
