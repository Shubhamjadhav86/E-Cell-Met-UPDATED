'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import IntroComposition from './IntroComposition'

interface IntroCubeProps {
    onComplete: () => void
}

export default function IntroCube({ onComplete }: IntroCubeProps) {
    const [step, setStep] = useState(0)
    const [isExploding, setIsExploding] = useState(false)

    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => { 
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768)
        }
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    // Handle interactions logic - 8 steps
    const handleInteraction = () => {
        if (isExploding) return

        if (step < 7) {
            setStep(prev => prev + 1)
        } else {
            // Final step: Explode (Step 8)
            setStep(8)
            setIsExploding(true)

            // Delay for explosion animation before switching view - Faster opening
            setTimeout(() => {
                onComplete()
            }, 1000)
        }
    }

    const handleSkip = () => {
        onComplete()
    }

    return (
        <div className="fixed inset-0 z-50 bg-black overflow-hidden cursor-pointer" onClick={handleInteraction}>

            {/* Background Text / Decor - Left Side (Hidden on Mobile for cleaner look, or scaled) */}
            <div className={`absolute inset-0 z-0 flex items-center justify-start pointer-events-none select-none overflow-hidden transition-opacity duration-500 ${isMobile ? 'opacity-30' : 'opacity-100'}`}>
                <div className="pl-10 md:pl-32 flex flex-col items-start gap-0 opacity-20 transform scale-150 origin-left">
                    <h1 className="text-[12rem] md:text-[20rem] font-black tracking-tighter text-white leading-[0.8]">
                        EVENT
                    </h1>
                    <h1 className="text-[12rem] md:text-[20rem] font-black tracking-tighter text-transparent stroke-white stroke-2 leading-[0.8] ml-20">
                        ARENA
                    </h1>
                </div>
                {/* Decorative Lines */}
                <div className="absolute top-0 bottom-0 left-20 w-[1px] bg-red-500/30" />
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-red-500/10" />
            </div>

            {/* 3D Scene - Centered but visually balanced right due to text */}
            <div className="absolute inset-0 z-10">
                <Canvas camera={{ position: isMobile ? [0, 0, 14] : [-3, 2, 12], fov: 40 }}> {/* Slightly adjusted camera for composition */}
                    <color attach="background" args={['#050505']} />

                    {/* Cinematic Lighting - Matches Hero Section */}
                    <ambientLight intensity={0.2} />
                    <pointLight position={[10, 10, 10]} intensity={2} color="#ff0000" />
                    <pointLight position={[-10, -5, -5]} intensity={1} color="#330000" />
                    <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={2} color="white" />

                    <Suspense fallback={null}>
                        <IntroComposition interactionStep={step} onInteract={handleInteraction} />
                    </Suspense>

                    <Environment preset="city" />
                    {/* Simplified OrbitControls - AutoRotate handled by mouse interaction in IntroComposition mostly, but we keep some damping */}
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        enableRotate={false} // Disable OrbitControls rotation to let Mouse Interaction take over completely
                    />
                </Canvas>
            </div>

            {/* UI Overlay */}
            <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="w-full flex justify-between items-start"
                >
                    <div className="text-white/30 text-xs font-mono tracking-widest">
                        SECURE PROTOCOL // EVENT_ARENA_V1
                    </div>
                    <button
                        onClick={(e) => { e.stopPropagation(); handleSkip(); }}
                        className="pointer-events-auto px-4 py-2 bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white text-xs tracking-widest uppercase transition-all"
                    >
                        Skip Sequence
                    </button>
                </motion.div>

                {/* Interaction Hints handled inside Cube3D for 3D positioning, or here for 2D fixed */}
                <div className="text-center w-full pb-10">
                    <motion.p
                        key={step}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-white/50 font-mono text-xs tracking-[0.5em]"
                    >
                        {step === 0 && "[ CLICK TO INITIALIZE ]"}
                        {step > 0 && step < 8 && "[ .. ]"}
                    </motion.p>
                </div>
            </div>

            {/* Whiteout Transition Overlay */}
            <AnimatePresence>
                {isExploding && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeIn" }}
                        className="absolute inset-0 z-[100] bg-white pointer-events-none"
                    />
                )}
            </AnimatePresence>

        </div>
    )
}
