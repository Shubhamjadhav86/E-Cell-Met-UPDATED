'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import '../styles/event-showcase.css'

const FEATURED_EVENTS = [
    {
        id: 1,
        title: "E-SUMMIT '24",
        tagline: "The Entrepreneurship Flagship",
        description: "Experience the grandest celebration of innovation with AIR-05 Achievement and 5000+ attendees.",
        image: "/assets/events/event1.jpg", // We'll use local assets or placeholders
        gradient: "from-red-600/20 to-transparent"
    },
    {
        id: 2,
        title: "EUREKA! 2024",
        tagline: "Zonal B-Model Competition",
        description: "Where business models meet reality. The ultimate testing ground for your startup idea.",
        image: "/assets/events/event2.jpg",
        gradient: "from-blue-600/20 to-transparent"
    },
    {
        id: 3,
        title: "IPL AUCTION",
        tagline: "Strategic Resource Allocation",
        description: "A high-stakes simulation of decision making, bidding, and financial strategy.",
        image: "/assets/events/event3.jpg",
        gradient: "from-orange-600/20 to-transparent"
    },
    {
        id: 4,
        title: "WEC 2025",
        tagline: "Western Entrp. Challenge",
        description: "Bringing together the brightest minds from the western region to solve global problems.",
        image: "/assets/events/event4.jpg",
        gradient: "from-purple-600/20 to-transparent"
    }
]

export default function EventShowcase() {
    const [activeIndex, setActiveIndex] = useState(0)

    return (
        <section className="event-showcase-section">
            <div className="container mx-auto px-4">
                <div className="event-showcase-header text-center">
                    <motion.span
                        className="showcase-badge"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        THE EVENT ARENA
                    </motion.span>
                    <motion.h2
                        className="showcase-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Beyond the <span className="gradient-text">Horizon</span>
                    </motion.h2>
                    <motion.div
                        className="w-24 h-1 bg-red-600 mx-auto rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: 96 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    />
                </div>

                <div className="showcase-container">
                    {FEATURED_EVENTS.map((event, index) => (
                        <motion.div
                            key={event.id}
                            className={`showcase-item ${activeIndex === index ? 'active' : ''}`}
                            onMouseEnter={() => setActiveIndex(index)}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="showcase-bg-container">
                                <div className={`absolute inset-0 bg-gradient-to-t ${event.gradient} z-10`} />
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="showcase-bg"
                                    onError={(e) => {
                                        // Fallback for missing images
                                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop'
                                    }}
                                />
                            </div>

                            <div className="showcase-content">
                                <h3 className="showcase-item-title">{event.title}</h3>
                                <div className="showcase-item-details">
                                    <p className="text-red-500 font-bold mb-2">{event.tagline}</p>
                                    <p className="text-gray-300 text-sm">{event.description}</p>
                                    <Link href="/events" className="inline-block mt-4 text-white hover:text-red-500 transition-colors text-sm font-bold uppercase tracking-widest">
                                        View Details →
                                    </Link>
                                </div>
                            </div>

                            {activeIndex !== index && (
                                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-20 pointer-events-none" />
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="showcase-footer">
                    <Link href="/events" className="explore-arena-btn group relative overflow-hidden">
                        <span className="relative z-10">Explore Entire Arena</span>
                    </Link>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 blur-[120px] -z-10 rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-900/5 blur-[120px] -z-10 rounded-full" />
        </section>
    )
}
