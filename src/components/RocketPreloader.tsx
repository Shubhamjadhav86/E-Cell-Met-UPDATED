'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '@/styles/preloader.css'

export default function RocketPreloader() {
    const [showButton, setShowButton] = useState(true)
    const [started, setStarted] = useState(false)
    const [rocketPhase, setRocketPhase] = useState<'waiting' | 'approaching' | 'flyingUp' | 'complete'>('waiting')
    const audioRef = useRef<HTMLAudioElement | null>(null)

    const handleLaunch = () => {
        setShowButton(false)
        setStarted(true)
        setRocketPhase('approaching')

        // Play rocket sound
        if (typeof window !== 'undefined') {
            audioRef.current = new Audio('/sounds/rocket-approach.mp3')
            audioRef.current.volume = 0.5
            audioRef.current.play().catch(() => {
                console.log('Audio autoplay prevented')
            })
        }

        // Rocket approaches for 2.5 seconds
        setTimeout(() => {
            setRocketPhase('flyingUp')
        }, 2500)

        // Rocket flies up for 1.5 seconds, then complete
        setTimeout(() => {
            setRocketPhase('complete')
            if (audioRef.current) {
                audioRef.current.pause()
            }
        }, 4000)
    }

    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause()
            }
        }
    }, [])

    if (rocketPhase === 'complete') return null

    return (
        <AnimatePresence>
            <motion.div
                className="preloader-container"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Launch Button */}
                {showButton && (
                    <motion.button
                        className="launch-button"
                        onClick={handleLaunch}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="launch-icon">🚀</span>
                        <span className="launch-text">Launch Website</span>
                    </motion.button>
                )}

                {/* Rocket SVG */}
                {started && (
                    <motion.div
                        className="rocket-preloader"
                        initial={{
                            y: '150vh',
                            scale: 0.3,
                            rotate: 0
                        }}
                        animate={
                            rocketPhase === 'approaching'
                                ? {
                                    y: '30vh',
                                    scale: 1.2,
                                    rotate: 0,
                                    transition: {
                                        duration: 2.5,
                                        ease: [0.34, 1.56, 0.64, 1]
                                    }
                                }
                                : rocketPhase === 'flyingUp'
                                    ? {
                                        y: '-150vh',
                                        scale: 1.5,
                                        rotate: 0,
                                        transition: {
                                            duration: 1.5,
                                            ease: [0.6, 0, 0.4, 1]
                                        }
                                    }
                                    : {}
                        }
                    >
                        <svg
                            width="180"
                            height="180"
                            viewBox="0 0 200 200"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {/* Rocket Body */}
                            <g filter="url(#glow)">
                                {/* Main Body - RED */}
                                <rect x="80" y="55" width="40" height="90" fill="#CC0000" />
                                <rect x="80" y="55" width="40" height="90" fill="url(#bodyGradient)" />

                                {/* Nose Cone - Bright RED */}
                                <path d="M 100 15 L 80 55 L 120 55 Z" fill="#FF1111" />
                                <path d="M 100 15 L 80 55 L 120 55 Z" fill="url(#noseGradient)" />

                                {/* Nose tip detail */}
                                <circle cx="100" cy="20" r="3" fill="#FF4444" opacity="0.8" />

                                {/* Window */}
                                <circle cx="100" cy="75" r="10" fill="#0a0a0a" opacity="0.9" />
                                <circle cx="100" cy="75" r="8" fill="#1a1a2e" opacity="0.7" />
                                <circle cx="100" cy="75" r="6" fill="#16213e" opacity="0.5" />

                                {/* USA Flag decal area */}
                                <rect x="105" y="95" width="12" height="8" fill="#FFFFFF" opacity="0.6" rx="1" />
                                <rect x="105" y="95" width="5" height="8" fill="#0055AA" opacity="0.6" rx="1" />

                                {/* Fins - Larger and more detailed */}
                                <path d="M 80 115 L 55 165 L 80 145 Z" fill="#EEEEEE" opacity="0.95" />
                                <path d="M 120 115 L 145 165 L 120 145 Z" fill="#EEEEEE" opacity="0.95" />

                                {/* Fin details */}
                                <path d="M 80 115 L 60 155 L 80 140 Z" fill="#DDDDDD" opacity="0.5" />
                                <path d="M 120 115 L 140 155 L 120 140 Z" fill="#DDDDDD" opacity="0.5" />

                                {/* Side Fins */}
                                <path d="M 75 120 L 70 135 L 80 130 Z" fill="#CCCCCC" opacity="0.8" />
                                <path d="M 125 120 L 130 135 L 120 130 Z" fill="#CCCCCC" opacity="0.8" />

                                {/* Engine Housing - Dark RED */}
                                <rect x="83" y="145" width="34" height="18" fill="#880000" rx="2" />
                                <rect x="86" y="163" width="28" height="10" fill="#550000" rx="1" />

                                {/* Engine Nozzles */}
                                <circle cx="93" cy="168" r="4" fill="#330000" />
                                <circle cx="107" cy="168" r="4" fill="#330000" />

                                {/* Fire/Exhaust - Enhanced */}
                                <motion.g
                                    animate={{
                                        opacity: [0.8, 1, 0.8],
                                        scaleY: [1, 1.4, 1],
                                    }}
                                    transition={{
                                        duration: 0.25,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    {/* Main flame */}
                                    <path d="M 90 173 L 85 200 L 100 188 L 115 200 L 110 173 Z" fill="#FF4400" opacity="0.95" />
                                    <path d="M 93 173 L 90 195 L 100 185 L 110 195 L 107 173 Z" fill="#FF8800" opacity="0.9" />
                                    <path d="M 96 173 L 94 190 L 100 182 L 106 190 L 104 173 Z" fill="#FFBB00" opacity="0.85" />
                                    <path d="M 98 173 L 97 185 L 100 178 L 103 185 L 102 173 Z" fill="#FFEE44" />

                                    {/* Side flames */}
                                    <ellipse cx="88" cy="180" rx="8" ry="15" fill="#FF6600" opacity="0.6" />
                                    <ellipse cx="112" cy="180" rx="8" ry="15" fill="#FF6600" opacity="0.6" />
                                </motion.g>

                                {/* Panel Details - More lines */}
                                <line x1="100" y1="60" x2="100" y2="140" stroke="#660000" strokeWidth="2" opacity="0.7" />
                                <line x1="80" y1="85" x2="120" y2="85" stroke="#770000" strokeWidth="1.5" opacity="0.5" />
                                <line x1="80" y1="105" x2="120" y2="105" stroke="#770000" strokeWidth="1.5" opacity="0.5" />
                                <line x1="80" y1="125" x2="120" y2="125" stroke="#770000" strokeWidth="1.5" opacity="0.5" />

                                {/* Vertical panel lines */}
                                <line x1="90" y1="60" x2="90" y2="140" stroke="#880000" strokeWidth="1" opacity="0.4" />
                                <line x1="110" y1="60" x2="110" y2="140" stroke="#880000" strokeWidth="1" opacity="0.4" />

                                {/* Rivets - More detailed */}
                                {[65, 85, 105, 125, 140].map((y) => (
                                    <g key={y}>
                                        <circle cx="83" cy={y} r="2" fill="#333333" />
                                        <circle cx="83" cy={y} r="1.2" fill="#555555" />
                                        <circle cx="117" cy={y} r="2" fill="#333333" />
                                        <circle cx="117" cy={y} r="1.2" fill="#555555" />
                                    </g>
                                ))}

                                {/* Side rivets */}
                                {[70, 95, 115, 135].map((y) => (
                                    <g key={`side-${y}`}>
                                        <circle cx="90" cy={y} r="1.5" fill="#444444" />
                                        <circle cx="110" cy={y} r="1.5" fill="#444444" />
                                    </g>
                                ))}

                                {/* Antenna on top */}
                                <line x1="100" y1="15" x2="100" y2="8" stroke="#AAAAAA" strokeWidth="1.5" />
                                <circle cx="100" cy="6" r="2" fill="#FF0000" />
                            </g>

                            {/* Glow Effect */}
                            <defs>
                                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>

                                <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#AA0000" stopOpacity="0.6" />
                                    <stop offset="50%" stopColor="#FF0000" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="#AA0000" stopOpacity="0.6" />
                                </linearGradient>

                                <linearGradient id="noseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#DD0000" stopOpacity="0.7" />
                                    <stop offset="50%" stopColor="#FF4444" stopOpacity="0.4" />
                                    <stop offset="100%" stopColor="#DD0000" stopOpacity="0.7" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </motion.div>
                )}

                {/* Loading Text */}
                {started && rocketPhase === 'approaching' && (
                    <motion.div
                        className="preloader-text"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        Launching...
                    </motion.div>
                )}
            </motion.div>
        </AnimatePresence>
    )
}
