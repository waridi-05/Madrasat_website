// src/components/Footer.tsx
import { Link } from '@tanstack/react-router'
import { MapPin, Phone, Mail } from 'lucide-react'

const links = [
  { to: '/', label: 'Nyumbani' },
  { to: '/about', label: 'Kuhusu Sisi' },
  { to: '/programs', label: 'Masomo' },
  { to: '/contact', label: 'Mawasiliano' },
] as const

export function Footer() {
  return (
    <footer className="border-t-4  bg-cyan-800 text-emerald-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-3 lg:px-8">
        {/* Jina na maelezo */}
        <div>
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Madrasat Ummu Abdul Azizi
          </h2>
          <p className="mt-3 text-sm text-emerald-200">
            Tunalea mioyo na akili kwa elimu na imani.
          </p>
        </div>

        {/* Viungo */}
        <div>
          <h3 className="text-lg font-bold text-amber-300">Viungo vya Haraka</h3>
          <ul className="mt-3 space-y-2">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm transition hover:text-amber-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Wasiliana nasi */}
        <div>
          <h3 className="text-lg font-bold text-amber-300">Wasiliana Nasi</h3>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-amber-300" />
              <span>Zanzibar, Tanzania</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-amber-300" />
              <span>+255 000 000 000</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-amber-300" />
              <span className="min-w-0 break-words">info@madrasa.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Chini kabisa */}
      <div className="border-t border-emerald-700 py-4 text-center text-xs text-emerald-300">
        © {new Date().getFullYear()} Madrasat Ummu Abdul Azizi. Haki zote zimehifadhiwa.
      </div>
    </footer>
  )
}