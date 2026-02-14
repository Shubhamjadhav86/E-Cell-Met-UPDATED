'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Starfield from './Starfield'
import '../styles/event-showcase.css'

const FEATURED_EVENTS = [
    {
        id: 1,
        title: "E-SUMMIT '24",
        tagline: "The Entrepreneurship Flagship",
        description: "Experience the grandest celebration of innovation with AIR-05 Achievement and 5000+ attendees.",
        image: "/assets/events/event1.jpg",
        color: "rgb(64, 122, 255)"
    },
    {
        id: 2,
        title: "EUREKA! 2024",
        tagline: "Zonal B-Model Competition",
        description: "Where business models meet reality. The ultimate testing ground for your startup idea.",
        image: "/assets/events/event2.jpg",
        color: "rgb(221, 62, 88)"
    },
    {
        id: 3,
        title: "IPL AUCTION",
        tagline: "Strategic Resource Allocation",
        description: "A high-stakes simulation of decision making, bidding, and financial strategy.",
        image: "/assets/events/event3.jpg",
        color: "rgb(186, 113, 245)"
    },
    {
        id: 4,
        title: "WEC 2025",
        tagline: "Western Entrp. Challenge",
        description: "Bringing together the brightest minds from the western region to solve global problems.",
        image: "/assets/events/event4.jpg",
        color: "rgb(247, 92, 208)"
    }
]

export default function EventShowcase() {
    // State to manage the order of cards
    const [cards, setCards] = useState(FEATURED_EVENTS)
    const [isAnimating, setIsAnimating] = useState(false)

    // Handle card click - move front card to back
    const handleCardClick = () => {
        if (isAnimating) return // Prevent multiple clicks during animation

        setIsAnimating(true)

        // Play light swipe sound
        playSwipeSound()

        // Move first card to the end
        setCards(prevCards => {
            const newCards = [...prevCards]
            const firstCard = newCards.shift()
            if (firstCard) newCards.push(firstCard)
            return newCards
        })

        // Reset animation lock after animation completes
        setTimeout(() => setIsAnimating(false), 600)
    }

    // Swoosh swipe sound using Web Audio API
    const playSwipeSound = () => {
        try {
            const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()

            // Create white noise for swipe effect
            const bufferSize = audioContext.sampleRate * 0.35 // 350ms
            const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
            const data = buffer.getChannelData(0)

            // Generate noise with quick attack and decay for swoosh
            for (let i = 0; i < bufferSize; i++) {
                const t = i / bufferSize
                // Quick rise, slow fall envelope for "swish"
                const envelope = t < 0.1 ? t * 10 : Math.exp(-(t - 0.1) * 8)
                data[i] = (Math.random() * 2 - 1) * envelope
            }

            const noise = audioContext.createBufferSource()
            noise.buffer = buffer

            // Bandpass filter for "ssshhh" swoosh sound
            const filter = audioContext.createBiquadFilter()
            filter.type = 'bandpass'
            filter.frequency.value = 1200 // Higher frequency for airy swish
            filter.Q.value = 2 // More focused

            const gainNode = audioContext.createGain()
            gainNode.gain.setValueAtTime(0.12, audioContext.currentTime)
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.35)

            noise.connect(filter)
            filter.connect(gainNode)
            gainNode.connect(audioContext.destination)

            noise.start(audioContext.currentTime)
            noise.stop(audioContext.currentTime + 0.35)
        } catch (error) {
            console.log('Audio not supported')
        }
    }

    return (
        <div
            id="events"
            className="stack-area"
        >

            {/* Left Side - Info */}
            <div className="left-section">
                <div className="flex flex-col items-start">
                    <motion.h2
                        className="events-main-title"
                        initial={{ opacity: 0, x: -250 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        Event <span className="gradient-text">Arena</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    >
                        <p className="events-subtitle">
                            Experience the grandest celebration of innovation, entrepreneurship, and leadership.
                            From flagship summits to strategic competitions, discover events that shape the future.
                        </p>

                        <Link href="/events" className="events-cta-btn">
                            Explore All Events
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Interactive Stacked Cards */}
            <div className="right-section">
                <AnimatePresence mode="popLayout">
                    {cards.map((event, index) => {
                        const rotation = -10 * index
                        const zIndex = cards.length - index
                        const isFrontCard = index === 0

                        return (
                            <motion.div
                                key={event.id}
                                className={`stacked-card ${isFrontCard ? 'front-card' : ''}`}
                                style={{
                                    zIndex,
                                    background: event.color,
                                }}
                                initial={{
                                    opacity: 0,
                                    y: 100,
                                    rotate: rotation
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    rotate: rotation,
                                    scale: isFrontCard ? 1 : 0.95 - (index * 0.02)
                                }}
                                exit={{
                                    opacity: 0,
                                    x: 300,
                                    rotate: 20,
                                    transition: { duration: 0.5, ease: "easeInOut" }
                                }}
                                transition={{
                                    duration: 0.5,
                                    ease: "easeOut"
                                }}
                                onClick={isFrontCard ? handleCardClick : undefined}
                            >
                                <div className="card-tag">{event.tagline}</div>
                                <div className="card-main-title">{event.title}</div>

                            </motion.div>
                        )
                    })}
                </AnimatePresence>
            </div>
        </div>
    )
}
