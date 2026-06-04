const FOOTER_LINKS = [
  { href: '#announcements', label: 'Announcements' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#posts', label: 'Posts' },
  { href: '#about', label: 'About' },
  { href: '#committee', label: 'Committee' },
  { href: '#events', label: 'Events' },
]

export default function Footer() {
  return (
    <footer className="bg-kerala-green text-white">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-white text-xs font-bold">M</span>
              </div>
              <div>
                <p className="font-semibold text-sm">MISMA</p>
                <p className="text-white/60 text-xs">Mid Sussex Malayalee Association</p>
              </div>
            </div>
            <p className="text-white/60 text-xs leading-relaxed max-w-xs">
              Registered organisation with Mid Sussex District Council. Serving the Malayalee community since 2015.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">Navigation</p>
            <ul className="grid grid-cols-2 gap-1.5">
              {FOOTER_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">Contact</p>
            <div className="space-y-1.5 text-sm text-white/70">
              <p>secretary@misma.org.uk</p>
              <p>Mid Sussex, West Sussex, UK</p>
              <p className="text-xs text-white/40 mt-3">
                Reg. No: MSDC-CVO-2015-0847
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Mid Sussex Malayalee Association. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Promoting Kerala culture in Mid Sussex since 2015
          </p>
        </div>
      </div>
    </footer>
  )
}
