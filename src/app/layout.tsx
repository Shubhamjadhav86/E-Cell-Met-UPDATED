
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

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'E-Cell MET | Building Future Leaders',
  description: 'The Entrepreneurship Cell of MET Institute of Engineering',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
