'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { Trophy } from 'lucide-react'
import Reveal from '@/components/Reveal'

const Achievements = () => {
  const { t } = useLanguage()
  return (
    <section id="achievements" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('achievements.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('achievements.subtitle')}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-primary-500 to-accent-500 p-8 rounded-2xl text-white text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <Trophy size={32} className="mx-auto mb-3" />
            <h3 className="text-xl font-bold">{t('achievements.text')}</h3>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default Achievements
