import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'
import Vision from '@/components/Vision'
const AntiGravityMilestones = dynamic(() => import('@/components/AntiGravityMilestones'), { ssr: false })
const EventShowcase = dynamic(() => import('@/components/EventShowcase'), { ssr: false })
import TEC from '@/components/TEC'
import Team from '@/components/Team'
import Leadership from '@/components/Leadership'
import DigitalPresence from '@/components/DigitalPresence'
import StartupRegistration from '@/components/StartupRegistration'
import Footer from '@/components/Footer'
import { getMilestones } from '@/lib/getMilestones'

export default async function Home() {
  const milestones = await getMilestones()

  return (
    <>
      <Hero />
      <Vision />
      <AntiGravityMilestones initialMilestones={milestones} />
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
