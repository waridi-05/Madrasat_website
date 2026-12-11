import { CalendarDays } from 'lucide-react'
import H from '#/asset/h.jpeg'
import H2 from '#/asset/h2.jpeg'
import H3 from '#/asset/h3.png'

const news = [
  {
    title: 'Mahafali ya wanafunzi wa Hifdh',
    date: '15 Desemba 2026',
    text: 'Wanafunzi waliokamilisha hifdh watatunukiwa vyeti katika sherehe maalum.',
    image: H,
  },
  {
    title: 'Darasa jipya la watu wazima',
    date: '2 Desemba 2026',
    text: 'Tumefungua darasa la jioni kwa watu wazima wanaotaka kujifunza Qur\'an.',
    image: H2,
  },
  {
    title: 'Mashindano ya kusoma Qur\'an',
    date: '20 Novemba 2026',
    text: 'Wanafunzi wetu walishiriki mashindano ya wilaya na kupata nafasi nzuri.',
    image: H3,
  },
] as const

export function NewsSection() {
  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-widest text-amber-600">
          Habari
        </p>
        <h2 className="mt-2 text-center text-2xl font-extrabold text-emerald-950 sm:text-3xl">
          Habari za Hivi Karibuni
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <article
              key={n.title}
              className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition hover:shadow-md"
            >
              <img src={n.image} alt={n.title} className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="flex items-center gap-2 text-xs text-gray-500">
                  <CalendarDays size={14} /> {n.date}
                </p>
                <h3 className="mt-2 text-lg font-bold text-emerald-900">{n.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{n.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}