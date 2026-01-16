import React from 'react'
import { notFound } from 'next/navigation'
import { MILESTONES } from '../../../data/milestones'
import MilestoneDetailView from '../components/MilestoneDetailView'

export async function generateStaticParams() {
    return MILESTONES.map((milestone) => ({
        slug: milestone.id,
    }))
}

export default function MilestoneStartPage({ params }: { params: { slug: string } }) {
    const { slug } = params
    const milestone = MILESTONES.find(m => m.id === slug)

    if (!milestone) {
        notFound()
    }

    return <MilestoneDetailView milestone={milestone} />
}
