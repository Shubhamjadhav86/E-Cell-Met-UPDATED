'use client'

import React, { useRef, useState, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Float } from '@react-three/drei'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import NextImage from 'next/image'

// Expanded Event Data (15 Items)
// Replaced broken image for "STARTUP BOOTCAMP" with a working one
const CONSTELLATION_EVENTS = [
    {
        id: "1",
        title: "E-SUMMIT '24",
        date: "Feb 09, 2024",
        category: "Flagship",
        description: "The National Entrepreneurship Summit achieved AIR-05 at IIT Bombay. Featured 50+ speakers, 5000+ attendees, and groundbreaking sessions on AI and Startups.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "2",
        title: "IPL AUCTION",
        date: "Dec 01, 2024",
        category: "Simulation",
        description: "A high-stakes simulation of the IPL Auction where teams strategically bid for players. Tested financial acumen and resource management skills.",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "3",
        title: "EUREKA! 2024",
        date: "Sep 30, 2024",
        category: "Competition",
        description: "Zonal level business model competition fostering student innovations. Winners proceeded to the national finals at IIT Bombay.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "4",
        title: "MET ILLUMINATE",
        date: "Feb 27, 2023",
        category: "Workshop",
        description: "A comprehensive workshop series illuminating the path of entrepreneurship. Covered topics from ideation to funding.",
        image: "https://images.unsplash.com/photo-1475721027187-402ad2989a38?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "5",
        title: "WEC 2025",
        date: "Jan 27, 2025",
        category: "Flagship",
        description: "Western Entrepreneurship Challenge. Secured 1st Runner-Up position, showcasing exceptional business planning and execution.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "6",
        title: "IPL AUCTION 2.0",
        date: "Nov 22, 2025",
        category: "Simulation",
        description: "The sequel to our hit simulation event. Bigger budget, more teams, and evolved bidding strategies.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "7",
        title: "STARTUP BOOTCAMP",
        date: "Aug 15, 2024",
        category: "Workshop",
        description: "Intensive 3-day bootcamp for early-stage startups. Mentorship from industry veterans.",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop" // REPLACED
    },
    {
        id: "8",
        title: "INNOVATION DRIVES",
        date: "Oct 10, 2024",
        category: "Initiative",
        description: "Campus-wide drive to identify and support innovative student projects.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "9",
        title: "TEDx MET",
        date: "Mar 05, 2025",
        category: "Talk",
        description: "Independently organized TED event featuring inspiring talks from diverse fields.",
        image: "https://images.unsplash.com/photo-1475721027187-402ad2989a38?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "10",
        title: "HACKATHON '24",
        date: "Jan 15, 2024",
        category: "Competition",
        description: "24-hour coding marathon to solve real-world problems.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "11",
        title: "FOUNDER'S TALK",
        date: "May 20, 2024",
        category: "Talk",
        description: "Candid conversation with successful alumni founders.",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "12",
        title: "PITCH PERFECT",
        date: "Jul 01, 2024",
        category: "Competition",
        description: "Elevator pitch competition. 60 seconds to win investors.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "13",
        title: "BIZ QUIZ",
        date: "Sep 05, 2024",
        category: "Competition",
        description: "Business trivia competition testing market knowledge.",
        image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "14",
        title: "ALUMNI MEET",
        date: "Dec 25, 2024",
        category: "Networking",
        description: "Annual gathering of E-Cell alumni networking with current students.",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "15",
        title: "FUTURE PRENEURS",
        date: "Apr 10, 2025",
        category: "Initiative",
        description: "School outreach program to spark entrepreneurial interest in students.",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2070&auto=format&fit=crop"
    }
]

// --- 3D COMPONENTS ---

function WarpTunnel() {
    return (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[10, 2, 100, 32, 20, true]} />
            <meshStandardMaterial
                side={THREE.BackSide}
                color="#050000"
                emissive="#220000"
                emissiveIntensity={0.2}
                wireframe
                transparent
                opacity={0.1}
            />
        </mesh>
    )
}

function EventCardNode({ event, position, onClick, isActive, scrollZ }: { event: any, position: [number, number, number], onClick: () => void, isActive: boolean, scrollZ: number }) {
    const meshRef = useRef<THREE.Group>(null)
    const [hovered, setHovered] = useState(false)

    useFrame((state) => {
        if (!meshRef.current) return

        // Calculate actual Z position relative to camera including scroll
        const actualZ = position[2] + scrollZ

        // Loop the tunnel!
        // If it goes too far behind (z > 5), move it to front
        // Tunnel length approx 80
        const tunnelLength = 80
        const loopedZ = ((actualZ + 20) % tunnelLength) - 60

        meshRef.current.position.set(position[0], position[1], loopedZ)

        // Face camera
        meshRef.current.lookAt(0, 0, 20) // Look at camera roughly

        // Hover anim
        if (hovered) {
            meshRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1)
        } else {
            meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
        }
    })

    const texture = useMemo(() => {
        return new THREE.TextureLoader().load(event.image)
    }, [event.image])

    return (
        <group ref={meshRef}>
            <Float floatIntensity={1} rotationIntensity={0.5} speed={2}>
                <mesh
                    onClick={(e) => { e.stopPropagation(); onClick() }}
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                >
                    <boxGeometry args={[3, 2, 0.1]} />
                    <meshStandardMaterial
                        map={texture}
                        color={isActive ? "#ffffff" : "#aaaaaa"}
                        emissive={isActive ? "#ff0000" : "#000000"}
                        emissiveIntensity={isActive ? 0.5 : 0}
                        roughness={0.2}
                        metalness={0.8}
                    />
                </mesh>

                {/* Glow Border */}
                <mesh position={[0, 0, -0.06]}>
                    <boxGeometry args={[3.1, 2.1, 0.05]} />
                    <meshBasicMaterial color="#ff0000" transparent opacity={hovered ? 0.8 : 0.3} />
                </mesh>

                {/* Label (Visible on Hover/Active) */}
                <Html position={[0, -1.2, 0]} transform distanceFactor={5} style={{ pointerEvents: 'none', opacity: hovered ? 1 : 0.5 }}>
                    <div className="bg-black/90 border border-red-500/50 px-4 py-2 text-center w-48 backdrop-blur-md">
                        <div className="text-red-500 text-[10px] tracking-widest uppercase">{event.category}</div>
                        <div className="text-white font-bold text-sm truncate">{event.title}</div>
                    </div>
                </Html>
            </Float>
        </group>
    )
}

