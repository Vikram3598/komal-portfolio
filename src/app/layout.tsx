import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ThemeProvider from '@/components/ThemeProvider'
import { LanguageProvider } from '@/contexts/LanguageContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Komal Bhayana - Digital Marketing & SEO Specialist | AI/ML Automation Enthusiast | Data Analyst',
  description: 'Portfolio of Komal Bhayana, a Data Analyst and MIS professional specializing in digital marketing and SEO, with expertise in Power BI, Excel, SQL, and data-driven reporting, currently pursuing M.Sc. in Data Science and Analytics.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <LanguageProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
