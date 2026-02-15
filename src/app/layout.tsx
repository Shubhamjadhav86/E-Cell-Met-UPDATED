
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import '@/styles/navbar.css'
import '@/styles/hero.css'
import '@/styles/vision.css'
import '@/styles/milestones.css'
import '@/styles/anti-gravity-milestones.css'
import '@/styles/events.css'
import '@/styles/event-showcase.css'
import '@/styles/tec.css'
import '@/styles/team.css'
import '@/styles/team-animations.css'
import '@/styles/leadership.css'
import '@/styles/digital-presence.css'
import '@/styles/startup-registration.css'
import '@/styles/footer.css'
import '@/styles/cursor-effect.css'
import Navbar from '@/components/Navbar'


const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  adjustFontFallback: false
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ecellmet.com'),
  title: 'E-Cell MET | Building Future Leaders',
  description: 'The Entrepreneurship Cell of MET Institute of Engineering, Nashik. Fostering innovation, leadership, and startup culture through events, workshops, and mentorship.',
  keywords: ['E-Cell', 'Entrepreneurship', 'Startup', 'MET IOE', 'Nashik', 'Innovation', 'Business', 'Leadership', 'Student Community'],
  authors: [{ name: 'E-Cell MET Technical Team' }],
  creator: 'E-Cell MET',
  publisher: 'MET Institute of Engineering',
  openGraph: {
    title: 'E-Cell MET | Building Future Leaders',
    description: 'Join the premier entrepreneurship community at MET IOE Nashik. Events, workshops, and startup support.',
    url: 'https://ecellmet.com',
    siteName: 'E-Cell MET',
    images: [
      {
        url: '/assets/ecell png.png',
        width: 1200,
        height: 630,
        alt: 'E-Cell MET Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Cell MET | Building Future Leaders',
    description: 'Fostering innovation and startup culture at MET IOE Nashik.',
    creator: '@Ecell_MetNashik',
    images: ['/assets/ecell_logo.png'],
  },
  icons: {
    icon: '/assets/ecell_logo.png', // Fallback
    shortcut: '/assets/ecell_logo.png', // Optional
    apple: '/assets/ecell_logo.png', // Optional
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#121212',
}

import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#121212]`} style={{ overflowX: 'clip' }}>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());

                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}

        <div className="min-h-screen w-full relative flex flex-col">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  )
}
