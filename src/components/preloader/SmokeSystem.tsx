'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SmokeSystemProps {
    active: boolean
    mode: 'launch' | 'swirl'
    count?: number
}

export default function SmokeSystem({ active, mode, count = 800 }: SmokeSystemProps) {
    const pointsRef = useRef<THREE.Points>(null)

    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const velocities = new Float32Array(count * 3)
        const opacities = new Float32Array(count)
        const sizes = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            const i3 = i * 3

            // Start near launch pad
            positions[i3] = (Math.random() - 0.5) * 0.5
            positions[i3 + 1] = -1 + Math.random() * 0.3
            positions[i3 + 2] = (Math.random() - 0.5) * 0.5

            // Slow upward drift
            velocities[i3] = (Math.random() - 0.5) * 0.01
            velocities[i3 + 1] = Math.random() * 0.02 + 0.01
            velocities[i3 + 2] = (Math.random() - 0.5) * 0.01

            opacities[i] = Math.random() * 0.5
            sizes[i] = Math.random() * 0.4 + 0.2
        }

        return { positions, velocities, opacities, sizes }
    }, [count])

    useFrame(() => {
        if (!pointsRef.current || !active) return

        const positions = pointsRef.current.geometry.attributes.position.array as Float32Array
        const opacities = pointsRef.current.geometry.attributes.opacity.array as Float32Array

        // Use a simple loop with direct array access to avoid overhead
        for (let i = 0; i < count; i++) {
            const i3 = i * 3

            if (mode === 'launch') {
                // Billowing smoke
                positions[i3] += particles.velocities[i3]
                positions[i3 + 1] += particles.velocities[i3 + 1]
                positions[i3 + 2] += particles.velocities[i3 + 2]

                // Fade out as they rise
                opacities[i] *= 0.99

                // Reset if too high or faded
                if (positions[i3 + 1] > 3 || opacities[i] < 0.01) {
                    positions[i3] = (Math.random() - 0.5) * 0.5
                    positions[i3 + 1] = -1
                    positions[i3 + 2] = (Math.random() - 0.5) * 0.5
                    opacities[i] = Math.random() * 0.5
                }
            } else if (mode === 'swirl') {
                // Swirling motion for text formation
                // Optimize math operations
                const x = positions[i3]
                const z = positions[i3 + 2]

                // Using approximation for atan2 if needed, but standard is fine here if allocations are low.
                // The main issue might be just the number of particles.
                const angle = Math.atan2(z, x)
                const radius = Math.sqrt(x * x + z * z)

                // Precompute sin/cos
                const newAngle = angle + 0.02
                const cosA = Math.cos(newAngle)
                const sinA = Math.sin(newAngle)

                positions[i3] = cosA * radius
                positions[i3 + 2] = sinA * radius
                positions[i3 + 1] += (0 - positions[i3 + 1]) * 0.05

                opacities[i] *= 0.98
            }
        }

        pointsRef.current.geometry.attributes.position.needsUpdate = true
        pointsRef.current.geometry.attributes.opacity.needsUpdate = true
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={particles.positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-opacity"
                    count={count}
                    array={particles.opacities}
                    itemSize={1}
                />
                <bufferAttribute
                    attach="attributes-size"
                    count={count}
                    array={particles.sizes}
                    itemSize={1}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.3}
                color="#AAAAAA"
                transparent
                opacity={0.6}
                sizeAttenuation
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}
