'use client'
import { useLanguage } from '@/contexts/LanguageContext'

const Projects = () => {
  const { t } = useLanguage()
  const certs = t('projects.items')
  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('projects.title')}</h2>
        <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('projects.subtitle')}</p>
        <div className="grid md:grid-cols-3 gap-6">
          {(Array.isArray(certs) ? certs : []).map((cert: any, i: number) => (
            <div key={i} className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{cert.name}</h3>
              <p className="text-sm text-primary-600 mb-2">{cert.provider}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{cert.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 bg-gradient-to-r from-primary-500 to-accent-500 p-8 rounded-2xl text-white text-center">
          <h3 className="text-xl font-bold">{t('additional.achievements')}</h3>
        </div>
      </div>
    </section>
  )
}
export default Projects
