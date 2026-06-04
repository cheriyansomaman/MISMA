import { aboutInfo } from '../data/mockData'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">About MISMA</h2>
            <div className="section-divider" />

            <div className="space-y-4 mb-8">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">Our Mission</p>
                <p className="text-gray-600 leading-relaxed text-sm">{aboutInfo.mission}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">Our Vision</p>
                <p className="text-gray-600 leading-relaxed text-sm">{aboutInfo.vision}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-3 text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-kerala-gold flex-shrink-0" />
                <span>Founded <strong className="text-gray-800">{aboutInfo.founded}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-kerala-gold flex-shrink-0" />
                <span>Registered with <strong className="text-gray-800">{aboutInfo.registered}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-kerala-gold flex-shrink-0" />
                <span>Reg. No: <strong className="text-gray-800">{aboutInfo.registrationNumber}</strong></span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {aboutInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-100 p-6 text-center hover:border-kerala-gold/30 hover:shadow-sm transition-all"
              >
                <p className="text-4xl font-light text-kerala-green mb-1">{stat.value}</p>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
