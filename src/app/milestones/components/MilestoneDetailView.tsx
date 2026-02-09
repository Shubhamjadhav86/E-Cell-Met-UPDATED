'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Footer from '@/components/Footer'
import '../styles/common-milestone.css'
import TeamBackground from '@/components/TeamBackground'

type Stat = {
    value: string;
    label: string;
}

type MilestoneData = {
    id: string;
    year: string;
    title: string;
    description: string;
    images: string[];
    themeColor?: string;
    details?: {
        aboutHeading?: string;
        fullDescription?: string;
        highlightsHeading?: string;
        stats?: Stat[];
    }
}

export default function MilestoneDetailView({ milestone }: { milestone: MilestoneData }) {
    const [activeImg, setActiveImg] = useState(0)

    // Auto Loop Images
    React.useEffect(() => {
        if (!milestone.images || milestone.images.length <= 1) return
        const interval = setInterval(() => {
            setActiveImg((prev) => (prev + 1) % milestone.images.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [milestone.images])

    // Helper to get RGB from Hex for the glow
    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ?
            `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` :
            '255, 23, 68';
    }

    const accentColor = milestone.themeColor || '#FF1744';
    const accentRgb = hexToRgb(accentColor);

    return (
        <div
            className="milestone-detail-wrapper relative overflow-hidden"
            style={{ '--ms-accent': accentColor, '--ms-accent-rgb': accentRgb } as React.CSSProperties}
        >
            <div className="fixed inset-0 z-0 pointer-events-none opacity-50">
                <TeamBackground />
            </div>
            <div className="detail-bg-glow" />

            <div className="container relative z-10 pb-20">
                <div className="mb-10 pt-4">
                    <Link href="/#milestones" className="back-link">
                        <span>←</span> Back to Timeline
                    </Link>
                </div>

                <header className="detail-header">
                    <span className="detail-year-badge">{milestone.year}</span>
                    <h1 className="detail-title">{milestone.title}</h1>
                </header>

                <div className="flow-root relative">
                    {/* Floating Gallery Container */}
                    <div className="float-left w-full md:w-[60%] mr-8 mb-8 relative z-10 gallery-wrapper">
                        {/* Main Image Frame with Loop Logic */}
                        <div className="main-frame mb-4">
                            <img src={milestone.images[activeImg]} alt="Main" className="w-full h-full object-cover transition-all duration-500" />
                        </div>

                        {/* Thumbnails */}
                        {milestone.images.length > 1 && (
                            <div className="thumbnails-row">
                                {milestone.images.map((img, idx) => (
                                    <div
                                        key={idx}
                                        className={`thumb-btn ${activeImg === idx ? 'active' : ''}`}
                                        onClick={() => setActiveImg(idx)}
                                    >
                                        <img src={img} alt="thumb" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Text Content Wrapping Around */}
                    <div className="info-content text-lg leading-relaxed text-gray-200">
                        <div className="info-heading text-xl mb-4">{milestone.details?.aboutHeading || 'About Milestone'}</div>
                        <div className="info-text mb-8">
                            {milestone.details?.fullDescription?.split('\n').map((line, i) => (
                                <React.Fragment key={i}>
                                    {line}
                                    <br />
                                </React.Fragment>
                            )) || milestone.description}
                        </div>

                        {milestone.details?.stats && (
                            <div className="mt-8 clear-both pt-8 border-t border-white/10">
                                <div className="info-heading text-white/50 mb-4">
                                    {milestone.details.highlightsHeading || 'Highlights'}
                                </div>
                                <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {milestone.details.stats.map((stat, idx) => (
                                        <div key={idx} className="stat-item p-4 bg-white/5 rounded-xl text-center">
                                            <span className="stat-num block text-3xl font-bold text-white mb-1">{stat.value}</span>
                                            <span className="stat-label text-sm text-gray-400">{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}
