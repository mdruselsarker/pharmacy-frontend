'use client'

import { useState } from 'react'
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, FlaskConical, Stethoscope } from 'lucide-react'
import { useStorefront } from '@/components/StorefrontProvider'

const serviceInfo = {
  lab: {
    title: 'Book a lab test',
    eyebrow: 'Home sample collection · demo',
    description: 'Choose a sample test and preferred date. This creates a local demo request only; it is not sent to a laboratory.',
    icon: FlaskConical,
    options: ['Complete blood count (CBC)', 'Blood glucose', 'Lipid profile'],
    timeLabel: 'Preferred collection time',
  },
  doctor: {
    title: 'Talk to a doctor',
    eyebrow: 'Online consultation · demo',
    description: 'Request a consultation time. This creates a local demo request only; no clinician is contacted.',
    icon: Stethoscope,
    options: ['General health consultation', 'Family health consultation', 'Follow-up consultation'],
    timeLabel: 'Preferred time',
  },
}

export default function ServicePage({ kind }) {
  const service = serviceInfo[kind]
  const Icon = service.icon
  const { bookService, bookings } = useStorefront()
  const [form, setForm] = useState({ name: '', phone: '', option: service.options[0], date: '', time: 'Morning' })
  const [confirmation, setConfirmation] = useState('')

  function submitBooking(event) {
    event.preventDefault()
    const booking = bookService({ ...form, type: kind === 'lab' ? 'Lab test' : 'Doctor consultation' })
    setConfirmation(booking.id)
  }

  return (
    <main className="min-h-screen bg-[#f7f9f8] pb-16">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        <a href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0e6f67]"><ArrowLeft size={17} /> Back to home</a>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <section className="rounded-lg bg-[#0e6f67] p-6 text-white sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/15"><Icon size={25} /></span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-emerald-100">{service.eyebrow}</p>
            <h1 className="mt-2 text-3xl font-extrabold">{service.title}</h1>
            <p className="mt-3 text-sm leading-6 text-white/85">{service.description}</p>
            <div className="mt-7 space-y-3 border-t border-white/20 pt-5 text-sm text-white/90">
              <p className="flex items-center gap-2"><CalendarDays size={17} />Choose a day that works for you</p>
              <p className="flex items-center gap-2"><Clock3 size={17} />Your preferred time is a request, not a confirmed slot</p>
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-7">
            {confirmation ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={46} className="text-[#0e6f67]" />
                <h2 className="mt-4 text-xl font-extrabold text-slate-900">Request saved</h2>
                <p className="mt-2 text-sm text-slate-600">Demo reference: <strong>{confirmation}</strong></p>
                <p className="mt-1 text-xs text-slate-500">Saved in this browser only. No booking was sent.</p>
                <button type="button" onClick={() => setConfirmation('')} className="mt-5 rounded-md border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">Make another request</button>
              </div>
            ) : (
              <form onSubmit={submitBooking} className="space-y-4">
                <div><h2 className="text-lg font-extrabold text-slate-900">Request a booking</h2><p className="mt-1 text-xs text-slate-500">All fields are required for this local demo.</p></div>
                <label className="block text-xs font-semibold text-slate-700">Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="mt-1.5 h-11 w-full rounded-md border border-slate-200 px-3 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
                <label className="block text-xs font-semibold text-slate-700">Phone<input required type="tel" pattern="[0-9]{7,15}" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className="mt-1.5 h-11 w-full rounded-md border border-slate-200 px-3 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
                <label className="block text-xs font-semibold text-slate-700">{kind === 'lab' ? 'Test' : 'Consultation'}<select value={form.option} onChange={(event) => setForm({ ...form, option: event.target.value })} className="mt-1.5 h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm font-normal outline-none focus:border-[#0e6f67]">{service.options.map((option) => <option key={option}>{option}</option>)}</select></label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-xs font-semibold text-slate-700">Preferred date<input required type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} className="mt-1.5 h-11 w-full rounded-md border border-slate-200 px-2 text-sm font-normal outline-none focus:border-[#0e6f67]" /></label>
                  <label className="block text-xs font-semibold text-slate-700">{service.timeLabel}<select value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} className="mt-1.5 h-11 w-full rounded-md border border-slate-200 bg-white px-2 text-sm font-normal outline-none focus:border-[#0e6f67]"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
                </div>
                <button type="submit" className="w-full rounded-md bg-[#0e6f67] py-3 text-sm font-bold text-white hover:bg-[#09594f]">Save demo request</button>
              </form>
            )}
          </section>
        </div>

        {bookings.length > 0 && (
          <section className="mt-7 rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-bold text-slate-900">Recent requests on this device</h2>
            <ul className="mt-3 divide-y divide-slate-100">{bookings.slice(0, 5).map((booking) => <li key={booking.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span className="font-semibold text-slate-800">{booking.type}: {booking.option}</span><span className="text-slate-500">{booking.date} · {booking.status} · {booking.id}</span></li>)}</ul>
          </section>
        )}
      </div>
    </main>
  )
}