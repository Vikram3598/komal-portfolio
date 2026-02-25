'use client'
import { useLanguage } from '@/contexts/LanguageContext'

const Skills = () => {
  const { t } = useLanguage()
  const skills = [
    { title: t('skills.categories.tools'), items: ['Power BI', 'MS Excel', 'Google Sheets', 'ChatGPT'] },
    { title: t('skills.categories.data'), items: ['Data Analysis', 'Dashboard Dev', 'Data Visualization', 'Data Cleaning'] },
    { title: t('skills.categories.business'), items: ['Business Docs', 'Requirements', 'Stakeholder Coord', 'Reporting'] },
    { title: t('skills.categories.programming'), items: ['Python', 'SQL (basic)', 'VBScript', 'AI fundamentals'] }
  ]
  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('skills.title')}</h2>
        <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('skills.subtitle')}</p>
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((cat, i) => (
            <div key={i} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((s, j) => <span key={j} className="px-3 py-1 bg-white dark:bg-slate-700 rounded-full text-sm">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Skills
