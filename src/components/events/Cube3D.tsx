'use client'

import React, { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, RoundedBox, Float } from '@react-three/drei'
import * as THREE from 'three'

interface Cube3DProps {
    interactionStep: number
    onInteract: () => void
}

export default function Cube3D({ interactionStep, onInteract }: Cube3DProps) {
    const groupRef = useRef<THREE.Group>(null)
    const coreRef = useRef<THREE.Mesh>(null)

    // Refs for animation parts
    const lidRef = useRef<THREE.Group>(null) // NEW: Lid Group
    const bottomPanelRef = useRef<THREE.Mesh>(null)
    const frontPanelRef = useRef<THREE.Mesh>(null)
    const backPanelRef = useRef<THREE.Mesh>(null)
    const leftPanelRef = useRef<THREE.Mesh>(null)
    const rightPanelRef = useRef<THREE.Mesh>(null)

    // Track previous step to trigger bounce
    const prevStepRef = useRef(0)
    const [bounce, setBounce] = useState(0)

    // Floating debris
    const debrisRef = useRef<THREE.Group>(null)

    // Black + Red Neon Theme
    const baseMaterial = new THREE.MeshStandardMaterial({
        color: '#080808', // Deep Black
        metalness: 0.8,
        roughness: 0.2, // Shiny
        envMapIntensity: 1.5,
    })

    // Detail/Vent Material -> Matte Black
    const detailMaterial = new THREE.MeshStandardMaterial({
        color: '#111111',
        metalness: 0.4,
        roughness: 0.6,
    })

    // Trigger bounce on step change
    useEffect(() => {
        if (interactionStep > prevStepRef.current && interactionStep < 8) {
            setBounce(1) // Trigger bounce
        }
        prevStepRef.current = interactionStep
    }, [interactionStep])

    // Dynamic emissive intensity - Brighter Glow
    const getEmissiveIntensity = (step: number) => {
        return 2 + (step * 2) // Stronger ramp up
    }

    // Dynamic Color Shift: Dark Red -> Bright Neon Red -> White
    const getCoreColor = (step: number) => {
        if (step >= 7) return '#ffffff' // Explosion white
        if (step >= 5) return '#ff0000' // Neon Red
        return '#880000' // Dark Red
    }

    useFrame((state, delta) => {
        if (!groupRef.current) return

        // BOUNCE ANIMATION LOGIC
        if (bounce > 0) {
            setBounce(prev => Math.max(0, prev - delta * 5))
        }

        let scaleMod = 1
        if (bounce > 0.5) {
            scaleMod = 1 - (bounce - 0.5) * 0.2
        } else if (bounce > 0) {
            scaleMod = 0.98 + (0.5 - bounce) * 0.2
        }

        // Smooth return to 1
        const targetScale = interactionStep === 8 ? 100 : 1 // Explosive expansion

        // HEARTBEAT / BREATHING EFFECT
        // "Chhota Bada" - Pulse to indicate interactability
        // Beat faster as steps progress
        const breathSpeed = 2 + (interactionStep * 0.5)
        const breathIntensity = 0.05 + (interactionStep * 0.02)
        const breathing = 1 + Math.sin(state.clock.elapsedTime * breathSpeed) * breathIntensity

        const currentScale = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale * breathing * (bounce > 0 ? scaleMod : 1), delta * (interactionStep === 8 ? 4 : 15))

        if (interactionStep < 8) {
            groupRef.current.scale.setScalar(currentScale)
        } else {
            groupRef.current.scale.lerp(new THREE.Vector3(120, 120, 120), delta * 5) // "Fast open"
        }


        // ROTATION LOGIC
        const rotSpeed = 0.3 + (interactionStep * 0.2)

        if (interactionStep < 7) {
            groupRef.current.rotation.y += delta * rotSpeed
            groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * (1 + interactionStep * 0.5)) * 0.1
            groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.8) * 0.1
        } else if (interactionStep === 7) {
            // Pre-explosion violent shake
            groupRef.current.rotation.y += delta * 25
            const shake = 0.4
            groupRef.current.position.x = (Math.random() - 0.5) * shake
            groupRef.current.position.y = (Math.random() - 0.5) * shake
            groupRef.current.position.z = (Math.random() - 0.5) * shake
        }

        // OPENING ANIMATION (Steps 4-8) - LID OPENING
        if (interactionStep >= 1) {

            let lidAngle = 0
            let sideExp = 0

            // Step 1-3: Rumble/Shift
            if (interactionStep >= 1) sideExp = 0.02
            if (interactionStep >= 3) sideExp = 0.05

            // Step 4-6: Unlatching
            if (interactionStep >= 5) {
                sideExp = 0.15
                lidAngle = -0.2 // Slight lift
            }

            // Step 7: POP OPEN (Lid rotates back)
            if (interactionStep >= 7) {
                lidAngle = -2.5 // Fully open back
                sideExp = 0.5
            }

            // Step 8: EXPLODE
            if (interactionStep >= 8) {
                sideExp = 10.0
                lidAngle = -3.0
            }

            const moveSpeed = delta * (interactionStep === 8 ? 5.0 : 8.0) // Snappy

            // Animate Lid Group (Hinged at back)
            if (lidRef.current) {
                lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, lidAngle, moveSpeed)
                lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 1.1 + (sideExp * 0.5), moveSpeed)
            }

            // Sides slide OUT
            if (frontPanelRef.current) frontPanelRef.current.position.z = THREE.MathUtils.lerp(frontPanelRef.current.position.z, 1.2 + sideExp, moveSpeed)
            if (backPanelRef.current) backPanelRef.current.position.z = THREE.MathUtils.lerp(backPanelRef.current.position.z, -1.2 - sideExp, moveSpeed)
            if (leftPanelRef.current) leftPanelRef.current.position.x = THREE.MathUtils.lerp(leftPanelRef.current.position.x, -1.2 - sideExp, moveSpeed)
            if (rightPanelRef.current) rightPanelRef.current.position.x = THREE.MathUtils.lerp(rightPanelRef.current.position.x, 1.2 + sideExp, moveSpeed)

            if (bottomPanelRef.current) bottomPanelRef.current.position.y = THREE.MathUtils.lerp(bottomPanelRef.current.position.y, -1.2 - sideExp, moveSpeed)
        }

        // Debris Animation
        if (debrisRef.current) {
            debrisRef.current.rotation.y -= delta * 0.2
            debrisRef.current.rotation.x += delta * 0.1
        }


        // Core pulsing & RED BLOW
        if (coreRef.current) {
            const pulseSpeed = (interactionStep + 1) * 4
            const pulse = Math.sin(state.clock.elapsedTime * pulseSpeed) * 0.3 + 1
            coreRef.current.scale.setScalar(pulse * (interactionStep >= 7 ? 2.5 : 1))

            const currentColor = new THREE.Color(getCoreColor(interactionStep))
            const material = coreRef.current.material as THREE.MeshStandardMaterial

            material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, getEmissiveIntensity(interactionStep), delta * 5)
            material.color.lerp(currentColor, 0.2)
            material.emissive.lerp(currentColor, 0.2)
        }
    })

    // Visual constants
    const panelSize = 2.2
    const thickness = 0.25
    const fillet = 0.02 // Very sharp

    return (
        <Float speed={4} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={groupRef} onClick={(e) => { e.stopPropagation(); onInteract() }}>

                {/* INNER CORE - RED ENERGY BALL */}
                <mesh ref={coreRef}>
                    <sphereGeometry args={[0.8, 32, 32]} />
                    <meshStandardMaterial
                        color="#000000"
                        emissive="#ff0000"
                        emissiveIntensity={2}
                        toneMapped={false}
                        metalness={1}
                        roughness={0.2}
                    />
                </mesh>

                {/* Floating Debris / Particles */}
                <group ref={debrisRef}>
                    {[...Array(20)].map((_, i) => (
                        <mesh key={i} position={[
                            (Math.random() - 0.5) * 5,
                            (Math.random() - 0.5) * 5,
                            (Math.random() - 0.5) * 5
                        ]}>
                            <boxGeometry args={[0.1, 0.1, 0.1]} />
                            <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} toneMapped={false} />
                        </mesh>
                    ))}
                </group>


                {/* --- LID GROUP (Hinged) --- */}
                {/* Pivot point is ideally at the back edge. 
            We simulate hinge by placing group at pivot, then offsetting mesh.
            Pivot at: [0, 1.2, -1.2] roughly
        */}
                <group ref={lidRef} position={[0, 1.1, -1.2]}>
                    {/* Offset geometry so it aligns with pivot */}
                    <group position={[0, 0, 1.2]}>
                        <RoundedBox args={[panelSize, thickness, panelSize]} radius={fillet} smoothness={4} position={[0, 0, 0]} material={baseMaterial}>
                            {/* Top Detail - "Cap" Look */}
                            <mesh position={[0, 0.15, 0]}>
                                <boxGeometry args={[1.8, 0.1, 1.8]} />
                                <meshStandardMaterial {...detailMaterial} />
                            </mesh>
                            <mesh position={[0, 0.22, 0]}>
                                <cylinderGeometry args={[0.5, 0.5, 0.1, 8]} />
                                <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} toneMapped={false} />
                            </mesh>
                        </RoundedBox>
                    </group>
                </group>


                {/* Bottom */}
                <RoundedBox ref={bottomPanelRef} args={[panelSize, thickness, panelSize]} radius={fillet} smoothness={4} position={[0, -1.2, 0]} material={baseMaterial} />

                {/* Front */}
                <RoundedBox ref={frontPanelRef} args={[panelSize, panelSize, thickness]} radius={fillet} smoothness={4} position={[0, 0, 1.2]} material={baseMaterial}>
                    <mesh position={[0, 0, 0.14]}>
                        <boxGeometry args={[1.6, 1.6, 0.05]} />
                        <meshStandardMaterial {...detailMaterial} />
                    </mesh>
                    {/* Glowing X */}
                    <mesh position={[0, 0, 0.18]} rotation={[0, 0, Math.PI / 4]}>
                        <boxGeometry args={[1.2, 0.1, 0.05]} />
                        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={3} toneMapped={false} />
                    </mesh>
                    <mesh position={[0, 0, 0.18]} rotation={[0, 0, -Math.PI / 4]}>
                        <boxGeometry args={[1.2, 0.1, 0.05]} />
                        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={3} toneMapped={false} />
                    </mesh>
                </RoundedBox>

                {/* Back */}
                <RoundedBox ref={backPanelRef} args={[panelSize, panelSize, thickness]} radius={fillet} smoothness={4} position={[0, 0, -1.2]} material={baseMaterial}>
                    <mesh position={[0, 0, -0.14]}>
                        <boxGeometry args={[1.6, 1.6, 0.05]} />
                        <meshStandardMaterial {...detailMaterial} />
                    </mesh>
                </RoundedBox>

                {/* Left */}
                <RoundedBox ref={leftPanelRef} args={[thickness, panelSize, panelSize]} radius={fillet} smoothness={4} position={[-1.2, 0, 0]} material={baseMaterial}>
                    <mesh position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                        <boxGeometry args={[1.6, 1.6, 0.05]} />
                        <meshStandardMaterial {...detailMaterial} />
                    </mesh>
                </RoundedBox>

                {/* Right */}
                <RoundedBox ref={rightPanelRef} args={[thickness, panelSize, panelSize]} radius={fillet} smoothness={4} position={[1.2, 0, 0]} material={baseMaterial}>
                    <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                        <boxGeometry args={[1.6, 1.6, 0.05]} />
                        <meshStandardMaterial {...detailMaterial} />
                    </mesh>
                </RoundedBox>


                {/* CORNER DETAILS - Heavy industrial look */}
                {[[-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1], [-1, 1, -1], [1, 1, -1], [-1, -1, -1], [1, -1, -1]].map((pos, i) => (
                    <group key={i} position={[pos[0] * 1.15, pos[1] * 1.15, pos[2] * 1.15]}>
                        <boxGeometry args={[0.5, 0.5, 0.5]} />
                        <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
                    </group>
                ))}

            </group>
        </Float>
    )
}


