'use client'

import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, PerspectiveCamera, PresentationControls, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import DecorativeCube from './DecorativeCube'

function Composition({ reassemble }: { reassemble: boolean }) {
    const groupRef = useRef<THREE.Group>(null)
    const sparklesGroupRef = useRef<THREE.Group>(null)

    // Animation state via Refs (No Re-renders)
    const expansionRef = useRef(10) // Start exploded
    const satelliteExpansionRef = useRef(5) // Half of expansion
    const sparkleScaleRef = useRef(15)

    useFrame((state, delta) => {
        if (groupRef.current) {
            // Rotate group based on mouse position
            const x = state.mouse.x * 0.5
            const y = state.mouse.y * 0.5

            // Lerp rotation
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x, 0.1)
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y, 0.1)
        }

        // REASSEMBLY ANIMATION
        // Target expansion: 0 if reassembling, 10 if not (exploded)
        let targetExpansion = reassemble ? 0 : 10
        const targetSparkle = reassemble ? 6 : 15

        // Breathing/Looping Animation (Heartbeat) - Active when reassembled
        if (reassemble) {
            const time = state.clock.elapsedTime
            // Smooth sine wave: 0 -> 0.15 -> 0
            const breath = (Math.sin(time * 2.5) * 0.5 + 0.5) * 0.15
            targetExpansion += breath
        }

        const currentExpansion = expansionRef.current
        const currentSparkle = sparkleScaleRef.current

        // Adjust lerp speed: Slow for cinematic assembly, Fast for breathing response
        const isClose = currentExpansion < 1.0
        const lerpSpeed = isClose ? 2.5 : 0.4

        const newExpansion = THREE.MathUtils.lerp(currentExpansion, targetExpansion, delta * lerpSpeed)
        const newSparkle = THREE.MathUtils.lerp(currentSparkle, targetSparkle, delta * 0.4)

        // Update Refs
        expansionRef.current = newExpansion
        satelliteExpansionRef.current = newExpansion * 0.5
        sparkleScaleRef.current = newSparkle

        // Apply Sparkle Scale imperatively
        if (sparklesGroupRef.current) {
            sparklesGroupRef.current.scale.setScalar(newSparkle)
        }
    })

    return (
        <group ref={groupRef} scale={0.6}>
            {/* Main Central Cube - Reassembling */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <DecorativeCube
                    scale={1.5}
                    position={[0, 0, 0]}
                    rotation={[0.5, 0.5, 0]}
                    color="#ff0000"
                    expansionRef={expansionRef} // Pass Ref
                />
            </Float>

            {/* Satellite Cubes - "Chote Chote" */}
            <Float speed={4} rotationIntensity={1} floatIntensity={1} position={[3, 2, -2]}>
                <DecorativeCube scale={0.4} position={[0, 0, 0]} rotation={[1, 1, 0]} color="#880000" expansionRef={satelliteExpansionRef} />
            </Float>

            <Float speed={3} rotationIntensity={2} floatIntensity={1.5} position={[-3, -2, -1]}>
                <DecorativeCube scale={0.3} position={[0, 0, 0]} rotation={[2, 0, 1]} color="#ff2222" expansionRef={satelliteExpansionRef} />
            </Float>

            <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.8} position={[-2, 3, -3]}>
                <DecorativeCube scale={0.35} position={[0, 0, 0]} rotation={[0, 2, 0]} color="#aa0000" expansionRef={satelliteExpansionRef} />
            </Float>

            <Float speed={5} rotationIntensity={3} floatIntensity={2} position={[2, -3, 1]}>
                <DecorativeCube scale={0.25} position={[0, 0, 0]} rotation={[0, 0, 2]} color="#ff4444" expansionRef={satelliteExpansionRef} />
            </Float>

            {/* Ambient Particles - Condensing */}
            {/* Wrapped in Scaled Group for performance */}
            <group ref={sparklesGroupRef}>
                <Sparkles
                    count={80}
                    scale={1} // Base scale 1, controlled by parent group
                    size={0.5} // Base size 0.5, controlled by parent group
                    speed={0.4}
                    opacity={reassemble ? 0.4 : 0} // Fade in when reassembling/present
                    color="#ff0000"
                />
            </group>

            {/* Tiny Debris - Keeping existing ones but making them react slightly? */}
            {[...Array(10)].map((_, i) => (
                <Float key={i} speed={2 + Math.random()} rotationIntensity={2} floatIntensity={2} position={[
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 5 - 2
                ]}>
                    <mesh
                        rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
                        scale={reassemble ? 1 : 0}
                    >
                        <boxGeometry args={[0.1, 0.1, 0.1]} />
                        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} />
                    </mesh>
                </Float>
            ))}
        </group>
    )
}

interface Hero3DCompositionProps {
    reassemble?: boolean
}

export default function Hero3DComposition({ reassemble = false }: Hero3DCompositionProps) {
    return (
        <div className="w-full h-[50vh] md:h-full min-h-[400px]">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={40} />

                {/* Cinematic Lighting */}
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#ff0000" />
                <pointLight position={[-10, -5, -5]} intensity={1} color="#330000" />
                <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={2} color="white" />

                <Suspense fallback={null}>
                    <PresentationControls
                        global
                        config={{ mass: 2, tension: 500 }}
                        snap={{ mass: 4, tension: 1500 }}
                        rotation={[0, 0.3, 0]}
                        polar={[-Math.PI / 3, Math.PI / 3]}
                        azimuth={[-Math.PI / 1.4, Math.PI / 2]}
                    >
                        <Composition reassemble={reassemble} />
                    </PresentationControls>
                </Suspense>

                <Environment preset="city" />
            </Canvas>
        </div>
    )
}
