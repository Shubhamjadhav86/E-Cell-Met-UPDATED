'use client'

import React, { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, MotionValue, useInView } from 'framer-motion'
import { ArrowRight, Volume2, VolumeX } from 'lucide-react'
import { EVENTS_DATA } from '@/data/events'

export default function CircularScrollVideo() {
    const containerRef = useRef<HTMLDivElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const mobileVideoRef = useRef<HTMLVideoElement>(null)
    const [isMuted, setIsMuted] = React.useState(true)

    // Check if videos are in view
    const isDesktopInView = useInView(videoRef, { amount: 0.8 }) // 80% visible
    const isMobileInView = useInView(mobileVideoRef, { amount: 0.8 }) // 80% visible

    // Handle Desktop Video Playback
    useEffect(() => {
        if (videoRef.current) {
            if (isDesktopInView) {
                videoRef.current.play().catch(e => console.log("Autoplay prevented", e))
            } else {
                videoRef.current.pause()
            }
        }
    }, [isDesktopInView])

    // Handle Mobile Video Playback
    useEffect(() => {
        if (mobileVideoRef.current) {
            if (isMobileInView) {
                mobileVideoRef.current.play().catch(e => console.log("Autoplay prevented", e))
            } else {
                mobileVideoRef.current.pause()
            }
        }
    }, [isMobileInView])

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted
            setIsMuted(!isMuted)
        }
        // Also toggle for mobile if it exists/is visible
        if (mobileVideoRef.current) {
            mobileVideoRef.current.muted = !isMuted
            // State is shared, so one toggle is enough for the UI state, 
            // but we need to ensure the element property is updated if we want them synced or just one active.
            // Since they are separate elements, let's just use the state to drive the muted prop if possible,
            // or manually set it. The video tag has `muted={isMuted}` so React handles it.
        }
    }

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    // Split events
    const midIndex = Math.ceil(EVENTS_DATA.length / 2)
    const leftEvents = EVENTS_DATA.slice(0, midIndex)
    const rightEvents = EVENTS_DATA.slice(midIndex)

    return (
        <>
            {/* MOBILE LAYOUT (Stacks Content) */}
            <div className="block md:hidden bg-[#050505] min-h-screen py-10 pb-20 overflow-x-hidden">
                <div className="flex flex-col items-center w-full">
                    {/* Heading */}
                    <div className="text-center mb-6 px-4">
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase drop-shadow-2xl">
                            Event <span className="text-red-600">Highlights</span>
                        </h2>
                        <div className="w-16 h-1 bg-red-600 mx-auto mt-2 rounded-full" />
                    </div>

                    {/* Mobile Video Circle */}
                    <div className="relative z-20 w-64 h-64 rounded-full overflow-hidden border-[6px] border-white/5 shadow-[0_0_50px_rgba(220,38,38,0.3)] bg-black mb-8 group/video">
                        <video
                            ref={mobileVideoRef}
                            src="/assets/WEC.mp4"
                            loop
                            muted={isMuted}
                            playsInline
                            className="w-full h-full object-cover transform scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white z-30 pointer-events-auto"
                        >
                            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                        </button>
                    </div>

                    {/* Mobile Marquee Rows */}
                    <div className="w-full flex flex-col gap-6 overflow-hidden">
                        {/* Row 1: Left Direction */}
                        <MarqueeRow events={EVENTS_DATA} direction="left" speed={50} />

                        {/* Row 2: Right Direction */}
                        <MarqueeRow events={EVENTS_DATA} direction="right" speed={50} />
                    </div>
                </div>
            </div>

            {/* DESKTOP LAYOUT (Orbit Scroll) */}
            <section ref={containerRef} className="hidden md:block relative bg-[#050505] h-[300vh]" style={{ touchAction: 'pan-y' }}>
                <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                    {/* Section Heading - Absolute Top */}
                    <div className="absolute top-8 md:top-12 left-0 w-full text-center z-40 pointer-events-none">
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase drop-shadow-2xl">
                            Event <span className="text-red-600">Highlights</span>
                        </h2>
                        <div className="w-24 h-1 bg-red-600 mx-auto mt-4 rounded-full" />
                    </div>

                    {/* Central Video */}
                    <div className="relative z-20 w-[280px] h-[280px] md:w-[450px] md:h-[450px] rounded-full overflow-hidden border-[8px] border-white/5 shadow-[0_0_100px_rgba(220,38,38,0.2)] bg-black mt-20 md:mt-32 group/video">
                        <video
                            ref={videoRef}
                            src="/assets/WEC.mp4"
                            loop
                            muted={isMuted}
                            playsInline
                            className="w-full h-full object-cover transform scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />

                        {/* Audio Control */}
                        <button
                            onClick={toggleMute}
                            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-red-600 hover:border-red-500 transition-all duration-300 z-30 pointer-events-auto"
                        >
                            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                        </button>
                    </div>

                    {/* Left Orbit Path */}
                    <div className="absolute inset-0 pointer-events-none">
                        {leftEvents.map((event, i) => (
                            <OrbitCard
                                key={event.id}
                                card={event}
                                index={i}
                                total={leftEvents.length}
                                side="left"
                                scrollProgress={smoothProgress}
                            />
                        ))}
                    </div>

                    {/* Right Orbit Path */}
                    <div className="absolute inset-0 pointer-events-none">
                        {rightEvents.map((event, i) => (
                            <OrbitCard
                                key={event.id}
                                card={event}
                                index={i}
                                total={rightEvents.length}
                                side="right"
                                scrollProgress={smoothProgress}
                            />
                        ))}
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        style={{ opacity: useTransform(scrollYProgress, [0.9, 1], [1, 0]) }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 text-sm animate-pulse"
                    >
                        Scroll
                    </motion.div>
                </div>
            </section>
        </>
    )
}

