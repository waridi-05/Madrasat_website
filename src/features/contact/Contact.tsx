// src/features/contact/ContactPage.tsx
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { PageHeader } from '#/components/PageHeader'

const WHATSAPP = '255000000000'

const info = [
  { icon: MapPin, label: 'Anwani', value: 'Zanzibar, Tanzania' },
  { icon: Phone, label: 'Simu', value: '+255 000 000 000' },
  { icon: Mail, label: 'Barua pepe', value: 'info@madrasa.com' },
  { icon: Clock, label: 'Muda wa masomo', value: 'Jumatatu - Ijumaa, 2:00 - 5:00 jioni' },
] as const

export function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const text = `Assalamu alaykum, naitwa ${name}. Simu: ${phone}. ${message}`
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank')
  }

  const field =
    'w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200'

  return (
    <>
      <PageHeader title="Mawasiliano" subtitle="Tuko tayari kukusaidia. Tuandikie au tupigie." />

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
        <ul className="space-y-5">
          {info.map(({ icon: Icon, label, value }) => (
            <li key={label} className="flex items-start gap-4 rounded-2xl bg-emerald-50/60 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-amber-300">
                <Icon size={22} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-emerald-900">{label}</p>
                <p className="break-words text-gray-600">{value}</p>
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-emerald-100 bg-white p-4 shadow-lg sm:p-8">
          <h2 className="text-xl font-bold text-emerald-900 sm:text-2xl">Tutumie Ujumbe</h2>
          <input className={field} placeholder="Jina lako" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className={field} placeholder="Namba ya simu" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <textarea className={field} placeholder="Ujumbe wako" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
          <button
            type="submit"
            className="w-full rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            Tuma kupitia WhatsApp
          </button>
        </form>
      </section>
    </>
  )
}
