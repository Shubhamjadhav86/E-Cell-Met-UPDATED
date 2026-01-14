'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { MILESTONES } from '../data/milestones'
import '../styles/quantum-milestones.css'

// 11 Milestones as requested
const EXTENDED_MILESTONES = [
    ...MILESTONES,
    {
        id: 'future-vision-1',
        year: '2024',
        title: 'Sustainability Drive',
        images: ["https://picsum.photos/seed/future1/800/600"]
    },
    {
        id: 'future-vision-2',
        year: '2025',
        title: 'Unicorn Pipeline',
        images: ["https://picsum.photos/seed/future2/800/600"]
    },
    {
        id: 'future-vision-3',
        year: '2026',
        title: 'State Honors',
        images: ["https://picsum.photos/seed/future3/800/600"]
    }
]

export default function QuantumMilestones() {
    return (
        <section className="quantum-milestones-section">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="milestones-bg-video"
            >
                <source src="/assets/redbest.mp4" type="video/mp4" />
            </video>

            <div className="solar-system-container">
                {/* Central Sun - E-Cell Logo Placeholder or Glow */}
                <motion.div
                    className="solar-sun"
                    animate={{
                        boxShadow: [
                            "0 0 50px rgba(0, 243, 255, 0.4)",
                            "0 0 80px rgba(0, 243, 255, 0.7)",
                            "0 0 50px rgba(0, 243, 255, 0.4)"
                        ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    {/* Using a placeholder for E-Cell logo if actual path unknown, 
              but since it's Next.js we can use a generic icon or the text. */}
                    <div style={{ color: '#ffffff', fontWeight: 900, fontSize: '1.2rem', textAlign: 'center', lineHeight: 1 }}>
                        E-CELL<br />MET
                    </div>
                </motion.div>

                {/* Orbiting Milestones */}
                {EXTENDED_MILESTONES.map((milestone, index) => {
                    // Different radii and speeds for a natural feel
                    const radius = 130 + (index * 35)
                    const duration = 20 + (index * 4) // Outer planets move slower
                    const initialRotate = (index * (360 / EXTENDED_MILESTONES.length))

                    return (
                        <React.Fragment key={milestone.id}>
                            {/* Visual Orbit Path */}
                            <div
                                className="orbit-path"
                                style={{
                                    width: radius * 2,
                                    height: radius * 2,
                                    borderColor: `rgba(0, 243, 255, ${0.1 - (index * 0.005)})`
                                }}
                            ></div>

                            {/* Orbiting Container */}
                            <motion.div
                                className="planet-node"
                                style={{
                                    width: radius * 2,
                                    height: radius * 2,
                                    zIndex: 20 - index
                                }}
                                animate={{ rotate: [initialRotate, initialRotate + 360] }}
                                transition={{
                                    duration: duration,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                            >
                                {/* The Planet Card */}
                                <div
                                    className="planet-card-wrapper"
                                    style={{
                                        position: 'absolute',
                                        top: '0%',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)'
                                    }}
                                >
                                    {/* We need to counter-rotate the content so labels stay upright */}
                                    <motion.div
                                        animate={{ rotate: [-initialRotate, -initialRotate - 360] }}
                                        transition={{
                                            duration: duration,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                    >
                                        <Link href={`/milestones/${milestone.id}`} className="planet-card">
                                            <img src={milestone.images[0]} alt={milestone.title} className="planet-img" />
                                        </Link>

                                        <div className="planet-info">
                                            <div className="planet-year">{milestone.year}</div>
                                            <div className="planet-title">{milestone.title}</div>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </React.Fragment>
                    )
                })}
            </div>
        </section>
    )
}
