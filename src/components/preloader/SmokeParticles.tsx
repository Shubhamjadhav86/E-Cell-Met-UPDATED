'use client'

import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SmokeParticlesProps {
    count: number
    color: string
    opacity: number
    position: [number, number, number]
    spread: number
    velocity: [number, number, number]
}

export default function SmokeParticles({
    count,
    color,
    opacity,
    position,
    spread,
    velocity
}: SmokeParticlesProps) {
    const meshRef = useRef<THREE.InstancedMesh>(null)

    // Initialize particle data
    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            temp.push({
                position: new THREE.Vector3(
                    position[0] + (Math.random() - 0.5) * spread,
                    position[1] + (Math.random() - 0.5) * spread * 0.5,
                    position[2] + (Math.random() - 0.5) * spread
                ),
                velocity: new THREE.Vector3(
                    velocity[0] + (Math.random() - 0.5) * 0.3,
                    velocity[1] + Math.random() * 0.5,
                    velocity[2] + (Math.random() - 0.5) * 0.3
                ),
                life: Math.random(),
                size: 0.1 + Math.random() * 0.3,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02
            })
        }
        return temp
    }, [count, position, spread, velocity])

    useFrame((state, delta) => {
        if (!meshRef.current) return

        const dummy = new THREE.Object3D()

        particles.forEach((particle, i) => {
            // Update particle life
            particle.life += delta * 0.3
            if (particle.life > 1) particle.life = 0

            // Update position
            particle.position.x += particle.velocity.x * delta
            particle.position.y += particle.velocity.y * delta
            particle.position.z += particle.velocity.z * delta

            // Add turbulence
            const time = state.clock.elapsedTime
            particle.position.x += Math.sin(time + i) * 0.01
            particle.position.z += Math.cos(time + i * 0.5) * 0.01

            // Update rotation
            particle.rotation += particle.rotationSpeed

            // Reset if out of bounds
            if (particle.life > 0.95) {
                particle.position.set(
                    position[0] + (Math.random() - 0.5) * spread,
                    position[1] + (Math.random() - 0.5) * spread * 0.5,
                    position[2] + (Math.random() - 0.5) * spread
                )
            }

            // Calculate scale based on life (fade in, then expand, then fade out)
            let scale = particle.size
            if (particle.life < 0.1) {
                scale *= particle.life / 0.1
            } else if (particle.life > 0.8) {
                scale *= 1 + (particle.life - 0.8) * 2
            }

            // Apply transform
            dummy.position.copy(particle.position)
            dummy.rotation.z = particle.rotation
            dummy.scale.setScalar(scale)
            dummy.updateMatrix()

            meshRef.current!.setMatrixAt(i, dummy.matrix)
        })

        meshRef.current.instanceMatrix.needsUpdate = true
    })

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
                color={color}
                transparent
                opacity={opacity}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </instancedMesh>
    )
}
