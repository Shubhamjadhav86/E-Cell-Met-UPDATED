'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import '../styles/NationalRecognition2019.css'

type Props = {
    milestone: any;
}

export default function NationalRecognition2019({ milestone }: Props) {
    const [activeImg, setActiveImg] = useState(0)

    return (
        <div className="milestone-detail-wrapper-national-2019">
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
                        <div className="info-heading">National Recognition</div>
                        <p className="info-text">
                            Recognized as one of the top 10 E-Cells in the region.
                            <br /><br />
                            Awarded by prestigious organizations for our impactful work.
                        </p>
                    </aside>
                </div>
            </div>
            <Footer />
        </div>
    )
}
