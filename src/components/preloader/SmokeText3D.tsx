'use client'

import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text3D } from '@react-three/drei'
import * as THREE from 'three'

interface SmokeText3DProps {
    text: string
    color: string
    targetOpacity: number
    position: [number, number, number]
}

export default function SmokeText3D({ text, color, targetOpacity, position }: SmokeText3DProps) {
    const particlesRef = useRef<THREE.InstancedMesh>(null)
    const groupRef = useRef<THREE.Group>(null)

    // Reuse objects to avoid garbage collection
    const dummy = useMemo(() => new THREE.Object3D(), [])
    const sphereGeo = useMemo(() => new THREE.SphereGeometry(0.5, 8, 8), [])

    // Generate particle positions that form the text shape
    const particles = useMemo(() => {
        const temp = []
        const charWidth = 1.2
        const startX = -(text.length * charWidth) / 2

        for (let charIndex = 0; charIndex < text.length; charIndex++) {
            const char = text[charIndex]
            if (char === ' ') continue

            const charX = startX + charIndex * charWidth

            // Create particles in a volumetric shape for each character
            for (let i = 0; i < 100; i++) {
                temp.push({
                    targetPosition: new THREE.Vector3(
                        charX + (Math.random() - 0.5) * 0.8,
                        (Math.random() - 0.5) * 1.2,
                        (Math.random() - 0.5) * 0.3
                    ),
                    position: new THREE.Vector3(
                        charX + (Math.random() - 0.5) * 4,
                        (Math.random() - 0.5) * 4,
                        (Math.random() - 0.5) * 4
                    ),
                    size: 0.05 + Math.random() * 0.1,
                    speed: 0.5 + Math.random() * 0.5
                })
            }
        }
        return temp
    }, [text])

    useFrame((state, delta) => {
        if (!particlesRef.current) return

        const time = state.clock.elapsedTime

        particles.forEach((particle, i) => {
            // Lerp to target position (forming text)
            particle.position.lerp(particle.targetPosition, delta * particle.speed)

            // Add wave motion
            const wave = Math.sin(time * 2 + i * 0.1) * 0.05
            const finalY = particle.position.y + wave

            dummy.position.set(particle.position.x, finalY, particle.position.z)
            dummy.scale.setScalar(particle.size)
            dummy.updateMatrix()

            particlesRef.current!.setMatrixAt(i, dummy.matrix)
        })

        particlesRef.current.instanceMatrix.needsUpdate = true

        // Rotate entire group slightly
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.1
        }
    })

    return (
        <group ref={groupRef} position={position}>
            <instancedMesh ref={particlesRef} args={[undefined, undefined, particles.length]} geometry={sphereGeo}>
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={targetOpacity}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </instancedMesh>

            {/* Glow effect */}
            <pointLight position={[0, 0, 0]} intensity={targetOpacity * 2} distance={10} color={color} />
        </group>
    )
}
