import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'
import Vision from '@/components/Vision'
import Loading from '@/components/Loading'

const EventShowcase = dynamic(() => import('@/components/EventShowcase'), {
  ssr: false,
  loading: () => <Loading />
})

const MilestonesContainer = dynamic(() => import('@/components/MilestonesContainer'), {
  loading: () => <Loading />
})

const TEC = dynamic(() => import('@/components/TEC'), {
  loading: () => <Loading />
})
const Team = dynamic(() => import('@/components/Team'), {
  loading: () => <Loading />
})
const Leadership = dynamic(() => import('@/components/Leadership'), {
  loading: () => <Loading />
})
const DigitalPresence = dynamic(() => import('@/components/DigitalPresence'), {
  loading: () => <Loading />
})
const StartupRegistration = dynamic(() => import('@/components/StartupRegistration'), {
  loading: () => <Loading />
})
const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <Loading />
})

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
