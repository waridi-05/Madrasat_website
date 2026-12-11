import { Link } from '@tanstack/react-router'
import { BookOpenText, Languages, Mic2, Landmark} from 'lucide-react'
import { AboutSection } from './AboutSection'
import { NewsSection } from './NewsSection'
import { AnnouncementsSection } from './AnnouncementsSection'
import M from '#/asset/m.jpeg'

const highlights = [
  { icon: BookOpenText, title: "Qur'an na Hifdh", text: "Kuhifadhi Qur'an kwa uangalizi mzuri" },
  { icon: Mic2, title: 'Tajweed', text: 'Soma kwa sauti nzuri na usahihi' },
  { icon: Languages, title: 'Lugha ya Kiarabu', text: 'Kusoma, kuandika na kuelewa' },
  { icon: Landmark, title: 'Elimu ya Kiislamu', text: 'Fiqh, Hadith na Seerah' },
] as const

const stats = [
  { value: '500+', label: 'Wanafunzi' },
  { value: '10+', label: 'Walimu' },
  { value: '29', label: 'Miaka ya huduma' },
] as const

export function Home() {
  return (
    <section className="bg-white">
      {/* Picha yenye maandishi juu yake */}
      <div className="relative min-h-[32rem] w-full lg:min-h-[38rem]">
        <img
          src={M}
          alt="Madrasat Ummu Abdul Azizi"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Kivuli ili maandishi yasomeke */}
        <div className="absolute inset-0 bg-emerald-950/65" />

        <div className="relative mx-auto flex min-h-[32rem] max-w-4xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6 sm:py-16 lg:min-h-[38rem]">
          <p className="mb-4 font-serif text-2xl text-amber-300 sm:text-3xl" dir="rtl">
            بسم الله الرحمن الرحيم
          </p>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Karibu Madrasat Ummu Abdul Azizi
          </h1>
          <p className="mt-3 text-lg font-semibold text-amber-300 sm:text-2xl">
            Tunalea mioyo na akili kwa elimu na imani
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base text-emerald-50 sm:text-lg">
            Mahali pa malezi bora ambapo watoto na watu wazima hujifunza Qur'an,
            Kiarabu na elimu za Kiislamu kutoka kwa walimu waliobobea.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-emerald-950 shadow-lg transition hover:bg-amber-300"
            >
              Jiunge Sasa 
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Tazama Masomo
            </Link>
          </div>
        </div>
      </div>

      <AboutSection />
      <AnnouncementsSection />
      <NewsSection />
       

      {/* Maudhui chini ya picha */}
      <div className="mx-auto max-w-5xl px-4 py-10 text-center sm:px-6 sm:py-12 lg:px-8">
        {/* Tunachofundisha */}
        <h2 className="mt-14 text-2xl font-bold text-emerald-900">Tunachofundisha</h2>
        <ul className="mt-6 grid gap-4 text-left mb-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-2xl bg-gray-100 p-5 transition hover:bg-emerald-50"
            >
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-800 text-amber-300">
                <Icon size={20} />
              </span>
              <p className="font-semibold text-emerald-900">{title}</p>
              <p className="mt-1 text-sm text-gray-600">{text}</p>
            </li>
          ))}
        </ul>

        {/* Takwimu */}
        <dl className="mx-auto grid max-w-xl grid-cols-3 gap-2 py-6 sm:gap-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-2xl font-bold text-emerald-900 sm:text-3xl">{s.value}</dt>
              <dd className="text-xs text-gray-500 sm:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>

        
      </div>
    </section>
  )
}