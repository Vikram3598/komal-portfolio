'use client'
import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import Reveal from '@/components/Reveal'

const Contact = () => {
  const { t } = useLanguage()
  const [status, setStatus] = useState('')
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('success')
  }
  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('contact.title')}</h2>
          <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('contact.subtitle')}</p>
        </Reveal>
        <Reveal>
          <div className="max-w-lg mx-auto">
            <form onSubmit={handleSubmit} className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl space-y-4">
              <input type="text" placeholder={t('contact.form.name')} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700" required />
              <input type="email" placeholder={t('contact.form.email')} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700" required />
              <input type="text" placeholder={t('contact.form.subject')} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700" required />
              <textarea placeholder={t('contact.form.message')} rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700" required />
              <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold">{t('contact.form.send')}</button>
              {status === 'success' && <p className="text-green-600 text-center">{t('contact.success')}</p>}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default Contact
