'use client'
import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import Reveal from '@/components/Reveal'

type Status = 'idle' | 'sending' | 'success' | 'error'

const Contact = () => {
  const { t } = useLanguage()
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Submission failed')
      setForm({ name: '', email: '', subject: '', message: '' })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const sending = status === 'sending'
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
              <input name="name" type="text" placeholder={t('contact.form.name')} value={form.name} onChange={handleChange} disabled={sending} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-60" required />
              <input name="email" type="email" placeholder={t('contact.form.email')} value={form.email} onChange={handleChange} disabled={sending} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-60" required />
              <input name="subject" type="text" placeholder={t('contact.form.subject')} value={form.subject} onChange={handleChange} disabled={sending} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-60" required />
              <textarea name="message" placeholder={t('contact.form.message')} rows={4} value={form.message} onChange={handleChange} disabled={sending} className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-60" required />
              <button type="submit" disabled={sending} className="w-full bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-70 disabled:cursor-not-allowed">{sending ? t('contact.form.sending') : t('contact.form.send')}</button>
              {status === 'success' && <p className="text-green-600 text-center">{t('contact.success')}</p>}
              {status === 'error' && <p className="text-red-600 text-center">{t('contact.error')}</p>}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default Contact
