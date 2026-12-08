'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { Mail, Phone, Linkedin, Download } from 'lucide-react'
import Reveal from '@/components/Reveal'

const Certifications = () => {
  const { t } = useLanguage()
  const certs = t('certifications.items') as any
  const linkChip = 'inline-flex items-center gap-2 px-5 py-3 rounded-xl shadow-lg font-medium transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:scale-95'
  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('certifications.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('certifications.subtitle')}</p>
        </Reveal>
        <Reveal>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {(Array.isArray(certs) ? certs : []).map((cert: any, i: number) => (
              <div key={i} className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{cert.name}</h3>
                <p className="text-sm text-primary-600 mb-2">{cert.provider}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{cert.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">{t('certifications.linksTitle')}</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:bhayanakomal8@gmail.com" className={`${linkChip} bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-primary-600 hover:text-white`}>
              <Mail size={18} /> {t('certifications.links.email')}
            </a>
            <a href="tel:+916283712637" className={`${linkChip} bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-primary-600 hover:text-white`}>
              <Phone size={18} /> {t('certifications.links.phone')}
            </a>
            <a href="https://www.linkedin.com/in/komal-bhayana-3abaa71b6" target="_blank" rel="noopener noreferrer" className={`${linkChip} bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-primary-600 hover:text-white`}>
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href="/resume.pdf" download className={`${linkChip} bg-primary-600 text-white hover:bg-primary-700`}>
              <Download size={18} /> {t('certifications.links.resume')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default Certifications
