'use client'

import React, { Suspense, useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, PerspectiveCamera, PresentationControls, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import DecorativeCube from './DecorativeCube'

interface IntroCompositionProps {
    interactionStep: number
    onInteract: () => void
}

export default function IntroComposition({ interactionStep, onInteract }: IntroCompositionProps) {
    const groupRef = useRef<THREE.Group>(null)
    const shakeIntensityRef = useRef(0)

    useEffect(() => {
        // Trigger a small shake on step change
        if (interactionStep > 0 && interactionStep < 8) {
            shakeIntensityRef.current = 1
        }
    }, [interactionStep])

    useFrame((state, delta) => {
        if (groupRef.current) {
            // 1. MOUSE INTERACTION
            const mouseX = state.mouse.x * 0.8
            const mouseY = state.mouse.y * 0.8

            if (interactionStep < 8) {
                groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX, 0.1)
                groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY, 0.1)
            }

            // 2. STEP INTERACTION (Bounce/Shake)
            if (shakeIntensityRef.current > 0) {
                shakeIntensityRef.current = Math.max(0, shakeIntensityRef.current - delta * 5)
                const shake = shakeIntensityRef.current * 0.1
                groupRef.current.position.x = (Math.random() - 0.5) * shake
                groupRef.current.position.y = (Math.random() - 0.5) * shake
            } else if (interactionStep < 8) {
                groupRef.current.position.lerp(new THREE.Vector3(0, 0, 0), 0.1)
            }

            // 3. SCALE / EXPLOSION LOGIC
            let targetScale = 0.6

            if (interactionStep === 8) {
                targetScale = 80
                groupRef.current.rotation.z += delta * 5 // Faster spin on explode
            } else {
                // Breathing/Pulsing - SMOOTH & SLOW
                const pulseSpeed = 1.0 + (interactionStep * 0.5) // Even slower breath
                const pulseAmp = 0.02 + (interactionStep * 0.01) // Gentle amplitude increase

                const pulse = Math.sin(state.clock.elapsedTime * pulseSpeed) * pulseAmp
                targetScale = 0.6 + pulse
            }

            const lerpSpeed = interactionStep === 8 ? 4 : 1.5 // Even slower, heavier feel
            groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * lerpSpeed)
        }
    })

    // Calculate EXPANSION - "Thoda Thoda" (Gradual)
    // Step 0: 0
    // Step 7: ~1.0 (Just enough to see inside)
    const expansion = interactionStep === 8 ? 8 : interactionStep * 0.12

    return (
        <group ref={groupRef} onClick={(e) => { e.stopPropagation(); onInteract() }}>
            {/* Main Central Cube - With EXPANSION */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <DecorativeCube
                    scale={1.5}
                    position={[0, 0, 0]}
                    rotation={[0.5, 0.5, 0]}
                    color="#ff0000" // Intense Red
                    expansion={expansion}
                />
            </Float>

            {/* Satellite Cubes - Dark Red Metals */}
            <Float speed={4} rotationIntensity={1} floatIntensity={1} position={[3, 2, -2]}>
                <DecorativeCube scale={0.4} position={[0, 0, 0]} rotation={[1, 1, 0]} color="#880000" />
            </Float>

            <Float speed={3} rotationIntensity={2} floatIntensity={1.5} position={[-3, -2, -1]}>
                <DecorativeCube scale={0.3} position={[0, 0, 0]} rotation={[2, 0, 1]} color="#aa0000" />
            </Float>

            <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.8} position={[-2, 3, -3]}>
                <DecorativeCube scale={0.35} position={[0, 0, 0]} rotation={[0, 2, 0]} color="#660000" />
            </Float>

            <Float speed={5} rotationIntensity={3} floatIntensity={2} position={[2, -3, 1]}>
                <DecorativeCube scale={0.25} position={[0, 0, 0]} rotation={[0, 0, 2]} color="#cc0000" />
            </Float>

            {/* Floating Dust / Red Particles */}
            <Sparkles count={60} scale={10} size={6} speed={0.8} opacity={0.8} color="#ff3333" />

            {/* LIGHT BEAMS & GLOW - INTENSE RED FLOW */}
            <group scale={0.8 + (interactionStep * 0.1)}>
                {/* 1. Internal Point Light - Blazing Red Sun */}
                <pointLight position={[0, 0, 0]} intensity={interactionStep * 20} distance={15} decay={2} color="#ff0000" />
                <pointLight position={[0, 0, 0]} intensity={interactionStep * 5} distance={8} decay={1} color="#ff5500" /> {/* Inner Orange-Red Core */}

                {/* 2. Soft Volumetric Haze - Stronger Glow */}
                <mesh>
                    <sphereGeometry args={[1.6, 32, 32]} />
                    <meshBasicMaterial
                        color="#ff0000"
                        transparent
                        opacity={interactionStep * 0.15} // Visible red fog
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </mesh>

                {/* 3. Soft "God Rays" - Stronger & Red */}
                <group rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                    {[...Array(8)].map((_, i) => (
                        <mesh key={`soft-ray-${i}`} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
                            <cylinderGeometry args={[0.05, 1.5, 8, 32, 1, true]} />
                            <meshBasicMaterial
                                color="#ff1111"
                                transparent
                                opacity={interactionStep * 0.12} // Much more visible rays
                                blending={THREE.AdditiveBlending}
                                depthWrite={false}
                                side={THREE.DoubleSide}
                            />
                        </mesh>
                    ))}
                </group>

                {/* 4. Tiny Intense Core - Brief flash source */}
                <mesh>
                    <sphereGeometry args={[0.3, 16, 16]} />
                    <meshBasicMaterial
                        color="#ffffff"
                        toneMapped={false}
                    />
                </mesh>
            </group>
        </group>
    )
}
