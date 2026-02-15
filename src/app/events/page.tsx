'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '@/components/Footer'
import '@/styles/events-page.css'
import dynamic from 'next/dynamic'

// Dynamic Imports for heavy 3D components
const Hero3DComposition = dynamic(() => import('@/components/events/Hero3DComposition'), { ssr: false })
const IntroCube = dynamic(() => import('@/components/events/IntroCube'), { ssr: false })
const SmokeText = dynamic(() => import('@/components/events/SmokeText'), { ssr: false })
const CircularGallery = dynamic(() => import('@/components/events/CircularGallery'), { ssr: false })
const CircularScrollVideo = dynamic(() => import('@/components/events/CircularScrollVideo'), { ssr: false })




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
        <div className="events-page-container relative" style={{ overflow: 'visible' }}>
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
            <div className="relative z-10 bg-black" style={{ overflow: 'visible' }}>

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

                {/* Event Grid Section */}
                <CircularScrollVideo />

            </div>
            <Footer />
        </div>
    )
}
