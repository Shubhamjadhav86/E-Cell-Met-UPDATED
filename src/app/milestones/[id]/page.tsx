import React from 'react'
import { MILESTONES } from '../../../data/milestones'
import MilestoneDetailView from '../components/MilestoneDetailView'

export async function generateStaticParams() {
    return MILESTONES.map((milestone) => ({
        id: milestone.id,
    }))
}

export default function MilestoneStartPage({ params }: { params: { id: string } }) {
    const { id } = params
    const milestone = MILESTONES.find(m => m.id === id)

    if (!milestone) return null

    return <MilestoneDetailView milestone={milestone} />
}
