import { AlertCircle, Bell } from 'lucide-react'
import { announcements } from '../data/mockData'

const CATEGORY_COLORS = {
  Important: 'bg-red-50 text-red-700',
  Membership: 'bg-blue-50 text-blue-700',
  Notice: 'bg-amber-50 text-amber-700',
  Education: 'bg-emerald-50 text-emerald-700',
}

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function Announcements() {
  return (
    <section id="announcements" className="py-20 bg-gray-50">
      <div className="section-container">
        <div className="flex items-start justify-between mb-10">
          <div>
            <h2 className="section-title">Announcements</h2>
            <div className="section-divider" />
          </div>
          <Bell size={20} className="text-gray-300 mt-1" />
        </div>

        <div className="grid gap-4">
          {announcements.map((item) => (
            <article
              key={item.id}
              className={`card p-5 flex gap-4 ${item.urgent ? 'border-l-4 border-l-kerala-gold' : ''}`}
            >
              {item.urgent && (
                <div className="flex-shrink-0 mt-0.5">
                  <AlertCircle size={18} className="text-kerala-gold" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className={`tag ${CATEGORY_COLORS[item.category] ?? 'bg-gray-100 text-gray-600'}`}>
                    {item.category}
                  </span>
                  <time className="text-xs text-gray-400">{formatDate(item.date)}</time>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1.5 leading-snug">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
