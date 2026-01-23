import React from 'react'
import { notFound } from 'next/navigation'
import MilestoneDetailView from '../components/MilestoneDetailView'
import { getMilestone, getMilestones } from '@/lib/getMilestones'

export const revalidate = 3600

export async function generateStaticParams() {
    const milestones = await getMilestones()
    return milestones.map((milestone) => ({
        slug: milestone.id,
    }))
}

export default async function MilestoneStartPage({ params }: { params: { slug: string } }) {
    const { slug } = params

    // Fetch from DB using cached utility
    const milestoneData = await getMilestone(slug)

    if (!milestoneData) {
        notFound()
    }

    // Cast to any to bypass strict type checking if necessary for the view component
    // or ensure MilestoneDetailView accepts the serialized interface
    return <MilestoneDetailView milestone={milestoneData as any} />
}
