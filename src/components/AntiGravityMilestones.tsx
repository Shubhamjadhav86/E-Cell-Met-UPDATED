'use client'

import React, { useRef, useState, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, Html } from '@react-three/drei'
import * as THREE from 'three'
import { MILESTONES } from '../data/milestones'
import '../styles/anti-gravity-milestones.css'
import NextImage from 'next/image'

// Helper to remove emojis
const stripEmojis = (str: string) => {
    if (!str) return '';
    return str
        .replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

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
            <meshBasicMaterial color="#00f3ff" transparent opacity={0.6} />
        </mesh>
    )
}

function NetworkNode({ milestone, position, index, onHoverChange, onSelect }: { milestone: any; position: [number, number, number]; index: number; onHoverChange: (hovered: boolean) => void; onSelect: (index: number) => void }) {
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

        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768)
        }

        // Initial check
        handleResize()

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
            if (autoHideRef.current) clearTimeout(autoHideRef.current)
        }
    }, [])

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

        if (!isMobile && !isClicked) {
            autoHideRef.current = setTimeout(() => {
                if (!isClicked) {
                    setHovered(false)
                    onHoverChange(false)
                }
            }, 2000)
        }
    }

    const handlePointerOut = () => {
        if (isClicked) return
        if (autoHideRef.current) clearTimeout(autoHideRef.current)
        timeoutRef.current = setTimeout(() => {
            if (!isClicked) {
                setHovered(false)
                onHoverChange(false)
            }
        }, 300)
    }

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.1
        }
    })

    const texture = useMemo(() => {
        if (typeof window === 'undefined') return null
        const loader = new THREE.TextureLoader()
        // Use the first image if available, otherwise fallback to the E-Cell logo
        const imagePath = (milestone.images && milestone.images.length > 0 && milestone.images[0])
            ? milestone.images[0]
            : '/assets/ecell_logo.png'

        const tex = loader.load(imagePath, undefined, undefined, (err) => {
            console.warn(`Failed to load texture for milestone ${milestone.title}:`, err)
        })
        tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping
        return tex
    }, [milestone.images])

    return (
        <group position={position}>
            <HolographicRing radius={0.8} speed={0.5} />
            <HolographicRing radius={1.0} speed={-0.3} />
            <mesh
                ref={meshRef}
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
                onClick={(e) => {
                    e.stopPropagation()
                    setIsClicked(!isClicked)
                    onSelect(index)
                }}
                scale={hovered ? 0.75 : 0.65}
            >
                <sphereGeometry args={[1, 64, 64]} />
                <meshStandardMaterial
                    map={texture || undefined}
                    emissive={isClicked ? "#00d2ff" : "#440000"}
                    emissiveIntensity={isClicked ? 0.5 : 0.4}
                    metalness={0.6}
                    roughness={0.2}
                    color={isClicked ? "#ffffff" : "#ffcccc"}
                />
            </mesh>
            {isClient && hovered && (
                <Html position={[0, -1.2, 0]} center className="quantum-node-label" pointerEvents="none">
                    <div className="quantum-label-content">
                        <div className="quantum-year">{milestone.year}</div>
                        <div className="quantum-title">{stripEmojis(milestone.title)}</div>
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
            <lineBasicMaterial color="#00f3ff" transparent opacity={0.6} linewidth={2} />
        </line>
    )
}

function ParticleTrail({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
    const particleRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (particleRef.current) {
            const t = (Math.sin(state.clock.elapsedTime * 0.5) + 1) / 2
            particleRef.current.position.set(
                start[0] + (end[0] - start[0]) * t,
                start[1] + (end[1] - start[1]) * t,
                start[2] + (end[2] - start[2]) * t
            )
        }
    })

    return (
        <mesh ref={particleRef}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshBasicMaterial color="#00ffff" toneMapped={false} />
        </mesh>
    )
}


