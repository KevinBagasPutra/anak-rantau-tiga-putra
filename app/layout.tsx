import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AnnouncementBar from '@/components/AnnouncementBar'
import SocialFloat from '@/components/SocialFloat'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
})

export const metadata: Metadata = {
  title: 'PT ANAK RANTAU TIGA PUTRA | Premium Cocopeat Solutions',
  description: 'Leading the way in sustainable cocopeat production since 2018. One Product, Many Benefits.',
  keywords: ['cocopeat', 'sustainable agriculture', 'organic farming', 'coconut coir', 'Indonesia'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-background antialiased">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <SocialFloat />
      </body>
    </html>
  )
}