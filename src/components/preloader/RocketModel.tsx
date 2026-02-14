'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface RocketModelProps {
    engineIntensity: number
    position: [number, number, number]
    scale?: number
}

export default function RocketModel({ engineIntensity, position, scale = 1 }: RocketModelProps) {
    const rocketRef = useRef<THREE.Group>(null)
    const engineLightRef = useRef<THREE.PointLight>(null)

    useFrame((state) => {
        // Subtle idle rotation
        if (rocketRef.current && engineIntensity < 0.5) {
            rocketRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05
        }

        // Engine light pulse
        if (engineLightRef.current) {
            engineLightRef.current.intensity = engineIntensity + Math.sin(state.clock.elapsedTime * 10) * 0.1
        }
    })

    return (
        <group ref={rocketRef} position={position} scale={scale}>
            {/* Nose Cone */}
            <mesh position={[0, 1.8, 0]} castShadow>
                <coneGeometry args={[0.3, 0.8, 16]} />
                <meshStandardMaterial
                    color="#FF0000"
                    metalness={0.9}
                    roughness={0.1}
                    emissive="#330000"
                    emissiveIntensity={0.2}
                />
            </mesh>

            {/* Main Body */}
            <mesh position={[0, 0.8, 0]} castShadow>
                <cylinderGeometry args={[0.3, 0.3, 2, 16]} />
                <meshStandardMaterial
                    color="#CC0000"
                    metalness={0.85}
                    roughness={0.2}
                />
            </mesh>

            {/* Window */}
            <mesh position={[0, 1.4, 0.31]}>
                <circleGeometry args={[0.12, 16]} />
                <meshStandardMaterial
                    color="#001133"
                    metalness={0.9}
                    roughness={0.05}
                />
            </mesh>

            {/* Fins (4x) */}
            {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
                <mesh
                    key={i}
                    position={[
                        Math.cos(angle) * 0.35,
                        -0.1,
                        Math.sin(angle) * 0.35
                    ]}
                    rotation={[0, angle, 0]}
                    castShadow
                >
                    <boxGeometry args={[0.05, 0.8, 0.4]} />
                    <meshStandardMaterial
                        color="#FFFFFF"
                        metalness={0.95}
                        roughness={0.05}
                    />
                </mesh>
            ))}

            {/* Engine Housing */}
            <mesh position={[0, -0.5, 0]} castShadow>
                <cylinderGeometry args={[0.32, 0.25, 0.4, 16]} />
                <meshStandardMaterial
                    color="#660000"
                    metalness={0.8}
                    roughness={0.3}
                    emissive="#FF6600"
                    emissiveIntensity={engineIntensity * 0.5}
                />
            </mesh>

            {/* Engine Nozzle */}
            <mesh position={[0, -0.75, 0]}>
                <cylinderGeometry args={[0.2, 0.15, 0.3, 16]} />
                <meshStandardMaterial
                    color="#222222"
                    metalness={0.95}
                    roughness={0.1}
                    emissive="#FF9900"
                    emissiveIntensity={engineIntensity}
                />
            </mesh>

            {/* Engine Light */}
            <pointLight
                ref={engineLightRef}
                position={[0, -0.9, 0]}
                color="#FF6600"
                intensity={engineIntensity * 3}
                distance={5}
            />
        </group>
    )
}
