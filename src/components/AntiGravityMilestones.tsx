'use client'

import React, { useRef, useState, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, Html, Trail, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { MILESTONES } from '../data/milestones'
import '../styles/anti-gravity-milestones.css'

// 11 Milestones data is now imported from MILESTONES data file
const EXTENDED_MILESTONES = MILESTONES

// Connection pairs for network lines
const CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10],
    [0, 3], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8], [6, 9], [7, 10]
]

function HolographicRing({ radius, speed }: { radius: number; speed: number }) {
    const ringRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (ringRef.current) {
            ringRef.current.rotation.z = state.clock.elapsedTime * speed
        }
    })

    return (
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, 0.02, 16, 100]} />
            <meshBasicMaterial color="#dc2626" transparent opacity={0.3} />
        </mesh>
    )
}

function NetworkNode({ milestone, position, index, onHoverChange }: { milestone: any; position: [number, number, number]; index: number; onHoverChange: (hovered: boolean) => void }) {
    const [hovered, setHovered] = useState(false)
    const [isClicked, setIsClicked] = useState(false)
    const [currentImgIndex, setCurrentImgIndex] = useState(0)
    const [isClient, setIsClient] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const meshRef = useRef<THREE.Mesh>(null)
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)
    const autoHideRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        setIsClient(true)
        setIsMobile(window.innerWidth <= 768)
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
            if (autoHideRef.current) clearTimeout(autoHideRef.current)
        }
    }, [])

    // Image Loop Effect (1.5s)
    useEffect(() => {
        if (!hovered && !isClicked) {
            setCurrentImgIndex(0)
            return
        }

        if (milestone.images.length <= 1) return

        const interval = setInterval(() => {
            setCurrentImgIndex((prev) => (prev + 1) % milestone.images.length)
        }, 2000)

        return () => clearInterval(interval)
    }, [hovered, isClicked, milestone.images.length])

    const handlePointerOver = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        if (autoHideRef.current) clearTimeout(autoHideRef.current)
        setHovered(true)
        onHoverChange(true)

        // PC: Auto-hide after 2 seconds if not clicked
        if (!isMobile && !isClicked) {
            autoHideRef.current = setTimeout(() => {
                if (!isClicked) { // Double check inside timeout
                    setHovered(false)
                    onHoverChange(false)
                }
            }, 2000)
        }
    }

    const handlePointerOut = () => {
        if (isClicked) return // Keep open if clicked

        if (autoHideRef.current) clearTimeout(autoHideRef.current)
        timeoutRef.current = setTimeout(() => {
            if (!isClicked) {
                setHovered(false)
                onHoverChange(false)
            }
        }, 300)
    }

    // Handle intersection for cards (manual hover on Html)
    const handleCardEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        if (autoHideRef.current) clearTimeout(autoHideRef.current)
        setHovered(true)
        onHoverChange(true)
    }

    const handleCardLeave = () => {
        if (isClicked) return // Keep open if clicked

        // Standard hide delay when leaving the card
        timeoutRef.current = setTimeout(() => {
            if (!isClicked) {
                setHovered(false)
                onHoverChange(false)
            }
        }, 300)
    }

    // Gentle floating animation
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.1
        }
    })

    // Texture loader - Load milestone image
    const texture = useMemo(() => {
        if (typeof window === 'undefined') return null
        const loader = new THREE.TextureLoader()
        const tex = loader.load(milestone.images[0])
        tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping
        return tex
    }, [milestone.images])

    return (
        <group position={position}>
            {/* Holographic Rings */}
            <HolographicRing radius={0.8} speed={0.5} />
            <HolographicRing radius={1.0} speed={-0.3} />

            {/* Main Node Sphere with Image Texture */}
            <mesh
                ref={meshRef}
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
                onClick={(e) => {
                    e.stopPropagation()
                    if (timeoutRef.current) clearTimeout(timeoutRef.current)
                    if (autoHideRef.current) clearTimeout(autoHideRef.current)

                    const nextClicked = !isClicked
                    setIsClicked(nextClicked)

                    if (nextClicked) {
                        setHovered(true)
                        onHoverChange(true)
                    } else {
                        setHovered(false)
                        onHoverChange(false)
                    }
                }}
                scale={hovered ? 0.75 : 0.65}
            >
                <sphereGeometry args={[1, 64, 64]} />
                <meshStandardMaterial
                    map={texture || undefined}
                    emissive={isClicked ? "#00d2ff" : "#000000"}
                    emissiveIntensity={isClicked ? 0.2 : 0}
                    metalness={0.4}
                    roughness={0.3}
                />
            </mesh>

            {/* Subtle Blue Under-Glow (Shadow-like) when selected/hovered */}
            {(hovered || isClicked) && (
                <pointLight
                    position={[0, -1.2, 0]}
                    distance={2}
                    intensity={0.8}
                    color="#00d2ff"
                />
            )}

            {/* Outer Glow Ring */}
            {hovered && (
                <Sphere args={[0.8, 32, 32]}>
                    <meshBasicMaterial color="#dc2626" transparent opacity={0.15} />
                </Sphere>
            )}

            {/* Hover Label with Date, Title, and View More Button */}
            {isClient && hovered && (
                <Html
                    position={[0, -1.2, 0]} // Brought closer to sphere (was -1.8)
                    center
                    className="quantum-node-label"
                    onPointerOver={handleCardEnter}
                    onPointerOut={handleCardLeave}
                    pointerEvents="auto"
                >
                    <div
                        className="quantum-label-content has-image"
                        onMouseEnter={handleCardEnter}
                        onMouseLeave={handleCardLeave}
                    >
                        {/* Image Banner Slideshow - Lazy loaded to save bandwidth */}
                        <div className="quantum-card-image-container">
                            {(hovered || isClicked) && milestone.images.map((img: string, idx: number) => (
                                <img
                                    src={img}
                                    alt={milestone.title}
                                    key={idx}
                                    className={`quantum-card-image ${idx === currentImgIndex ? 'active' : ''}`}
                                    loading="lazy"
                                />
                            ))}
                        </div>

                        <div className="quantum-card-body">
                            <div className="quantum-year">{milestone.year}</div>
                            <div className="quantum-title">{milestone.title}</div>
                            <div
                                className="quantum-view-more cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    window.location.href = `/milestones/${milestone.id}`
                                }}
                            >
                                View More →
                            </div>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    )
}

