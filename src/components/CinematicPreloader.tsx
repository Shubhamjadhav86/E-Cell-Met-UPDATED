'use client'

import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import RocketModel from './preloader/RocketModel'
import SmokeSystem from './preloader/SmokeSystem'
import CameraEffects from './preloader/CameraEffects'
import SoundManager from './preloader/SoundManager'
import '@/styles/cinematic-preloader.css'

// Optimized stages: 0=idle, 1=ignition, 2=launch, 3=text, 4=complete

export default function CinematicPreloader() {
    const [stage, setStage] = useState(0)
    const [rocketY, setRocketY] = useState(-1)
    const [engineIntensity, setEngineIntensity] = useState(0.3)
    const [cameraShake, setCameraShake] = useState(0)
    const [smokeActive, setSmokeActive] = useState(false)
    const [showText, setShowText] = useState(false)

    useEffect(() => {
        SoundManager.preload()
    }, [])

    const handleLaunch = () => {
        if (stage !== 0) return

        SoundManager.play('click', 0.4)
        setStage(1)
        setSmokeActive(true)

        // Faster ignition - 1.5s
        let intensity = 0.3
        const ignitionInterval = setInterval(() => {
            intensity += 0.08
            setEngineIntensity(Math.min(intensity, 1.5))
            setCameraShake(Math.min(intensity - 0.3, 0.2))
        }, 80)

        setTimeout(() => {
            clearInterval(ignitionInterval)
            setStage(2)
            setCameraShake(0.3)
            SoundManager.play('launch', 0.6)

            let currentY = -1
            let velocity = 0
            const launchInterval = setInterval(() => {
                velocity += 0.02
                currentY += velocity
                setRocketY(currentY)
                if (currentY > 12) clearInterval(launchInterval)
            }, 16)

            // Show text after 2s
            setTimeout(() => {
                setStage(3)
                setCameraShake(0)
                setSmokeActive(false)
                setShowText(true)
                SoundManager.play('wind', 0.3)

                // Complete after 2.5s
                setTimeout(() => setStage(4), 2500)
            }, 2000)
        }, 1500)
    }

    if (stage === 4) return null

    return (
        <AnimatePresence>
            <motion.div
                className="cinematic-preloader"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
            >
                {/* Optimized 3D Canvas */}
                <Canvas
                    dpr={[0.5, 1]}
                    gl={{
                        antialias: false,
                        alpha: false,
                        powerPreference: 'high-performance',
                        stencil: false
                    }}
                    performance={{ min: 0.5 }}
                >
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[5, 5, 5]} intensity={0.6} />
                    <pointLight position={[-3, 2, -3]} intensity={0.3} color="#FF0000" />

                    <CameraEffects
                        shake={cameraShake}
                        followY={stage === 2 ? rocketY : null}
                    />

                    {stage < 3 && (
                        <RocketModel
                            engineIntensity={engineIntensity}
                            position={[0, rocketY, 0]}
                            scale={0.8}
                        />
                    )}

                    {stage < 2 && (
                        <mesh position={[0, -1.2, 0]}>
                            <cylinderGeometry args={[1, 1.2, 0.1, 16]} />
                            <meshStandardMaterial color="#222222" metalness={0.6} roughness={0.5} />
                        </mesh>
                    )}

                    {smokeActive && stage < 3 && (
                        <SmokeSystem active={smokeActive} mode="launch" count={300} />
                    )}
                </Canvas>

                <div className="starfield" />

                {stage === 0 && (
                    <motion.div
                        className="launch-ui"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <motion.p className="status-text">
                            Initializing Launch Sequence…
                        </motion.p>
                        <motion.button
                            className="initiate-button"
                            onClick={handleLaunch}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            INITIATE LAUNCH
                        </motion.button>
                    </motion.div>
                )}

                {stage === 1 && (
                    <motion.p
                        className="status-text"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        Fueling Boosters…
                    </motion.p>
                )}

                {stage === 3 && showText && (
                    <motion.div
                        className="logo-text"
                        initial={{ opacity: 0, scale: 0.5, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="ecell-text">ECELL MET</h1>
                    </motion.div>
                )}
            </motion.div>
        </AnimatePresence>
    )
}
