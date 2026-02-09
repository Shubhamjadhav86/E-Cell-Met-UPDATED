'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const EVENT_DATA = [
    {
        id: "1",
        title: "E-SUMMIT '24",
        date: "February 09, 2024",
        headline: "AIR-05 Achievement at IIT Bombay - National Excellence",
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
        title: "IPL AUCTION",
        date: "December 01, 2024",
        headline: "Strategic Resource Allocation Simulation",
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
        date: "January 27–28, 2025",
        headline: "1st Runner-Up at Western Entrepreneurship Challenge",
        category: "Flagship",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "6",
        title: "IPL AUCTION 2.0",
        date: "November 22, 2025",
        headline: "Strategic Bidding War - Season 2",
        category: "Simulation",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
    }
]

export default function EventShowcase3D() {
    const containerRef = useRef<HTMLElement>(null)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    // Horizontal card movement
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"])

    return (
        <section
            ref={containerRef}
            className="relative w-full"
            style={{ height: '300vh' }}
        >
            {/* STICKY VIEWPORT - This stays fixed */}
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">

                {/* FULL BACKGROUND - No blank space */}
                <div className="absolute inset-0 w-full h-full bg-black z-0">
                    {/* Layered gradients for depth */}
                    <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.2),transparent_50%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(239,68,68,0.15),transparent_50%)]" />

                    {/* Animated grain texture */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'repeat',
                        animation: 'grain 8s steps(10) infinite'
                    }} />

                    {/* Spotlight effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-3xl" />
                </div>

                {/* CONTENT LAYER */}
                <div className="relative z-10 w-full h-full flex flex-col">

                    {/* TOP TITLE - Fades out */}
                    <motion.div
                        className="absolute top-16 left-8 md:left-16 z-20"
                        style={{
                            opacity: useTransform(scrollYProgress, [0, 0.15], [1, 0]),
                            y: useTransform(scrollYProgress, [0, 0.15], [0, -30])
                        }}
                    >
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-none">
                            Our <span className="text-red-600">Events</span>
                        </h2>
                        <p className="text-gray-400 text-sm md:text-base mt-2 opacity-80">
                            Scroll to browse our flagship events
                        </p>
                    </motion.div>

                    {/* CARDS CONTAINER - Aligned top with padding */}
                    <div className="flex-1 flex items-start pt-32 md:pt-40 overflow-hidden">
                        <motion.div
                            style={{ x }}
                            className="flex items-center gap-6 md:gap-10 pl-[5vw] pr-[95vw]"
                        >
                            {EVENT_DATA.map((event, index) => {
                                const cardStart = index / EVENT_DATA.length
                                const cardMid = (index + 0.5) / EVENT_DATA.length
                                const cardEnd = (index + 1) / EVENT_DATA.length

                                const scale = useTransform(
                                    scrollYProgress,
                                    [cardStart - 0.05, cardMid, cardEnd + 0.05],
                                    [0.8, 1, 0.8]
                                )

                                const opacity = useTransform(
                                    scrollYProgress,
                                    [cardStart - 0.05, cardMid, cardEnd + 0.05],
                                    [0.3, 1, 0.3]
                                )

                                const rotateY = useTransform(
                                    scrollYProgress,
                                    [cardStart - 0.05, cardMid, cardEnd + 0.05],
                                    [5, 0, -5]
                                )

                                return (
                                    <motion.div
                                        key={event.id}
                                        style={{
                                            scale,
                                            opacity,
                                            rotateY
                                        }}
                                        className="flex-shrink-0 w-[280px] md:w-[340px] lg:w-[380px] h-[420px] md:h-[500px] lg:h-[560px] rounded-2xl overflow-hidden bg-black/80 backdrop-blur-sm border border-white/5 shadow-2xl relative group"
                                    >
                                        {/* Card Image */}
                                        <div className="absolute inset-0 z-0">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20" />
                                        </div>

                                        {/* Card Content */}
                                        <div className="absolute inset-0 z-10 p-6 md:p-8 flex flex-col justify-end">
                                            <div className="mb-2 flex items-center gap-2">
                                                <span className="text-red-400 text-[10px] md:text-xs font-mono uppercase tracking-wider px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
                                                    {event.category}
                                                </span>
                                            </div>

                                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight mb-3 md:mb-4">
                                                {event.title}
                                            </h3>

                                            <p className="text-gray-300 text-xs md:text-sm mb-4 line-clamp-2 opacity-90">
                                                {event.headline}
                                            </p>

                                            <div className="pt-4 border-t border-white/10">
                                                <span className="text-red-500 font-mono text-xs md:text-sm font-semibold">
                                                    {event.date}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Hover glow */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20" />
                                    </motion.div>
                                )
                            })}
                        </motion.div>
                    </div>

                    {/* BOTTOM PROGRESS BARS */}
                    <div className="absolute bottom-8 md:bottom-12 left-0 right-0 z-20 flex justify-center gap-2 px-4">
                        {EVENT_DATA.map((_, i) => (
                            <div
                                key={i}
                                className="h-1 bg-white/10 rounded-full overflow-hidden flex-1 max-w-[80px]"
                            >
                                <motion.div
                                    className="h-full bg-red-600"
                                    style={{
                                        scaleX: useTransform(
                                            scrollYProgress,
                                            [i / EVENT_DATA.length, (i + 1) / EVENT_DATA.length],
                                            [0, 1]
                                        ),
                                        transformOrigin: "left"
                                    }}
                                />
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            <style jsx>{`
                @keyframes grain {
                    0%, 100% { transform: translate(0, 0); }
                    10% { transform: translate(-5%, -10%); }
                    20% { transform: translate(-15%, 5%); }
                    30% { transform: translate(7%, -25%); }
                    40% { transform: translate(-5%, 25%); }
                    50% { transform: translate(-15%, 10%); }
                    60% { transform: translate(15%, 0%); }
                    70% { transform: translate(0%, 15%); }
                    80% { transform: translate(3%, 35%); }
                    90% { transform: translate(-10%, 10%); }
                }
            `}</style>
        </section>
    )
}
