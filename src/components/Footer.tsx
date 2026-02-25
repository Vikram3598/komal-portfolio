'use client'
import { useLanguage } from '@/contexts/LanguageContext'

const Footer = () => {
  const { t } = useLanguage()
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-slate-400">© {new Date().getFullYear()} Komal Bhayana. {t('footer.rights')}</p>
      </div>
    </footer>
  )
}
export default Footer
