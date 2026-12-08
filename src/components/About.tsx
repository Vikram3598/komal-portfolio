'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { Award, GraduationCap } from 'lucide-react'
import Reveal from '@/components/Reveal'

const About = () => {
  const { t } = useLanguage()
  const spec = t('about.specialization') as any
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('about.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('about.subtitle')}</p>
        </Reveal>
        <Reveal>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-8">
              <div className="bg-white dark:bg-slate-700 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <p className="text-slate-600 dark:text-slate-300">{t('about.description')}</p>
              </div>
              <div className="bg-white dark:bg-slate-700 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center gap-2 mb-4">
                  <Award size={20} className="text-primary-600" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('about.specialization.title')}</h3>
                </div>
                <ul className="space-y-2">
                  {(Array.isArray(spec?.items) ? spec.items : []).map((item: string, i: number) => (
                    <li key={i} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-primary-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 rounded-xl text-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1"><div className="text-3xl font-bold">5+</div><div>{t('common.experience')}</div></div>
              <div className="bg-gradient-to-r from-accent-500 to-accent-600 p-6 rounded-xl text-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1"><div className="text-3xl font-bold">3</div><div>{t('common.projects')}</div></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default About