interface OrbitCardProps {
    card: any
    index: number
    total: number
    side: 'left' | 'right'
    scrollProgress: MotionValue<number>
}


function MarqueeRow({ events, direction, speed }: { events: any[], direction: 'left' | 'right', speed: number }) {
    // Duplicate events to create infinite loop effect (at least 4x to cover width)
    const repeatedEvents = [...events, ...events, ...events, ...events]

    return (
        <div className="flex overflow-hidden w-full relative">
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#050505] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#050505] to-transparent z-10" />

            <motion.div
                className="flex gap-4 px-2"
                initial={{ x: direction === 'left' ? "0%" : "-50%" }}
                animate={{ x: direction === 'left' ? "-50%" : "0%" }}
                transition={{
                    duration: speed,
                    ease: "linear",
                    repeat: Infinity
                }}
                style={{ width: "max-content" }}
            >
                {repeatedEvents.map((event, i) => (
                    <div key={`${event.id}-${i}`} className="relative w-48 h-32 flex-shrink-0 rounded-xl overflow-hidden border border-white/10 shadow-lg group bg-[#0a0a0a]">
                        <img src={event.image} alt={event.title} className="absolute inset-0 w-full h-full object-cover opacity-70" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        <div className="absolute bottom-2 left-3 right-3">
                            <div className="text-[8px] text-red-500 font-bold uppercase tracking-wider mb-0.5">{event.category}</div>
                            <h3 className="text-xs font-bold text-white leading-none uppercase truncate">{event.title}</h3>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    )
}

function OrbitCard({ card, index, total, side, scrollProgress }: OrbitCardProps) {
    // LAYOUT CONFIGURATION
    const radius = 420 // Increased radius slightly
    const cardSpacing = 30 // Increased spacing
    const visibleRange = 50 // +/- Degrees to show ~3 cards cleanly

    // Base Angle
    const baseAngle = side === 'left' ? 180 : 0

    // Scroll Mapping
    // Scroll Mapping
    // We want Rot to go from -MaxOffset to +MaxOffset
    // Offset[0] = Max (e.g. 60). We want StartRot s.t. Angle = Base.
    // Base + 60 + Rot = Base => Rot = -60.
    // Offset[N] = Min (e.g. -60). We want EndRot s.t. Angle = Base.
    // Base - 60 + Rot = Base => Rot = +60.

    const totalArc = (total - 1) * cardSpacing
    const startRotation = -(totalArc / 2)
    const endRotation = (totalArc / 2)

    // Add slight buffer to allow scrolling past the exact center
    const currentRotation = useTransform(scrollProgress, [0, 1], [startRotation - 15, endRotation + 15])

    const angleDeg = useTransform(currentRotation, (rot) => {
        const centerOffset = (total - 1) * cardSpacing / 2
        // Inverse order: Index 0 starts with Positive offset (Top potential)
        const cardSpecificOffset = centerOffset - (index * cardSpacing)

        const scrollDir = side === 'left' ? -1 : 1

        // Final Robust Formula:
        // Left (-1): 180 + Off + Rot. (Off+Rot=0 at start -> 180). (Rot increases -> Angle increases -> Moves Up).
        // Right (1): 0 - Off - Rot. (Off+Rot=0 at start -> 0). (Rot increases -> Angle decreases -> Moves Up).
        // Simplified: Base - (Dir * (Off + Rot))
        return baseAngle - (scrollDir * (cardSpecificOffset + rot))
    })

    const x = useTransform(angleDeg, (deg) => {
        const rad = (deg * Math.PI) / 180
        return Math.cos(rad) * radius
    })

    const y = useTransform(angleDeg, (deg) => {
        const rad = (deg * Math.PI) / 180
        return Math.sin(rad) * radius
    })

    const opacity = useTransform(angleDeg, (deg) => {
        let diff = Math.abs(deg - baseAngle)
        if (diff > visibleRange) return 0
        // Slower fade for the 3 central ones
        return 1 - Math.pow(diff / visibleRange, 3)
    })

    const scale = useTransform(angleDeg, (deg) => {
        let diff = Math.abs(deg - baseAngle)
        if (diff > visibleRange) return 0.5
        return 1 - (diff / visibleRange) * 0.2
    })

    const zIndex = useTransform(opacity, (op) => Math.round(op * 100))

    return (
        <motion.div
            style={{ x, y, opacity, scale, zIndex }}
            className="absolute top-1/2 left-1/2 -ml-[140px] -mt-[80px] w-[280px] h-40 md:w-[320px] md:h-44 pointer-events-auto"
        >
            <div className="w-full h-full p-5 rounded-[2.5rem] bg-gradient-to-br from-[#121212] via-[#0a0a0a] to-black border border-white/10 shadow-2xl flex flex-col justify-between hover:border-red-600/50 transition-all duration-300 backdrop-blur-md group">

                {/* Background Image */}
                {card.image && (
                    <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden">
                        <img src={card.image} alt={card.title} className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    </div>
                )}

                <div className="relative z-10 flex justify-between items-start">
                    <div className="bg-white/5 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-white/90 border border-white/5 group-hover:bg-red-600 group-hover:text-white transition-colors">
                        {card.date}
                    </div>
                    <ArrowRight className="text-white/40 group-hover:text-red-400 transition-colors" size={16} />
                </div>

                <div className="relative z-10">
                    <div className="text-red-500 text-[9px] font-bold uppercase tracking-wider mb-0.5">{card.category || 'Event'}</div>
                    <h3 className="text-xl font-bold text-white leading-none mb-1 group-hover:text-red-400 transition-colors uppercase">{card.title}</h3>
                </div>
            </div>
        </motion.div>
    )
}
