'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '@/components/Footer'
import '@/styles/events-page.css'
import Hero3DComposition from '@/components/events/Hero3DComposition'
import IntroCube from '@/components/events/IntroCube'
import SmokeText from '@/components/events/SmokeText'
import CircularGallery from '@/components/events/CircularGallery'

// Existing Event Data (Preserved)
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
    const [showIntro, setShowIntro] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        try {
            // Check if localStorage is available and accessible
            const hasSeenIntro = window.localStorage.getItem('events_intro_seen_v1')
            if (!hasSeenIntro) {
                setShowIntro(true)
            }
        } catch (error) {
            // Fallback: If localStorage is blocked (e.g. privacy settings), show intro by default
            console.warn('LocalStorage access denied, showing intro.')
            setShowIntro(true)
        }
        setMounted(true)
    }, [])

    const handleIntroComplete = () => {
        try {
            window.localStorage.setItem('events_intro_seen_v1', 'true')
        } catch (error) {
            console.warn('LocalStorage access denied, could not save state.')
        }
        setShowIntro(false)
    }

    if (!mounted) {
        return <div className="bg-black min-h-screen w-full" />
    }

    return (
        <div className="events-page-container relative">
            <AnimatePresence mode="wait">
                {showIntro && (
                    <motion.div
                        key="intro-cube"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="fixed inset-0 z-50 bg-black"
                    >
                        <IntroCube onComplete={handleIntroComplete} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="relative z-10 bg-black">

                {/* NEW HERO SECTION */}
                <section className="events-hero-split">
                    <div className="events-hero-bg-overlay"></div>

                    <div className="container mx-auto px-4 h-full">
                        <div className="flex flex-col md:flex-row h-full items-center justify-between gap-12">

                            {/* Left Side: Text Content - ANIMATED */}
                            {/* Left Side: Text Content - ANIMATED */}
                            <div className="hero-split-left z-20">
                                <motion.div
                                    initial={{ opacity: 0, x: -250 }}
                                    animate={showIntro ? { opacity: 0, x: -250 } : { opacity: 1, x: 0 }}
                                    transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
                                >
                                    <h1 className="hero-split-title text-7xl md:text-9xl font-black tracking-tighter drop-shadow-2xl flex flex-wrap gap-4">
                                        <SmokeText text="Event" startScroll={50} stagger={30} />
                                        <span className="text-red-600">
                                            <SmokeText text="Arena" startScroll={200} stagger={30} />
                                        </span>
                                    </h1>
                                </motion.div>

                                <motion.p
                                    className="hero-split-desc"
                                    initial={{ opacity: 0, x: -180 }}
                                    animate={showIntro ? { opacity: 0, x: -180 } : { opacity: 1, x: 0 }}
                                    transition={{ duration: 2, delay: 2.5, ease: "easeOut" }}
                                >
                                    Flagship summits, hands-on workshops, and high-stakes competitions designed to ignite your potential.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, x: -120 }}
                                    animate={showIntro ? { opacity: 0, x: -120 } : { opacity: 1, x: 0 }}
                                    transition={{ duration: 2, delay: 3.5, ease: "easeOut" }}
                                >
                                    <button onClick={() => {
                                        const arena = document.getElementById('event-arena-grid');
                                        arena?.scrollIntoView({ behavior: 'smooth' });
                                    }} className="hero-split-cta">
                                        Explore All Events
                                    </button>
                                </motion.div>
                            </div>

                            {/* Right Side: Stack Visual -> Now 3D Composition */}
                            <motion.div
                                className="hero-split-right w-full h-[500px] md:h-full"
                                initial={{ opacity: 0, x: 50 }}
                                animate={showIntro ? { opacity: 0, x: 50 } : { opacity: 1, x: 0 }}
                                transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
                            >
                                <Hero3DComposition reassemble={!showIntro} />
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Circular Gallery Section */}
                <CircularGallery />

                {/* EVENT ARENA - GRID (Preserved Logic, Updated ID) */}
                <section id="event-arena-grid" className="event-arena-section">
                    <div className="container mx-auto px-4">
                        <motion.h2
                            className="event-arena-title"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            THE LINEUP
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
                                        <button className="arena-card-btn">
                                            EXPLORE EVENT
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PREMIUM CTA SECTION (Preserved) */}
                <section className="event-cta-section">
                    <div className="event-cta-container">
                        <div className="event-cta-gradient"></div>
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
                                <div className="event-cta-buttons">
                                    <button onClick={() => { }} className="event-cta-primary">
                                        <span>Register Interest</span>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                    <button onClick={() => window.location.href = '/contact'} className="event-cta-secondary">
                                        <span>Contact Us</span>
                                    </button>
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
