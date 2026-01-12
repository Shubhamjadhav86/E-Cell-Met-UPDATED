'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import '../styles/Inception2016.css'

type Props = {
    milestone: any; // Using any for flexibility in custom files
}

export default function Inception2016({ milestone }: Props) {
    const [activeImg, setActiveImg] = useState(0)

    return (
        <div className="milestone-detail-wrapper-inception-2016">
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
                                {milestone.images.map((img: string, idx: number) => (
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
                        <div className="info-heading">About Inception</div>
                        <p className="info-text">
                            The Entrepreneurship Cell was founded with a vision to foster innovation.
                            <br /><br />
                            You can add more custom text here for 2016 specifically.
                        </p>

                        <div className="mt-8">
                            <div className="info-heading text-white/50">2016 Highlights</div>
                            <div className="stats-grid">
                                <div className="stat-item">
                                    <span className="stat-num">100+</span>
                                    <span className="stat-label">Members</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            <Footer />
        </div>
    )
}
