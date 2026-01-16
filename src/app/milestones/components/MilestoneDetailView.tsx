'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import '../styles/common-milestone.css'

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
            className="milestone-detail-wrapper"
            style={{ '--ms-accent': accentColor, '--ms-accent-rgb': accentRgb } as React.CSSProperties}
        >
            <Navbar />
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

                <div className="detail-grid">
                    <div className="gallery-column">
                        <div className="main-frame">
                            <img src={milestone.images[activeImg]} alt="Main" />
                        </div>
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

                    <aside className="info-card">
                        <div className="info-heading">{milestone.details?.aboutHeading || 'About Milestone'}</div>
                        <div className="info-text">
                            {milestone.details?.fullDescription?.split('\n').map((line, i) => (
                                <React.Fragment key={i}>
                                    {line}
                                    <br />
                                </React.Fragment>
                            )) || milestone.description}
                        </div>

                        {milestone.details?.stats && (
                            <div className="mt-8">
                                <div className="info-heading text-white/50">
                                    {milestone.details.highlightsHeading || 'Highlights'}
                                </div>
                                <div className="stats-grid">
                                    {milestone.details.stats.map((stat, idx) => (
                                        <div key={idx} className="stat-item">
                                            <span className="stat-num">{stat.value}</span>
                                            <span className="stat-label">{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
            <Footer />
        </div>
    )
}
