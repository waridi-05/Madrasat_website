import { Link } from '@tanstack/react-router'
import M from '#/asset/m.jpeg'

export function AboutSection() {
  return (
    <section className="bg-emerald-50/50 py-10 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <img
          src={M}
          alt="Kuhusu madrasa yetu"
          className="h-64 w-full rounded-3xl object-cover shadow-lg sm:h-96"
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-amber-600">
            Kuhusu Sisi
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-emerald-950 sm:text-3xl">
            Madrasat Ummu Abdul Azizi
          </h2>
          <p className="mt-4 text-gray-600">
            Madrasa yetu ilianzishwa kwa lengo la kulea watoto na watu wazima katika
            elimu ya Qur'an na maadili mema ya Kiislamu. Tunafundisha kwa upendo,
            nidhamu na walimu waliobobea.
          </p>
          <p className="mt-3 text-gray-600">
            Dira yetu ni kuandaa jamii yenye elimu, imani na tabia njema.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            Soma Zaidi
          </Link>
        </div>
      </div>
    </section>
  )
}