import { Clock, MapPin } from 'lucide-react'
import { events } from '../data/mockData'

const CATEGORY_COLORS = {
  Festival: 'bg-amber-50 text-amber-700 border border-amber-200',
  Meeting: 'bg-blue-50 text-blue-700 border border-blue-200',
  Cultural: 'bg-purple-50 text-purple-700 border border-purple-200',
  Social: 'bg-green-50 text-green-700 border border-green-200',
  Welfare: 'bg-teal-50 text-teal-700 border border-teal-200',
}

function formatEventDate(isoDate) {
  const d = new Date(isoDate)
  return {
    day: d.toLocaleDateString('en-GB', { day: '2-digit' }),
    month: d.toLocaleDateString('en-GB', { month: 'short' }),
    year: d.toLocaleDateString('en-GB', { year: 'numeric' }),
  }
}

function CapacityBar({ capacity, registered }) {
  const pct = Math.min(Math.round((registered / capacity) * 100), 100)
  const color = pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-500' : 'bg-kerala-lightgreen'
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-gray-400">{registered} / {capacity} registered</span>
        <span className="text-xs font-medium text-gray-500">{pct}%</span>
      </div>
      <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function Events() {
  return (
    <section id="events" className="py-20 bg-white">
      <div className="section-container">
        <h2 className="section-title">Upcoming Events</h2>
        <div className="section-divider" />

        <div className="grid md:grid-cols-2 gap-5">
          {events.map((event) => {
            const date = formatEventDate(event.date)
            return (
              <article key={event.id} className="card p-0 overflow-hidden flex">
                <div className="w-20 flex-shrink-0 bg-kerala-green flex flex-col items-center justify-center py-5 px-2">
                  <span className="text-3xl font-bold text-white leading-none">{date.day}</span>
                  <span className="text-white/70 text-xs font-medium uppercase tracking-wider mt-0.5">{date.month}</span>
                  <span className="text-white/50 text-xs mt-0.5">{date.year}</span>
                </div>

                <div className="flex-1 p-5 flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-900 text-sm leading-snug">{event.title}</h3>
                    <span className={`tag flex-shrink-0 ${CATEGORY_COLORS[event.category] ?? 'bg-gray-100 text-gray-600'}`}>
                      {event.category}
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed">{event.description}</p>

                  <div className="flex flex-col gap-1 text-xs text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} className="flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} className="flex-shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>

                  <CapacityBar capacity={event.capacity} registered={event.registered} />

                  <button className="mt-1 w-full py-2 text-xs font-medium bg-kerala-green text-white rounded-lg hover:bg-kerala-lightgreen transition-colors">
                    Register Interest
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
