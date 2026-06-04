import { committeeMembers } from '../data/mockData'

const AVATAR_COLORS = [
  'bg-kerala-green',
  'bg-teal-600',
  'bg-slate-600',
  'bg-emerald-700',
  'bg-cyan-700',
  'bg-stone-600',
  'bg-green-800',
  'bg-teal-800',
]

export default function Committee() {
  return (
    <section id="committee" className="py-20 bg-gray-50">
      <div className="section-container">
        <h2 className="section-title">Committee</h2>
        <div className="section-divider" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {committeeMembers.map((member, index) => (
            <div
              key={member.id}
              className="card p-6 text-center group"
            >
              <div
                className={`w-14 h-14 rounded-full ${AVATAR_COLORS[index % AVATAR_COLORS.length]} flex items-center justify-center mx-auto mb-4`}
              >
                <span className="text-white font-semibold text-lg">{member.initials}</span>
              </div>
              <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{member.name}</h3>
              <p className="text-xs font-medium text-kerala-gold uppercase tracking-wider mb-2">{member.role}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
