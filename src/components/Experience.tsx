'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import Reveal from '@/components/Reveal'

const Experience = () => {
  const { t } = useLanguage()
  const positions = t('experience.positions') as any
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('experience.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('experience.subtitle')}</p>
        </Reveal>
        <div className="space-y-6">
          {(Array.isArray(positions) ? positions : []).map((pos: any, i: number) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="bg-white dark:bg-slate-700 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="inline-block px-3 py-1 rounded-full text-sm bg-primary-600 text-white mb-4">{pos?.type}</div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{pos?.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">{pos?.company} | {pos?.period}</p>
                {Array.isArray(pos?.tech) && pos.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pos.tech.map((tech: string, k: number) => (
                      <span key={k} className="px-3 py-1 bg-slate-100 dark:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-full text-sm">{tech}</span>
                    ))}
                  </div>
                )}
                {Array.isArray(pos?.achievements) && pos.achievements.length > 0 && (
                  <ul className="space-y-2">
                    {pos.achievements.map((a: string, j: number) => (
                      <li key={j} className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0 mt-2" />
                        {a}
                      </li>
                    ))}
                  </ul>
                )}
                {pos?.description && <p className="text-slate-600 dark:text-slate-300 mt-4">{pos.description}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Experience