function Scene({ milestones, onSelect }: { milestones: any[]; onSelect: (index: number) => void }) {
    const [anyHovered, setAnyHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768)
        }

        handleResize()
        window.addEventListener('resize', handleResize)

        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const nodePositions = useMemo(() => {
        const radius = 8
        return milestones.map((_, i) => {
            const angle = (i / milestones.length) * Math.PI * 2
            const height = Math.sin(i * 0.5) * 3
            return [Math.cos(angle) * radius, height, Math.sin(angle) * radius] as [number, number, number]
        })
    }, [milestones])

    // Generate dynamic connections based on available milestones
    const dynamicConnections = useMemo(() => {
        const conns: [number, number][] = []
        const len = milestones.length
        if (len < 2) return conns

        for (let i = 0; i < len; i++) {
            // Sequential connection
            if (i < len - 1) conns.push([i, i + 1])

            // Cross connection (skip 2) - matching the original pattern roughly
            if (i + 3 < len) conns.push([i, i + 3])
        }
        return conns
    }, [milestones.length])

    return (
        <>
            <OrbitControls
                enableZoom={true}
                enablePan={false}
                enableRotate={true}
                minDistance={5}
                maxDistance={30}
                autoRotate={!anyHovered}
                autoRotateSpeed={isMobile ? 0.5 : 1.5}
                enableDamping={true}
                dampingFactor={0.05}
                zoomSpeed={0.5}
            />
            <ambientLight intensity={2.0} />
            <pointLight position={[10, 10, 10]} intensity={2.5} color="#00e5ff" />
            <pointLight position={[-10, -10, -10]} intensity={1.0} color="#00d2ff" />
            {milestones.map((milestone, i) => (
                <NetworkNode
                    key={milestone._id || milestone.id}
                    milestone={milestone}
                    position={nodePositions[i]}
                    index={i}
                    onHoverChange={setAnyHovered}
                    onSelect={onSelect}
                />
            ))}
            {dynamicConnections.map(([start, end], i) => (
                <group key={i}>
                    <ConnectionLine start={nodePositions[start]} end={nodePositions[end]} />
                    <ParticleTrail start={nodePositions[start]} end={nodePositions[end]} />
                </group>
            ))}
        </>
    )
}

function NavCard({ milestone, index, isActive, onClick }: { milestone: any; index: number; isActive: boolean; onClick: () => void }) {
    // Fixed image (no loop)
    const currentImage = milestone.images && milestone.images.length > 0
        ? milestone.images[0]
        : '/assets/ecell png.png'

    return (
        <div
            className={`milestone-nav-item ${isActive ? 'active' : ''}`}
            onClick={onClick}
        >
            <div className="nav-globe-wrapper">
                <NextImage
                    src={currentImage}
                    alt={milestone.title}
                    className="nav-globe-img"
                    width={100}
                    height={100}
                    style={{ objectFit: 'cover' }}
                />
                <div className="nav-globe-glow"></div>
            </div>
            <div className="nav-label">
                <span className="nav-year" style={{ color: '#00e5ff' }}>{milestone.year.toString().split(' ').pop()}</span>
                <span className="nav-title">{stripEmojis(milestone.title)}</span>
            </div>
        </div>
    )
}

