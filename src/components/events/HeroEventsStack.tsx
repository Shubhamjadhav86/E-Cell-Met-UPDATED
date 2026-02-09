'use client'

import React from 'react'
import { motion } from 'framer-motion'
import '@/styles/events-hero-stack.css'

const STACK_CARDS = [
    {
        id: 1,
        title: "E-SummIT '24",
        subtitle: "The Entrepreneurship Flagship",
        color: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)", // Blue gradient
        zIndex: 4
    },
    {
        id: 2,
        title: "Startup Weekend",
        subtitle: "54-Hour Marathon",
        color: "linear-gradient(135deg, #be185d 0%, #ec4899 100%)", // Pink gradient
        zIndex: 3
    },
    {
        id: 3,
        title: "Workshop Series",
        subtitle: "Skill Development",
        color: "linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)", // Purple gradient
        zIndex: 2
    },
    {
        id: 4,
        title: "Zonal Competition",
        subtitle: "Regional Qualifiers",
        color: "linear-gradient(135deg, #b91c1c 0%, #ef4444 100%)", // Red gradient
        zIndex: 1
    }
]

export default function HeroEventsStack() {
    return (
        <div className="hero-stack-container">
            {STACK_CARDS.map((card, index) => {
                // Calculate staggered positioning for "diagonal overlap"
                // x and y offsets increase for cards further back
                const xOffset = index * 40;
                const yOffset = index * -30; // Move up diagonally
                const scale = 1 - (index * 0.05);
                const opacity = 1 - (index * 0.15);

                return (
                    <motion.div
                        key={card.id}
                        className="hero-stack-card"
                        style={{
                            background: card.color,
                            zIndex: card.zIndex,
                        }}
                        initial={{ x: 100, opacity: 0 }}
                        animate={{
                            x: xOffset,
                            y: yOffset,
                            scale: scale,
                            opacity: opacity,
                        }}
                        transition={{
                            duration: 0.8,
                            delay: index * 0.15,
                            type: "spring",
                            stiffness: 50
                        }}
                        whileHover={{
                            y: yOffset - 20, // Lift on hover
                            scale: scale + 0.02,
                            transition: { duration: 0.3 }
                        }}
                    >
                        <div className="hero-card-content">
                            <h3 className="hero-card-title">{card.title}</h3>
                            <p className="hero-card-subtitle">{card.subtitle}</p>
                        </div>
                        <div className="hero-card-shine"></div>
                    </motion.div>
                )
            })}
        </div>
    )
}
