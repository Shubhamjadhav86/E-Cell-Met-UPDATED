'use client'

import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface RocketPartProps {
    position: THREE.Vector3
    targetPosition: THREE.Vector3
    rotation: THREE.Euler
    targetRotation: THREE.Euler
    progress: number
    children: React.ReactNode
}

function RocketPart({ position, targetPosition, rotation, targetRotation, progress, children }: RocketPartProps) {
    const meshRef = useRef<THREE.Group>(null)

    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.position.lerp(targetPosition, progress)
            meshRef.current.rotation.x = THREE.MathUtils.lerp(rotation.x, targetRotation.x, progress)
            meshRef.current.rotation.y = THREE.MathUtils.lerp(rotation.y, targetRotation.y, progress)
            meshRef.current.rotation.z = THREE.MathUtils.lerp(rotation.z, targetRotation.z, progress)
        }
    })

    return <group ref={meshRef} position={position} rotation={rotation}>{children}</group>
}

interface Rocket3DProps {
    assemblyProgress: number
    launchProgress: number
}

export default function Rocket3D({ assemblyProgress, launchProgress }: Rocket3DProps) {
    const rocketGroupRef = useRef<THREE.Group>(null)

    useFrame(() => {
        if (rocketGroupRef.current && launchProgress > 0) {
            // Launch animation - slower upward movement
            rocketGroupRef.current.position.y = THREE.MathUtils.lerp(0, 10, launchProgress)

            // Add slight rotation during launch for realism
            rocketGroupRef.current.rotation.z = Math.sin(launchProgress * Math.PI) * 0.05
        }
    })

    // Part positions
    const noseConeStart = new THREE.Vector3(-5, 8, 0)
    const noseConeTarget = new THREE.Vector3(0, 2.5, 0)
    const noseConeRotStart = new THREE.Euler(0, 0, Math.PI * 2)
    const noseConeRotTarget = new THREE.Euler(0, 0, 0)

    const upperBodyStart = new THREE.Vector3(6, -4, 3)
    const upperBodyTarget = new THREE.Vector3(0, 0.8, 0)
    const upperBodyRotStart = new THREE.Euler(Math.PI, 0, Math.PI / 2)
    const upperBodyRotTarget = new THREE.Euler(0, 0, 0)

    const midBodyStart = new THREE.Vector3(-4, 5, -4)
    const midBodyTarget = new THREE.Vector3(0, -0.3, 0)
    const midBodyRotStart = new THREE.Euler(0, Math.PI, -Math.PI / 3)
    const midBodyRotTarget = new THREE.Euler(0, 0, 0)

    const lowerBodyStart = new THREE.Vector3(5, -6, -2)
    const lowerBodyTarget = new THREE.Vector3(0, -1.4, 0)
    const lowerBodyRotStart = new THREE.Euler(-Math.PI / 2, 0, Math.PI)
    const lowerBodyRotTarget = new THREE.Euler(0, 0, 0)

    const engineStart = new THREE.Vector3(0, -8, 5)
    const engineTarget = new THREE.Vector3(0, -2.5, 0)
    const engineRotStart = new THREE.Euler(Math.PI / 4, Math.PI / 4, 0)
    const engineRotTarget = new THREE.Euler(0, 0, 0)

    return (
        <group ref={rocketGroupRef} scale={1.5}>
            {/* Nose Cone */}
            <RocketPart
                position={noseConeStart}
                targetPosition={noseConeTarget}
                rotation={noseConeRotStart}
                targetRotation={noseConeRotTarget}
                progress={assemblyProgress}
            >
                <mesh castShadow>
                    <coneGeometry args={[0.5, 1.5, 32]} />
                    <meshStandardMaterial
                        color="#ff3333"
                        metalness={0.95}
                        roughness={0.1}
                        emissive="#ff0000"
                        emissiveIntensity={0.3}
                    />
                </mesh>
                {/* Window detail */}
                <mesh position={[0, -0.3, 0.45]} rotation={[0, 0, 0]}>
                    <circleGeometry args={[0.15, 16]} />
                    <meshStandardMaterial color="#001133" metalness={0.9} roughness={0.1} />
                </mesh>
            </RocketPart>

            {/* Upper Body Section */}
            <RocketPart
                position={upperBodyStart}
                targetPosition={upperBodyTarget}
                rotation={upperBodyRotStart}
                targetRotation={upperBodyRotTarget}
                progress={assemblyProgress}
            >
                <mesh castShadow>
                    <cylinderGeometry args={[0.5, 0.5, 1.2, 32]} />
                    <meshStandardMaterial
                        color="#cc0000"
                        metalness={0.9}
                        roughness={0.2}
                        emissive="#330000"
                        emissiveIntensity={0.2}
                    />
                </mesh>
                {/* Panel lines */}
                {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
                    <mesh key={i} position={[Math.cos(angle) * 0.51, 0, Math.sin(angle) * 0.51]} rotation={[0, angle, 0]}>
                        <boxGeometry args={[0.02, 1.2, 0.05]} />
                        <meshStandardMaterial color="#880000" metalness={0.95} />
                    </mesh>
                ))}
            </RocketPart>

            {/* Mid Body Section */}
            <RocketPart
                position={midBodyStart}
                targetPosition={midBodyTarget}
                rotation={midBodyRotStart}
                targetRotation={midBodyRotTarget}
                progress={assemblyProgress}
            >
                <mesh castShadow>
                    <cylinderGeometry args={[0.5, 0.52, 1.0, 32]} />
                    <meshStandardMaterial
                        color="#cc0000"
                        metalness={0.9}
                        roughness={0.2}
                        emissive="#330000"
                        emissiveIntensity={0.2}
                    />
                </mesh>
                {/* Rivets */}
                {[...Array(8)].map((_, i) => {
                    const angle = (i / 8) * Math.PI * 2
                    return (
                        <mesh key={i} position={[Math.cos(angle) * 0.52, 0.4, Math.sin(angle) * 0.52]}>
                            <sphereGeometry args={[0.02, 8, 8]} />
                            <meshStandardMaterial color="#444444" metalness={1} />
                        </mesh>
                    )
                })}
            </RocketPart>

            {/* Lower Body Section */}
            <RocketPart
                position={lowerBodyStart}
                targetPosition={lowerBodyTarget}
                rotation={lowerBodyRotStart}
                targetRotation={lowerBodyRotTarget}
                progress={assemblyProgress}
            >
                <mesh castShadow>
                    <cylinderGeometry args={[0.52, 0.55, 0.8, 32]} />
                    <meshStandardMaterial
                        color="#cc0000"
                        metalness={0.9}
                        roughness={0.2}
                        emissive="#330000"
                        emissiveIntensity={0.2}
                    />
                </mesh>
            </RocketPart>

            {/* Fins (4x) */}
            {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => {
                const finStart = new THREE.Vector3(
                    Math.cos(angle + Math.PI / 4) * 8,
                    -3 + i * 0.5,
                    Math.sin(angle + Math.PI / 4) * 8
                )
                const finTarget = new THREE.Vector3(
                    Math.cos(angle) * 0.85,
                    -1.8,
                    Math.sin(angle) * 0.85
                )
                const finRotStart = new THREE.Euler(0, angle + Math.PI * 2, Math.PI / 3)
                const finRotTarget = new THREE.Euler(0, angle, 0)

                return (
                    <RocketPart
                        key={`fin-${i}`}
                        position={finStart}
                        targetPosition={finTarget}
                        rotation={finRotStart}
                        targetRotation={finRotTarget}
                        progress={assemblyProgress}
                    >
                        <mesh castShadow>
                            <boxGeometry args={[0.05, 0.8, 0.5]} />
                            <meshStandardMaterial
                                color="#ffffff"
                                metalness={0.98}
                                roughness={0.05}
                                emissive="#444444"
                                emissiveIntensity={0.1}
                            />
                        </mesh>
                        {/* Chrome edge */}
                        <mesh position={[0, 0, 0.26]}>
                            <boxGeometry args={[0.06, 0.8, 0.02]} />
                            <meshStandardMaterial color="#ffffff" metalness={1} roughness={0} emissive="#aaaaaa" emissiveIntensity={0.5} />
                        </mesh>
                    </RocketPart>
                )
            })}

            {/* Main Engine */}
            <RocketPart
                position={engineStart}
                targetPosition={engineTarget}
                rotation={engineRotStart}
                targetRotation={engineRotTarget}
                progress={assemblyProgress}
            >
                <group>
                    {/* Engine housing */}
                    <mesh castShadow position={[0, 0.1, 0]}>
                        <cylinderGeometry args={[0.55, 0.45, 0.5, 32]} />
                        <meshStandardMaterial
                            color="#660000"
                            metalness={0.85}
                            roughness={0.3}
                            emissive={launchProgress > 0 ? "#ff6600" : "#330000"}
                            emissiveIntensity={launchProgress > 0 ? 1.5 : 0.2}
                        />
                    </mesh>
                    {/* Inner nozzle */}
                    <mesh position={[0, -0.15, 0]}>
                        <cylinderGeometry args={[0.4, 0.3, 0.3, 32]} />
                        <meshStandardMaterial
                            color="#222222"
                            metalness={0.95}
                            roughness={0.1}
                            emissive={launchProgress > 0 ? '#ff9900' : '#000000'}
                            emissiveIntensity={launchProgress > 0 ? 2 : 0}
                        />
                    </mesh>
                    {/* Engine glow during launch */}
                    {launchProgress > 0 && (
                        <pointLight position={[0, -0.5, 0]} intensity={3} distance={5} color="#ff6600" />
                    )}
                </group>
            </RocketPart>

            {/* Side Thrusters (4x) */}
            {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
                <group key={`thruster-${i}`} position={[Math.cos(angle) * 0.4, -1.8, Math.sin(angle) * 0.4]}>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry args={[0.08, 0.06, 0.2, 16]} />
                        <meshStandardMaterial
                            color="#660000"
                            metalness={0.85}
                            roughness={0.3}
                            emissive={launchProgress > 0 ? "#ff6600" : "#330000"}
                            emissiveIntensity={launchProgress > 0 ? 1.5 : 0.2}
                        />
                    </mesh>
                    {launchProgress > 0 && (
                        <pointLight position={[0, -0.3, 0]} intensity={0.5} distance={2} color="#ff6600" />
                    )}
                </group>
            ))}

            {/* ECELL Branding Decal */}
            {assemblyProgress > 0.8 && (
                <mesh position={[0, 0.5, 0.51]} rotation={[0, 0, 0]}>
                    <planeGeometry args={[0.8, 0.2]} />
                    <meshStandardMaterial
                        color="#ffffff"
                        emissive="#ffffff"
                        emissiveIntensity={0.5}
                        transparent
                        opacity={assemblyProgress}
                    />
                </mesh>
            )}
        </group>
    )
}