export default function AntiGravityMilestones({ initialMilestones }: { initialMilestones?: any[] }) {
    // Initialize with prop data, fallback to static MILESTONES
    const [milestones, setMilestones] = useState(
        initialMilestones && initialMilestones.length > 0
            ? initialMilestones
            : MILESTONES
    )

    // Fetch data from API only if no initial data provided
    useEffect(() => {
        if (initialMilestones && initialMilestones.length > 0) return

        const fetchMilestones = async () => {
            try {
                const res = await fetch('/api/milestones')
                if (!res.ok) {
                    // Use fallback on network error
                    setMilestones(MILESTONES)
                    return
                }
                const data = await res.json()

                // Only use API data if it's a non-empty array, otherwise use fallback
                if (Array.isArray(data) && data.length > 0) {
                    setMilestones(data)
                } else {
                    setMilestones(MILESTONES)
                }
            } catch (error) {
                console.error("Failed to fetch milestones:", error)
                // Use fallback on error
                setMilestones(MILESTONES)
            }
        }

        fetchMilestones()
    }, [initialMilestones])

    const [isVisible, setIsVisible] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [activeIndex, setActiveIndex] = useState(0)
    const [showCard, setShowCard] = useState(false)
    const [cardImgIndex, setCardImgIndex] = useState(0)
    const sectionRef = useRef<HTMLElement>(null)
    const navRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768)
        }

        handleResize()
        window.addEventListener('resize', handleResize)

        const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
            threshold: 0.01,
            rootMargin: '400px'
        })
        if (sectionRef.current) observer.observe(sectionRef.current)
        return () => {
            window.removeEventListener('resize', handleResize)
            if (sectionRef.current) observer.unobserve(sectionRef.current)
        }
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            if (!navRef.current) return
            const items = navRef.current.querySelectorAll('.milestone-nav-item')
            const navRect = navRef.current.getBoundingClientRect()
            const isHorizontal = window.innerWidth <= 768

            const navCenter = isHorizontal
                ? navRect.left + navRect.width / 2
                : navRect.top + navRect.height / 2

            items.forEach((item: any, idx) => {
                const rect = item.getBoundingClientRect()
                const itemCenter = isHorizontal
                    ? rect.left + rect.width / 2
                    : rect.top + rect.height / 2

                const distance = Math.abs(navCenter - itemCenter)
                const maxDistance = isHorizontal ? 150 : 250
                const scale = Math.max(0.7, 1.4 - (distance / maxDistance))
                const opacity = Math.max(0.2, 1 - (distance / maxDistance))

                // Set scale as a CSS variable to avoid conflict with CSS translateX highlight
                item.style.setProperty('--scale', scale.toString())
                item.style.opacity = opacity.toString()

                if (distance < 50 && activeIndex !== idx) {
                    setActiveIndex(idx)
                    if (!isProgrammaticScroll.current) {
                        setShowCard(false) // Hide card when scrolling to a new milestone, unless it's programmatic
                    }
                }
            })
        }

        const nav = navRef.current
        if (nav) {
            nav.addEventListener('scroll', handleScroll)
            setTimeout(handleScroll, 100)
        }
        return () => nav?.removeEventListener('scroll', handleScroll)
    }, [activeIndex])

    // Image Loop Logic for Detail Card
    useEffect(() => {
        if (!showCard) {
            setCardImgIndex(0)
            return
        }
        const interval = setInterval(() => {
            if (activeMilestone && activeMilestone.images && activeMilestone.images.length > 0) {
                setCardImgIndex((prev) => (prev + 1) % activeMilestone.images.length)
            }
        }, 3000)
        return () => clearInterval(interval)
    }, [showCard, activeIndex, milestones])

    const isProgrammaticScroll = useRef(false)

    const handleSelectMilestone = (i: number) => {
        setActiveIndex(i)
        setShowCard(true)
        isProgrammaticScroll.current = true

        const nav = navRef.current
        if (nav) {
            const item = nav.children[i] as HTMLElement
            const isHorizontal = window.innerWidth <= 768
            nav.scrollTo({
                top: isHorizontal ? 0 : item.offsetTop - nav.offsetHeight / 2 + item.offsetHeight / 2,
                left: isHorizontal ? item.offsetLeft - nav.offsetWidth / 2 + item.offsetWidth / 2 : 0,
                behavior: 'smooth'
            })

            // Reset programmatic flag after animation
            setTimeout(() => {
                isProgrammaticScroll.current = false
            }, 800)
        }
    }

    const activeMilestone = milestones[activeIndex] || milestones[0]

    return (
        <section ref={sectionRef} className="quantum-network-section" id="milestones-3d">
            <video
                loop
                muted
                playsInline
                preload="none"
                className="milestones-bg-video"
                style={{ opacity: 0.25 }}
                src="/assets/milestone.mp4"
                onLoadedData={(e) => {
                    (e.target as HTMLVideoElement).play().catch(() => {
                        // Ignore autoplay errors
                    })
                }}
            ></video>

            <div className="milestones-header-content">
                <h2 className="milestones-main-title">Our <span className="highlight-red">Milestones</span></h2>
                <p className="milestones-subtitle">From our inception to national recognition, here is the timeline of our rapid growth.</p>
            </div>

            <div className="three-canvas-container galaxy-bg">
                {/* Shifted camera closer (z: 35) and adjusted x-position for better desktop framing */}
                <Canvas
                    dpr={[1, 1.5]}
                    gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
                    camera={{ position: [isMobile ? 0 : -8, 5, isMobile ? 18 : 14], fov: 60 }}
                >
                    <React.Suspense fallback={null}>
                        <Scene milestones={milestones} onSelect={handleSelectMilestone} />
                    </React.Suspense>
                </Canvas>
            </div>

            <div className="milestone-vertical-nav-container">
                <div className="milestone-vertical-nav" ref={navRef}>
                    {milestones.map((m, i) => (
                        <NavCard
                            key={m._id || m.id}
                            milestone={m}
                            index={i}
                            isActive={i === activeIndex}
                            onClick={() => handleSelectMilestone(i)}
                        />
                    ))}
                </div>
            </div>

            <div className={`milestone-active-overlay ${isVisible && showCard ? 'is-visible' : ''}`}>
                <div className="active-card-content" key={activeIndex}>
                    <div className="active-card-close" onClick={() => setShowCard(false)}>×</div>

                    {activeMilestone && (
                        <div className="active-card-top">
                            <div className="active-card-image-slider">
                                {activeMilestone.images && activeMilestone.images.length > 0 ? (
                                    activeMilestone.images.map((img: string, idx: number) => (
                                        <NextImage
                                            key={idx}
                                            src={img}
                                            alt={activeMilestone.title}
                                            className={`active-slider-img ${idx === cardImgIndex ? 'visible' : ''}`}
                                            width={800}
                                            height={500}
                                            style={{ objectFit: 'cover' }}
                                        />
                                    ))
                                ) : (
                                    <div className="bg-gray-800 w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                                )}
                            </div>
                            <div className="active-card-info">
                                <div className="active-year">{activeMilestone.year}</div>
                                <h3 className="active-title">{stripEmojis(activeMilestone.title)}</h3>
                                <p className="active-description">{activeMilestone.description || activeMilestone.shortDescription || activeMilestone.longDescription}</p>
                                <div className="active-actions">
                                    <button className="quantum-view-more" onClick={() => window.location.href = `/milestones/${activeMilestone.id || activeMilestone._id}`}>
                                        READ FULL STORY
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Restored Scroll Navigation Slider */}
            <div className={`quantum-scroll-nav ${isVisible ? 'is-visible' : ''}`}>
                <div className="scroll-indicator">
                    <svg width="24" height="60" viewBox="0 0 24 60">
                        <line x1="12" y1="0" x2="12" y2="60" stroke="#00e5ff" strokeWidth="2" opacity="0.4" />
                        <circle cx="12" cy="30" r="6" fill="#00e5ff" className="scroll-dot" />
                    </svg>
                </div>
                <div className="scroll-hints">
                    <div className="scroll-hint scroll-up" onClick={() => {
                        const nav = navRef.current
                        if (!nav) return
                        const isHorizontal = window.innerWidth <= 768
                        if (isHorizontal) {
                            const newIndex = Math.max(0, activeIndex - 1)
                            const item = nav.children[newIndex] as HTMLElement
                            nav.scrollTo({ left: item.offsetLeft - nav.offsetWidth / 2 + item.offsetWidth / 2, behavior: 'smooth' })
                        } else {
                            nav.scrollBy({ top: -150, behavior: 'smooth' })
                        }
                    }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#00e5ff' }}>
                            <polyline points="18 15 12 9 6 15"></polyline>
                        </svg>
                    </div>
                    <div className="scroll-hint scroll-down" onClick={() => {
                        const nav = navRef.current
                        if (!nav) return
                        const isHorizontal = window.innerWidth <= 768
                        if (isHorizontal) {
                            const newIndex = Math.min(milestones.length - 1, activeIndex + 1)
                            const item = nav.children[newIndex] as HTMLElement
                            nav.scrollTo({ left: item.offsetLeft - nav.offsetWidth / 2 + item.offsetWidth / 2, behavior: 'smooth' })
                        } else {
                            nav.scrollBy({ top: 150, behavior: 'smooth' })
                        }
                    }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#00e5ff' }}>
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </div>
                </div>
            </div>
        </section >
    )
}