function VortexScene({ onSelect, activeId, scrollProgress }: { onSelect: (event: any) => void, activeId: string | null, scrollProgress: number }) {
    // Generate Spiral Positions
    const nodes = useMemo(() => {
        const items = []
        for (let i = 0; i < CONSTELLATION_EVENTS.length; i++) {
            const angle = (i / CONSTELLATION_EVENTS.length) * Math.PI * 4 // 2 full turns
            const radius = 5 // Tunnel radius
            // Z-depth distribution
            const z = -i * 5

            items.push({
                event: CONSTELLATION_EVENTS[i],
                position: [Math.cos(angle) * radius, Math.sin(angle) * radius, z] as [number, number, number]
            })
        }
        return items
    }, [])

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[0, 0, 10]} intensity={2} color="#ff0000" distance={20} />

            {/* Fog for depth hiding */}
            <fog attach="fog" args={['#000000', 5, 40]} />

            <WarpTunnel />

            {nodes.map((node, i) => (
                <EventCardNode
                    key={node.event.id}
                    event={node.event}
                    position={node.position}
                    isActive={activeId === node.event.id}
                    onClick={() => onSelect(node.event)}
                    scrollZ={scrollProgress * 100} // Sensitivity
                />
            ))}
        </>
    )
}

export default function EventConstellation() {
    const [activeEvent, setActiveEvent] = useState<any>(null)
    const [mounted, setMounted] = useState(false)
    const [scrollVal, setScrollVal] = useState(0)

    // Auto-scroll / Fly visual
    useEffect(() => {
        setMounted(true)
        let animationId: number
        const animate = () => {
            setScrollVal(prev => prev + 0.005) // Constant forward flight
            animationId = requestAnimationFrame(animate)
        }
        animationId = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animationId)
    }, [])

    return (
        <section id="event-constellation" className="relative w-full h-[120vh] bg-transparent overflow-hidden flex flex-col items-center justify-center">

            {/* Title - Fixed overlay */}
            <div className="absolute top-20 z-10 text-center pointer-events-none mix-blend-difference">
                <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter opacity-80">
                    TIME <span className="text-red-600">WARP</span>
                </h2>
                <p className="text-white/50 text-sm tracking-[1em] mt-2 uppercase">Journey Through Events</p>
            </div>

            {/* 3D Scene */}
            <div className="absolute inset-0 z-0">
                {mounted && (
                    <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: true, alpha: true }}>
                        <React.Suspense fallback={null}>
                            <VortexScene
                                onSelect={setActiveEvent}
                                activeId={activeEvent?.id || null}
                                scrollProgress={scrollVal}
                            />
                        </React.Suspense>
                    </Canvas>
                )}
            </div>

            {/* Detail Overlay */}
            <AnimatePresence>
                {activeEvent && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                        onClick={() => setActiveEvent(null)}
                    >
                        <div
                            className="bg-[#0a0a0a] border border-white/10 w-full max-w-4xl h-[80vh] rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setActiveEvent(null)}
                                className="absolute top-6 right-6 text-white/50 hover:text-white z-30 bg-black/50 rounded-full p-2"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>

                            {/* Image Side */}
                            <div className="w-full md:w-1/2 h-64 md:h-full relative">
                                <NextImage
                                    src={activeEvent.image}
                                    alt={activeEvent.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 md:opacity-40" />
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto flex flex-col justify-center">
                                <span className="text-red-500 font-mono tracking-widest text-sm mb-2">{activeEvent.category}</span>
                                <h3 className="text-4xl md:text-5xl font-black text-white mb-4 leading-none">{activeEvent.title}</h3>
                                <div className="w-20 h-1 bg-red-600 mb-6" />
                                <p className="text-gray-300 text-lg leading-relaxed mb-8">{activeEvent.description}</p>

                                <div className="grid grid-cols-2 gap-4 text-sm font-mono text-gray-500 border-t border-white/10 pt-6">
                                    <div>
                                        <span className="block text-gray-400">DATE</span>
                                        {activeEvent.date}
                                    </div>
                                    <div>
                                        <span className="block text-gray-400">STATUS</span>
                                        COMPLETED
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hints */}
            <div className="absolute bottom-10 z-10 flex gap-8 text-white/20 text-xs font-mono">
                <span>SCROLL_VELOCITY: NORMAL</span>
                <span>TARGET_LOCK: {activeEvent ? 'ENGAGED' : 'SEARCHING...'}</span>
            </div>
        </section>
    )
}
