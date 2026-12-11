// src/features/home/components/AnnouncementsSection.tsx
import { Megaphone } from 'lucide-react'

const announcements = [
  { date: '10 Des', title: 'Usajili wa muhula mpya umefunguliwa', text: 'Karibu ujiandikishe kabla ya tarehe 5 Januari.' },
  { date: '18 Des', title: 'Likizo ya mwisho wa mwaka', text: 'Madrasa itafungwa na kufunguliwa tena tarehe 4 Januari.' },
  { date: '22 Des', title: 'Mkutano wa wazazi', text: 'Wazazi wote mnaalikwa Jumamosi saa 4 asubuhi.' },
] as const

export function AnnouncementsSection() {
  return (
    <section className="bg-white/10 py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="flex items-center justify-center gap-3 text-3xl font-extrabold ">
          <Megaphone/> Matangazo
        </h2>

        <ul className="mt-8 space-y-4">
          {announcements.map((a) => (
            <li
              key={a.title}
              className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur sm:gap-4 sm:p-5"
            >
              <span className="shrink-0 rounded-xl bg-amber-400 px-3 py-2 text-center text-sm font-bold ">
                {a.date}
              </span>
              <div className="min-w-0">
                <p className="font-semibold ">{a.title}</p>
                <p className="mt-1 text-sm ">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}