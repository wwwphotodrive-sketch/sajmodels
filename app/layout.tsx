import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { League_Spartan, Montserrat, Roboto } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ChatButton } from '@/components/chat-button'
import './globals.css'

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-league-spartan',
})
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-montserrat',
})
const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sajmodels.com'),
  title: {
    default: 'SAJ Models | Empowering Your Modeling Journey',
    template: '%s | SAJ Models',
  },
  description:
    'SAJ Models is a premier modeling and talent management agency dedicated to discovering, cultivating, and launching exceptional faces into the global fashion and commercial markets.',
  openGraph: {
    title: 'SAJ Models',
    description: 'Empowering Your Modeling Journey',
    images: ['/images/hero-studio.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#8aa3a6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${leagueSpartan.variable} ${montserrat.variable} ${roboto.variable} bg-background`}
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <ChatButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
