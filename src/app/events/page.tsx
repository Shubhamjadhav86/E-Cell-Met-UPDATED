'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Footer from '@/components/Footer'
import '@/styles/events-page.css'
import TeamBackground from '@/components/TeamBackground'

const EVENT_DATA = [
    {
        id: "1",
        title: "National Entr. Challenge",
        date: "February 09, 2024",
        headline: "AIR-05 Achievement at IIT Bombay E-Summit ‘24",
        category: "Flagship",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"
    },

    {
        id: "3",
        title: "IPL MOCK AUCTION",
        date: "December 01, 2024",
        headline: "Simulation in Strategic Resource Allocation",
        category: "Simulation",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "4",
        title: "MET ILLUMINATE",
        date: "February 27, 2023",
        headline: "Entrepreneurship Workshop Series",
        category: "Workshop",
        image: "https://images.unsplash.com/photo-1475721027187-402ad2989a38?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "5",
        title: "WEC 2025",
        date: "27–28, 2025",
        headline: "1st Runner-Up position at Western Challenge.",
        category: "Flagship",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "6",
        title: "IPL MOCK AUCTION 2.0",
        date: "November 22, 2025",
        headline: "Strategic Bidding War 2.0",
        category: "Simulation",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
    }
]

export default function EventsPage() {
    return (
        <div className="events-page-container relative">
            <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
                <TeamBackground />
            </div>

            {/* Main Content Fade In */}
            <div className="relative z-10">

                {/* HERO SECTION */}
                <section className="events-hero">
                    <div className="events-hero-bg">
                        <img
                            src="/C:/Users/Yoga/.gemini/antigravity/brain/7b96a2d9-6e1f-4a69-b277-e8317dc53051/event_hero_bg_1768334667707.png"
                            alt="Event Hero"
                            className="w-full h-full object-cover opacity-50"
                        />
                    </div>
                    <div className="events-hero-overlay" />

                    <div className="events-hero-content">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="events-hero-badge uppercase">The Legacy Arena</span>

                            {/* Static Title */}
                            <h1 className="events-hero-title">
                                Experience <br />
                                <span className="text-red-600">Innovations</span>
                            </h1>

                            <p className="events-hero-description max-w-2xl mx-auto mt-6">
                                From high-stakes simulations to national entrepreneurship challenges,
                                discover the events that shape the future leaders of MET.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* EVENT ARENA - EXTREME GRID */}
                <section className="event-arena-section">
                    <div className="container mx-auto px-4">
                        <motion.h2
                            className="event-arena-title"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            THE ARENA
                        </motion.h2>

                        <div className="event-grid">
                            {EVENT_DATA.map((event, index) => (
                                <motion.div
                                    key={event.id}
                                    className="arena-card"
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <div className="arena-card-image-container">
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="arena-card-image"
                                        />
                                    </div>
                                    <div className="arena-card-overlay"></div>
                                    <div className="arena-card-content">
                                        <span className="arena-card-tag">{event.category}</span>
                                        <h3 className="arena-card-title">{event.title}</h3>
                                        <span className="arena-card-date">{event.date}</span>
                                        <p className="arena-card-description">{event.headline}</p>
                                        <a href={`/events/${event.id}`} className="arena-card-btn">
                                            EXPLORE EVENT
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PREMIUM CTA SECTION */}
                <section className="event-cta-section">
                    <div className="event-cta-container">
                        {/* Animated gradient background */}
                        <div className="event-cta-gradient"></div>

                        {/* Content */}
                        <div className="event-cta-content">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="event-cta-badge">JOIN THE MOVEMENT</span>
                                <h2 className="event-cta-title">
                                    Ready to Shape the
                                    <span className="event-cta-highlight"> Future?</span>
                                </h2>
                                <p className="event-cta-description">
                                    Be part of something bigger. Join our events, build connections,
                                    and transform ideas into reality.
                                </p>

                                {/* Dual CTAs */}
                                <div className="event-cta-buttons">
                                    <a href="#contact" className="event-cta-primary">
                                        <span>Register Interest</span>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </a>
                                    <a href="/contact" className="event-cta-secondary">
                                        <span>Contact Us</span>
                                    </a>
                                </div>

                                {/* Stats */}
                                <div className="event-cta-stats">
                                    <div className="event-cta-stat">
                                        <div className="event-cta-stat-number">50+</div>
                                        <div className="event-cta-stat-label">Events Hosted</div>
                                    </div>
                                    <div className="event-cta-stat">
                                        <div className="event-cta-stat-number">5K+</div>
                                        <div className="event-cta-stat-label">Participants</div>
                                    </div>
                                    <div className="event-cta-stat">
                                        <div className="event-cta-stat-number">100+</div>
                                        <div className="event-cta-stat-label">Success Stories</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

            </div>
            <Footer />
        </div>
    )
}
