import 'server-only'
import { cache } from 'react'
import dbConnect from '@/lib/db'
import Milestone, { IMilestone } from '@/models/Milestone'

export const revalidate = 3600 // revalidate the data at most every hour

export const getMilestones = cache(async () => {
    try {
        await dbConnect()
        const milestones = await Milestone.find({}).sort({ year: 1 }).lean()

        // Serialize for Client Components
        return milestones.map(doc => {
            const milestone = doc as unknown as IMilestone
            return {
                ...milestone,
                _id: milestone._id.toString(),
                createdAt: milestone.createdAt?.toString(),
            }
        })
    } catch (error) {
        console.error('Failed to fetch milestones:', error)
        return []
    }
})

export const getMilestone = cache(async (slug: string) => {
    try {
        await dbConnect()
        const doc = await Milestone.findOne({ id: slug }).lean()
        if (!doc) return null

        const milestone = doc as unknown as IMilestone
        return {
            ...milestone,
            _id: milestone._id.toString(),
            createdAt: milestone.createdAt?.toString(),
        }
    } catch (error) {
        console.error('Failed to fetch milestone:', error)
        return null
    }
})
