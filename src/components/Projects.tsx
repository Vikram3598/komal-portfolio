'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import Reveal from '@/components/Reveal'

const Projects = () => {
  const { t } = useLanguage()
  const projects = t('projects.list') as any
  const academic = t('projects.academicList') as any

  const ProjectCard = ({ proj }: { proj: any }) => (
    <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{proj.name}</h3>
      {proj.period && <p className="text-xs text-slate-500 dark:text-slate-400 -mt-2 mb-3">{proj.period}</p>}
      <div className="flex flex-wrap gap-2 mb-3">
        {(Array.isArray(proj.tech) ? proj.tech : []).map((tech: string, k: number) => (
          <span key={k} className="px-3 py-1 rounded-full text-sm bg-white dark:bg-slate-700 text-primary-600 dark:text-slate-200 cursor-pointer transition-all duration-200 hover:bg-primary-600 hover:text-white hover:shadow-md hover:-translate-y-0.5 active:scale-95">{tech}</span>
        ))}
      </div>
      {proj.description && <p className="text-sm text-slate-600 dark:text-slate-300">{proj.description}</p>}
      {Array.isArray(proj.bullets) && proj.bullets.length > 0 && (
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          {proj.bullets.map((b: string, j: number) => (
            <li key={j} className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0 mt-1.5" />
              {b}
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('projects.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('projects.subtitle')}</p>
        </Reveal>
        <Reveal>
          <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">{t('projects.projectTitle')}</h3>
        </Reveal>
        <Reveal>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {(Array.isArray(projects) ? projects : []).map((proj: any, i: number) => <ProjectCard key={i} proj={proj} />)}
          </div>
        </Reveal>
        <Reveal>
          <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">{t('projects.academicTitle')}</h3>
        </Reveal>
        <Reveal>
          <div className="grid gap-6">
            {(Array.isArray(academic) ? academic : []).map((proj: any, i: number) => <ProjectCard key={i} proj={proj} />)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default Projects
