import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/contact', label: 'Contact' },
] as const

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-emerald-50 text-center backdrop-blur-md">
      <div className="mx-auto flex max-w-8xl items-center gap-2 px-4 py-3 sm:justify-center sm:px-8 sm:py-4">
        <button
          type="button"
          className="rounded-lg p-2 text-emerald-900 transition hover:bg-emerald-100 sm:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Link to="/" className="flex-1 text-center text-base font-extrabold leading-tight text-emerald-900 sm:text-2xl">
          <span className="block">
            Madrasat Ummu Abdul Azizi
          </span>
        </Link>
      </div>

      <nav
        id="primary-navigation"
        className={`${menuOpen ? 'block' : 'hidden'} mx-auto max-w-8xl px-2 pb-3 sm:block sm:px-8 sm:pb-4`}
      >
        <ul className="flex flex-col items-stretch gap-1 sm:flex-row sm:items-center sm:justify-center sm:gap-2">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: l.to === '/' }}
                className="block rounded-full px-4 py-2 text-base font-bold text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700 sm:px-4 sm:text-lg"
                activeProps={{ className: 'bg-emerald-100 text-emerald-800' }}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}