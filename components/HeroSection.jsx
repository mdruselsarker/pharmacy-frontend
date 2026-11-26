'use client'

import QuickActionCard from './QuickActionCard'

export default function HeroSection() {
  const quickActions = [
    {
      icon: Upload,
      title: 'Upload Prescription',
      description: 'Get medicines delivered to your doorstep with your prescription',
      color: '#10847E'
    },
    {
      icon: Phone,
      title: 'Order via Call/WhatsApp',
      description: 'Talk to our pharmacist anytime. Call: +880 1700-000000',
      color: '#0E7673'
    },
    {
      icon: ClipboardCheck,
      title: 'Book Lab Test',
      description: 'Home sample pickup & doorstep report delivery',
      color: '#0097A7'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, index) => (
          <QuickActionCard key={index} {...action} />
        ))}
      </div>

      {/* Discount Banner */}
      <DiscountBanner
        title="Healthcare Savings"
        discount="Upto 50% OFF"
        items="1500+ Products"
        expiry="Today Only"
      />
    </div>
  )
}
