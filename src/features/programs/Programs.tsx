// src/features/programs/ProgramsPage.tsx
import { Link } from '@tanstack/react-router'
import { BookOpenText, Mic2, Languages, Landmark, Baby, Users } from 'lucide-react'
import { PageHeader } from '#/components/PageHeader'

const programs = [
  { icon: BookOpenText, title: "Qur'an na Hifdh", text: "Kuhifadhi Qur'an kwa mpangilio na uangalizi wa karibu.", audience: 'Watoto na watu wazima' },
  { icon: Mic2, title: 'Tajweed', text: 'Kusoma Qur\'an kwa sauti nzuri na kanuni sahihi.', audience: 'Wote' },
  { icon: Languages, title: 'Lugha ya Kiarabu', text: 'Kusoma, kuandika na kuzungumza Kiarabu.', audience: 'Wote' },
  { icon: Landmark, title: 'Elimu ya Kiislamu', text: 'Fiqh, Hadith, Seerah na Aqeedah.', audience: 'Wote' },
  { icon: Baby, title: 'Darasa la Watoto', text: 'Msingi wa Qur\'an, dua na maadili kwa watoto wadogo.', audience: 'Watoto' },
  { icon: Users, title: 'Darasa la Watu Wazima', text: 'Masomo ya jioni kwa wanaoanza au kuboresha.', audience: 'Watu wazima' },
] as const

export function Programs() {
  return (
    <>
      <PageHeader title="Masomo Yetu" subtitle="Chagua somo linalokufaa wewe au mtoto wako." />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(({ icon: Icon, title, text, audience }) => (
            <article key={title} className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-700 text-amber-300">
                <Icon size={24} />
              </span>
              <h3 className="text-xl font-bold text-emerald-900">{title}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
              <p className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                {audience}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-emerald-800 p-5 text-center sm:mt-14 sm:p-8">
          <h2 className="text-2xl font-bold text-white">Unataka kujiunga?</h2>
          <p className="mt-2 text-emerald-100">Wasiliana nasi leo ili upate maelezo ya usajili.</p>
          <Link
            to="/contact"
            className="mt-5 inline-flex rounded-full bg-amber-400 px-6 py-3 font-semibold text-emerald-950 transition hover:bg-amber-300"
          >
            Jiunge Sasa
          </Link>
        </div>
      </section>
    </>
  )
}