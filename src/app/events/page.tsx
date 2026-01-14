'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import '@/styles/events-page.css'

// Using raw data from eventsData.js (simulated import since it's a JS file in src/data)
// In a real scenario, you'd import it, but for now I'll use the data I read.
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
        id: "2",
        title: "EUREKA! 2024",
        date: "September 30, 2024",
        headline: "Zonal Business Model Competition",
        category: "Competition",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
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
        <div className="events-page-container">
            <Navbar />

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
                        <h1 className="events-hero-title">
                            Experience <br />
                            <span className="text-red-600">Innovation</span>
                        </h1>
                        <p className="events-hero-description max-w-2xl mx-auto mt-6">
                            From high-stakes simulations to national entrepreneurship challenges,
                            discover the events that shape the future leaders of MET.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* EVENT ARENA GRID */}
            <section className="event-arena-section">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl font-black mb-2 uppercase">Current & Past <span className="text-red-600">Arena</span></h2>
                            <p className="text-gray-500">A journey through innovation and leadership.</p>
                        </div>
                    </div>

                    <div className="event-grid">
                        {EVENT_DATA.map((event, index) => (
                            <motion.div
                                key={event.id}
                                className="arena-card"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                            >
                                <div className="arena-card-image-container">
                                    <img src={event.image} alt={event.title} className="arena-card-image" />
                                    <div className="arena-card-overlay" />
                                </div>

                                <div className="arena-card-content">
                                    <span className="arena-card-tag">{event.category}</span>
                                    <h3 className="arena-card-title">{event.title}</h3>
                                    <span className="arena-card-date">{event.date}</span>
                                    <p className="arena-card-description">{event.headline}</p>
                                    <button className="arena-card-btn group flex items-center gap-2">
                                        View Archive
                                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="py-24 bg-red-950/20 backdrop-blur-3xl border-y border-red-900/30">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black mb-6 uppercase">Ready to enter the <span className="text-red-500 underline decoration-red-600">next arena?</span></h2>
                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                        Stay updated with our upcoming summits and workshops. Be the first to know when registrations open.
                    </p>
                    <a href="#contact" className="inline-block px-10 py-4 bg-red-600 text-white rounded-full font-black text-lg hover:bg-red-700 transition-colors shadow-2xl shadow-red-600/30">
                        CONTACT FOR COLLABORATION
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    )
}
