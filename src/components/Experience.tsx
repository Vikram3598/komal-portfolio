'use client'
import { useLanguage } from '@/contexts/LanguageContext'

const Experience = () => {
  const { t } = useLanguage()
  const pos = t('experience.positions.0') as any
  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('experience.title')}</h2>
        <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('experience.subtitle')}</p>
        <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl shadow-lg">
          <div className="inline-block px-3 py-1 rounded-full text-sm bg-primary-600 text-white mb-4">{pos?.type}</div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{pos?.title}</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">{pos?.company} | {pos?.period}</p>
          <p className="text-slate-600 dark:text-slate-300">{pos?.description}</p>
        </div>
      </div>
    </section>
  )
}
export default Experience
