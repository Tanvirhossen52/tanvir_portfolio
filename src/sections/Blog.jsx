import { useEffect, useState } from 'react'
import { FiTrendingUp, FiTool, FiCode, FiX } from 'react-icons/fi'

// Notun story add korte shudhu ei array-te ekta object jog korun
const stories = [
  {
    category: 'CAREER',
    icon: FiTrendingUp,
    gradient: 'from-emerald-600 to-emerald-900',
    date: 'Dec 2026',
    read: '3 min read',
    title: 'Why I left plant operation to write code',
    excerpt: 'A steady job, a hard decision and the moment I chose to start over.',
    body: [
      'For years my days were built around gauges, checklists and shift handovers. I was good at the work, but I kept asking myself what I was building that would still exist in five years.',
      'Writing my first small web page after a night shift changed that. It was simple, but it was mine, and people could use it. I started studying every day after work and kept going, even when progress felt slow.',
      'Changing careers was not easy. I had to accept being a beginner again, and I had to trust that my old habits would still help me.',
    ],
    lesson: 'Starting over is easier when you bring your strengths with you, not leave them behind.',
  },
  {
    category: 'LESSONS',
    icon: FiTool,
    gradient: 'from-blue-600 to-blue-900',
    date: 'Nov 2026',
    read: '4 min read',
    title: 'What troubleshooting a plant taught me about debugging',
    excerpt: 'Fixing machines and fixing code follow the same simple rules.',
    body: [
      'When a unit trips, you do not guess. You check what changed, isolate one part at a time and confirm each step. That routine saved me many times in the plant.',
      'When my first project crashed, I realised it was the same problem. I read the error, narrowed down the cause and changed one thing at a time instead of rewriting everything.',
      'Now I keep notes on every bug I solve. It is the same habit as a shift log, and it makes me faster each week.',
    ],
    lesson: 'Calm, step-by-step thinking beats panic, in a plant and in a codebase.',
  },
  {
    category: 'PROJECT',
    icon: FiCode,
    gradient: 'from-orange-500 to-orange-900',
    date: 'Oct 2026',
    read: '3 min read',
    title: 'My first project that broke on launch day',
    excerpt: 'A small mistake, a stressful hour and the checklist I now never skip.',
    body: [
      'I deployed my first app feeling proud, then saw a blank page. A missing environment variable on the server had broken everything.',
      'I fixed it within the hour, but the stress stayed with me. Afterwards I wrote a deployment checklist covering environment variables, database setup and a final test on the live site.',
      'Every launch since then has been calmer, and I now treat the checklist as part of the project, not an extra.',
    ],
    lesson: 'A short checklist prevents most launch-day surprises.',
  },
]

export default function Blog() {
  const [active, setActive] = useState(null)

  // Esc diye bondho + background scroll lock
  useEffect(() => {
    if (active === null) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  const story = active !== null ? stories[active] : null

  return (
    <section id="blog" className="relative flex min-h-screen items-center px-5 py-24 lg:py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(16,185,129,.14),transparent_55%)]" />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-700/10 px-4 py-1.5 text-sm font-medium text-emerald-800 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Blog
          </span>
          <h2 className="mb-3 mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight md:text-5xl">
            Real <span className="text-emerald-700 dark:text-emerald-400">stories</span>, real{' '}
            <span className="text-transparent [-webkit-text-stroke:1.5px_#0f7a5c] dark:[-webkit-text-stroke:1.5px_#34d399]">
              lessons
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Moments from my work and learning journey, and what each one taught me.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s, i) => {
            const Icon = s.icon
            return (
              <article
                key={s.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/90 transition hover:-translate-y-1 hover:border-emerald-600 hover:shadow-2xl hover:shadow-black/20 dark:border-emerald-900/60 dark:bg-[#0d1f19]/90"
              >
                <div className={`relative grid h-32 place-items-center bg-gradient-to-br ${s.gradient} text-white`}>
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.18)_1.2px,transparent_1.4px)] [background-size:18px_18px]" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-black/40 px-3 py-1 text-[11px] font-semibold tracking-wider backdrop-blur">
                    {s.category}
                  </span>
                  <Icon className="relative text-5xl" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-2 font-mono text-xs tracking-wide text-slate-500 dark:text-slate-400">
                    {s.date} · {s.read}
                  </p>
                  <h3 className="mb-2 text-lg font-bold leading-snug">{s.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.excerpt}</p>
                  <button
                    onClick={() => setActive(i)}
                    className="mt-auto self-start text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                  >
                    Read story →
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Reader popup */}
      {story && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={story.title}
        >
          <article
            onClick={(e) => e.stopPropagation()}
            className="max-h-[calc(100vh-40px)] w-full max-w-2xl overflow-auto rounded-3xl border border-slate-200 bg-white dark:border-emerald-900/60 dark:bg-[#0d1f19]"
          >
            <header className="relative border-b border-slate-200 px-7 pb-4 pt-6 dark:border-emerald-900/60">
              <button
                autoFocus
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-slate-200 dark:border-emerald-900/60"
              >
                <FiX />
              </button>
              <p className="mb-1.5 font-mono text-xs tracking-wide text-slate-500 dark:text-slate-400">
                {story.category} · {story.date} · {story.read}
              </p>
              <h3 className="pr-10 text-2xl font-bold leading-snug">{story.title}</h3>
            </header>

            <div className="px-7 pb-7 pt-5">
              {story.body.map((p, i) => (
                <p key={i} className="mb-3.5 leading-relaxed text-slate-600 dark:text-slate-300">{p}</p>
              ))}
              <div className="mt-5 rounded-r-2xl border-l-4 border-emerald-600 bg-emerald-700/10 px-4 py-3.5">
                <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300">
                  Key lesson
                </p>
                <p className="font-medium">{story.lesson}</p>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  )
}