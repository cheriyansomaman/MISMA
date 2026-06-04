import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '#announcements', label: 'Announcements' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#posts', label: 'Posts' },
  { href: '#about', label: 'About' },
  { href: '#committee', label: 'Committee' },
  { href: '#events', label: 'Events' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = () => setMobileOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <nav className="flex items-center justify-between h-16">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-kerala-green flex items-center justify-center">
              <span className="text-white text-xs font-bold tracking-wider">M</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className={`font-semibold text-sm transition-colors ${scrolled ? 'text-kerala-green' : 'text-white'}`}>
                MISMA
              </span>
              <span className={`text-xs font-light transition-colors ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
                Mid Sussex
              </span>
            </div>
          </a>

          <ul className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`text-sm font-medium transition-colors hover:text-kerala-gold ${
                    scrolled ? 'text-gray-600' : 'text-white/90'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen
              ? <X size={20} className={scrolled ? 'text-gray-700' : 'text-white'} />
              : <Menu size={20} className={scrolled ? 'text-gray-700' : 'text-white'} />
            }
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <ul className="section-container py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={handleNavClick}
                  className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-kerala-green hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
