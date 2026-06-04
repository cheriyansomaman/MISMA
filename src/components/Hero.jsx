export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 50%, #1B4332 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-kerala-gold animate-pulse" />
          <span className="text-white/90 text-xs font-medium tracking-widest uppercase">
            Registered with Mid Sussex Council
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-4 tracking-tight">
          <span className="font-bold">MISMA</span>
        </h1>

        <p className="text-white/70 text-sm font-medium tracking-widest uppercase mb-6">
          Mid Sussex Malayalee Association
        </p>

        <p className="text-white/80 text-lg sm:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-10">
          Uniting the Malayalee community in Mid Sussex — celebrating Kerala's rich culture,
          supporting our members, and building a home away from home.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#events"
            className="inline-flex items-center justify-center px-6 py-3 bg-kerala-gold text-white font-medium text-sm rounded-full hover:bg-yellow-600 transition-colors"
          >
            Upcoming Events
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-medium text-sm rounded-full border border-white/20 hover:bg-white/20 transition-colors"
          >
            About MISMA
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-6 bg-white/20" />
      </div>
    </section>
  )
}
