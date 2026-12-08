'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import Reveal from '@/components/Reveal'

const Skills = () => {
  const { t } = useLanguage()
  const skills = [
    { title: t('skills.categories.tools'), items: ['Power BI', 'Looker Studio', 'Tableau', 'MS Excel', 'Google Sheets', 'ChatGPT'] },
    { title: t('skills.categories.data'), items: ['Data Analysis', 'Data Cleaning', 'Data Wrangling', 'Exploratory Data Analysis (EDA)', 'Data Interpretation', 'Operational Analytics'] },
    { title: t('skills.categories.business'), items: ['Requirements', 'Reporting', 'Stakeholder Communication', 'Business Acumen'] },
    { title: t('skills.categories.programming'), items: ['C', 'C++', 'Python', 'pandas', 'R', 'SQL', 'VBScript'] },
    { title: t('skills.categories.seo'), items: ['Search Engine Optimization (SEO)', 'Keyword Research', 'On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Content Optimization', 'Website Analytics', 'Digital Marketing Strategy'] },
    { title: t('skills.categories.dataScience'), items: ['Statistics', 'Descriptive Statistics', 'Inferential Statistics', 'Hypothesis Testing', 'A/B Testing', 'Regression Analysis', 'AI/ML', 'Supervised Learning', 'Unsupervised Learning', 'Predictive Analytics'] },
    { title: t('skills.categories.visualization'), items: ['Matplotlib', 'Seaborn', 'Dashboard Development', 'KPI Tracking', 'Data Storytelling'] },
    { title: t('skills.categories.concepts'), items: ['Data Modeling', 'ETL', 'Database Management', 'Data Warehousing Fundamentals', 'Big Data Fundamentals'] }
  ]
  const chipClass = 'px-3 py-1 rounded-full text-sm cursor-pointer transition-all duration-200 hover:bg-primary-600 hover:text-white hover:shadow-md hover:-translate-y-0.5 active:scale-95'
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('skills.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('skills.subtitle')}</p>
        </Reveal>
        <Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((cat, i) => (
              <div key={i} className="bg-white dark:bg-slate-700 p-6 rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((s, j) => <span key={j} className={`bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 ${chipClass}`}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default Skills
