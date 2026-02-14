'use client'

import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function TechSphere() {
    const meshRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3
        }
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere args={[2.4, 64, 64]} ref={meshRef}>
                <MeshDistortMaterial
                    color="#FF1744"
                    attach="material"
                    distort={0.4}
                    speed={1.5}
                    roughness={0.2}
                    metalness={0.8}
                    wireframe
                    emissive="#770000"
                    emissiveIntensity={0.2}
                />
            </Sphere>
            {/* Inner Glow Sphere */}
            <Sphere args={[2.0, 32, 32]}>
                <meshBasicMaterial color="#FF1744" transparent opacity={0.05} />
            </Sphere>
        </Float>
    )
}

function ParticleField() {
    const pointsRef = useRef<THREE.Points>(null)

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05
        }
    })

    return (
        <points ref={pointsRef}>
            <sphereGeometry args={[8, 64, 64]} />
            <pointsMaterial
                size={0.02}
                color="#ffffff"
                transparent
                opacity={0.4}
                sizeAttenuation={true}
            />
        </points>
    )
}

export default function Hero3D() {
    return (
        <div className="absolute inset-0 w-full h-full z-0 opacity-60">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#FF5555" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0000FF" />

                <TechSphere />
                <ParticleField />

                {/* Background Stars for depth */}
                <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
            </Canvas>
        </div>
    )
}
