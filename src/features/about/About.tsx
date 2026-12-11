// src/features/about/AboutPage.tsx
import { Target, Eye, HeartHandshake } from 'lucide-react'
import { PageHeader } from '#/components/PageHeader'

const values = [
  { icon: Target, title: 'Dhamira', text: "Kutoa elimu bora ya Qur'an na maadili ya Kiislamu kwa watoto na watu wazima." },
  { icon: Eye, title: 'Dira', text: 'Kuandaa jamii yenye elimu, imani na tabia njema.' },
  { icon: HeartHandshake, title: 'Maadili', text: 'Upendo, nidhamu, uaminifu na heshima kwa kila mwanafunzi.' },
] as const

export function About() {
  return (
    <>
      <PageHeader title="Kuhusu Sisi" subtitle="Tufahamu madrasa yetu, historia yetu na tunachoamini." />

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
        <img src="/about.jpg" alt="Madrasa yetu" className="h-80 w-full rounded-3xl object-cover shadow-lg" />
        <div>
          <h2 className="text-2xl font-extrabold text-emerald-950 sm:text-3xl">Historia Yetu</h2>
          <p className="mt-4 text-gray-600">
            Madrasat Ummu Abdul Azizi ilianzishwa kwa lengo la kulea watoto na watu wazima
            katika elimu ya Qur'an na maadili mema. Tangu kuanzishwa kwake, imekuwa
            ikiendelea kukua kwa msaada wa walimu na wazazi.
          </p>
          <p className="mt-3 text-gray-600">
            Tunafundisha kwa upendo na nidhamu, tukimjali kila mwanafunzi kulingana na uwezo wake.
          </p>
        </div>
      </section>

      <section className="bg-emerald-50/60 py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-700 text-amber-300">
                <Icon size={24} />
              </span>
              <h3 className="text-xl font-bold text-emerald-900">{title}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}