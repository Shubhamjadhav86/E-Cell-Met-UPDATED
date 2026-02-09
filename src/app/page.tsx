import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'
import Vision from '@/components/Vision'
// AntiGravityMilestones is now loaded inside MilestonesContainer
import MilestonesContainer from '@/components/MilestonesContainer'
import Loading from '@/components/Loading'

const EventShowcase = dynamic(() => import('@/components/EventShowcase'), { ssr: false })
import TEC from '@/components/TEC'
import Team from '@/components/Team'
import Leadership from '@/components/Leadership'
import DigitalPresence from '@/components/DigitalPresence'
import StartupRegistration from '@/components/StartupRegistration'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Vision />
      <Suspense fallback={<Loading />}>
        <MilestonesContainer />
      </Suspense>
      <EventShowcase />
      <TEC />
      <Leadership />
      <Team />
      <DigitalPresence />
      <StartupRegistration />
      <Footer />
    </>
  )
}
