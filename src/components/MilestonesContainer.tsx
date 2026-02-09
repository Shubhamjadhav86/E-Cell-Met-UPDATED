import { getMilestones } from '@/lib/getMilestones'
import AntiGravityMilestones from '@/components/AntiGravityMilestones'

export default async function MilestonesContainer() {
    // This component is an async Server Component, so it can await data fetching
    const milestones = await getMilestones()

    return <AntiGravityMilestones initialMilestones={milestones} />
}