function ConnectionLine({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
    const points = useMemo(() => {
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(...start),
            new THREE.Vector3(...end)
        ])
        return curve.getPoints(50)
    }, [start, end])

    return (
        <line>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={points.length}
                    array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
                    itemSize={3}
                />
            </bufferGeometry>
            <lineBasicMaterial color="#dc2626" transparent opacity={0.2} />
        </line>
    )
}

function ParticleTrail({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
    const particleRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (particleRef.current) {
            const t = (Math.sin(state.clock.elapsedTime * 0.5) + 1) / 2
            particleRef.current.position.x = start[0] + (end[0] - start[0]) * t
            particleRef.current.position.y = start[1] + (end[1] - start[1]) * t
            particleRef.current.position.z = start[2] + (end[2] - start[2]) * t
        }
    })

    return (
        <mesh ref={particleRef}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#dc2626" />
        </mesh>
    )
}

function Scene() {
    const [anyHovered, setAnyHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        setIsMobile(window.innerWidth <= 768)
    }, [])

    // 3D orbital layout for nodes
    const nodePositions = useMemo(() => {
        const radius = 8
        return EXTENDED_MILESTONES.map((_, i) => {
            const angle = (i / EXTENDED_MILESTONES.length) * Math.PI * 2
            const height = Math.sin(i * 0.5) * 3
            return [
                Math.cos(angle) * radius,
                height,
                Math.sin(angle) * radius
            ] as [number, number, number]
        })
    }, [])

    return (
        <>
            {/* Orbital Controls - Optimized for scrolling */}
            <OrbitControls
                enableZoom={true}
                enablePan={false}
                enableRotate={true}
                minDistance={5}
                maxDistance={30}
                autoRotate={true}
                autoRotateSpeed={isMobile ? 0.5 : 1.5}
                enableDamping={true}
                dampingFactor={0.05}
                zoomSpeed={0.5}
            />

            {/* Space Background - Removed Stars as requested */}

            {/* Lighting */}
            <ambientLight intensity={0.3} />
            <pointLight position={[0, 0, 0]} intensity={1} color="#dc2626" />

            {/* Network Nodes */}
            {EXTENDED_MILESTONES.map((milestone, i) => (
                <NetworkNode
                    key={milestone.id}
                    milestone={milestone}
                    position={nodePositions[i]}
                    index={i}
                    onHoverChange={setAnyHovered}
                />
            ))}

            {/* Connection Lines */}
            {CONNECTIONS.map(([start, end], i) => (
                <group key={i}>
                    <ConnectionLine start={nodePositions[start]} end={nodePositions[end]} />
                    <ParticleTrail start={nodePositions[start]} end={nodePositions[end]} />
                </group>
            ))}
        </>
    )
}

export default function AntiGravityMilestones() {
    const [isVisible, setIsVisible] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        setIsMobile(window.innerWidth <= 768)

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting)
            },
            {
                threshold: 0.01,
                rootMargin: '400px' // Start loading 400px before user reaches it
            }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current)
            }
        }
    }, [])

    return (
        <section ref={sectionRef} className="quantum-network-section" id="milestones-3d">
            {/* Section Heading */}
            <div className="milestones-header-content">
                <h2 className="milestones-main-title">Our <span className="highlight-red">Milestones</span></h2>
                <p className="milestones-subtitle">From our inception to national recognition, here is the timeline of our rapid growth.</p>
            </div>

            {/* 3D Canvas with Suspense for faster perceivable load */}
            <div className="three-canvas-container">
                <Canvas camera={{ position: [0, 5, isMobile ? 22 : 15], fov: 60 }}>
                    <React.Suspense fallback={null}>
                        <Scene />
                    </React.Suspense>
                </Canvas>
            </div>

            {/* Scroll Navigation Slider - Only visible when section is in view */}
            <div className={`quantum-scroll-nav ${isVisible ? 'is-visible' : ''}`}>
                <div className="scroll-indicator">
                    <svg width="24" height="60" viewBox="0 0 24 60">
                        <line x1="12" y1="0" x2="12" y2="60" stroke="#00d2ff" strokeWidth="2" opacity="0.4" />
                        <circle cx="12" cy="30" r="6" fill="#00d2ff" className="scroll-dot" />
                    </svg>
                </div>
                <div className="scroll-hints">
                    <div className="scroll-hint scroll-up" onClick={() => window.scrollBy({ top: -window.innerHeight, behavior: 'smooth' })}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="18 15 12 9 6 15"></polyline>
                        </svg>
                    </div>
                    <div className="scroll-hint scroll-down" onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </div>
                </div>
            </div>

            {/* Mobile Touch Hint */}
            <div className="mobile-touch-hint-container">
                {/* CSS will handle display logic */}
            </div>
        </section>
    )
}
