'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { GraduationCap } from 'lucide-react'
import Reveal from '@/components/Reveal'

const Education = () => {
  const { t } = useLanguage()
  const items = t('education.items') as any
  return (
    <section id="education" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('education.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('education.subtitle')}</p>
        </Reveal>
        <div className="space-y-6">
          {(Array.isArray(items) ? items : []).map((edu: any, i: number) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="inline-block px-3 py-1 rounded-full text-sm bg-primary-600 text-white mb-4">{edu?.status}</div>
                <div className="flex items-start gap-4">
                  <GraduationCap size={32} className="text-primary-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{edu?.degree}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{[edu?.university, edu?.period].filter(Boolean).join(' | ')}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Education
