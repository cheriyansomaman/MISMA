import { ArrowRight, BookOpen } from 'lucide-react'
import { posts } from '../data/mockData'

const CATEGORY_COLORS = {
  Community: 'bg-purple-50 text-purple-700',
  Culture: 'bg-orange-50 text-orange-700',
  Education: 'bg-blue-50 text-blue-700',
  Welfare: 'bg-teal-50 text-teal-700',
}

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function Posts() {
  const [featured, ...rest] = posts

  return (
    <section id="posts" className="py-20 bg-gray-50">
      <div className="section-container">
        <div className="flex items-start justify-between mb-10">
          <div>
            <h2 className="section-title">Community Posts</h2>
            <div className="section-divider" />
          </div>
          <BookOpen size={20} className="text-gray-300 mt-1" />
        </div>

        <div className="grid lg:grid-cols-5 gap-5">
          <article className="lg:col-span-3 card p-0 overflow-hidden">
            <div className="bg-kerala-green p-8 pb-10">
              <span className={`tag ${CATEGORY_COLORS[featured.category] ?? 'bg-white/10 text-white'} mb-3`}>
                {featured.category}
              </span>
              <h3 className="text-xl font-semibold text-white leading-snug mb-3">{featured.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{featured.excerpt}</p>
            </div>
            <div className="px-8 py-4 flex items-center justify-between bg-white">
              <div>
                <p className="text-xs font-medium text-gray-900">{featured.author}</p>
                <p className="text-xs text-gray-400">{formatDate(featured.date)} · {featured.readTime}</p>
              </div>
              <button className="flex items-center gap-1.5 text-xs font-medium text-kerala-green hover:text-kerala-lightgreen transition-colors">
                Read more <ArrowRight size={14} />
              </button>
            </div>
          </article>

          <div className="lg:col-span-2 flex flex-col gap-4">
            {rest.map((post) => (
              <article key={post.id} className="card p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className={`tag ${CATEGORY_COLORS[post.category] ?? 'bg-gray-100 text-gray-600'}`}>
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.readTime}</span>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm leading-snug">{post.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-400">{post.author} · {formatDate(post.date)}</span>
                  <button className="text-xs font-medium text-kerala-green hover:text-kerala-lightgreen flex items-center gap-1">
                    Read <ArrowRight size={12} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
