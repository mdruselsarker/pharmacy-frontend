import { Stethoscope, Upload, Phone, ClipboardCheck } from 'lucide-react'

export default function QuickActionCard({ icon: Icon, title, description, color }:{ icon: any, title: string, description: string, color: string }) {
  return (
    <div
      className="flex-1 min-w-[200px] p-5 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer border border-gray-100 -mx-3 px-3"
      style={{ color }}
    >
      <div className="flex items-center gap-4 mb-3">
        <div className="p-3 rounded-lg" style={{ backgroundColor: `${color}10`, color }}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
    </div>
  )
}
