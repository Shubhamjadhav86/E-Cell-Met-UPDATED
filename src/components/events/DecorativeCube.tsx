'use client'

import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

interface DecorativeCubeProps {
    scale?: number
    position?: [number, number, number]
    rotation?: [number, number, number]
    color?: string
    expansion?: number // NEW: Controls how "open" the cube is
}

export default function DecorativeCube({ scale = 1, position = [0, 0, 0], rotation = [0, 0, 0], color = '#ff0000', expansion = 0 }: DecorativeCubeProps) {
    const groupRef = useRef<THREE.Group>(null)

    // Material reuse - Dark Matte Metal
    const baseMaterial = new THREE.MeshStandardMaterial({
        color: '#050505', // Darker black-metal
        metalness: 0.9,
        roughness: 0.4, // Matte finish
    })

    const detailMaterial = new THREE.MeshStandardMaterial({
        color: '#111111',
        metalness: 0.5,
        roughness: 0.7,
    })

    useFrame((state, delta) => {
        if (groupRef.current) {
            // Slow random rotation
            groupRef.current.rotation.x += delta * 0.1
            groupRef.current.rotation.y += delta * 0.15
        }
    })

    const panelSize = 2.2 * scale
    const thickness = 0.25 * scale
    const fillet = 0.02 * scale

    // Calculate dynamic offsets based on expansion
    // The base offset is 1.2. We add expansion to it.
    const offset = (1.2 + expansion) * scale

    return (
        <group ref={groupRef} position={position} rotation={new THREE.Euler(...rotation)}>
            {/* Core Glow */}
            <mesh>
                <boxGeometry args={[panelSize * 0.4, panelSize * 0.4, panelSize * 0.4]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} toneMapped={false} />
            </mesh>

            {/* Panels - Simplified geometry for performance */}
            <RoundedBox args={[panelSize, thickness, panelSize]} radius={fillet} smoothness={2} position={[0, -offset, 0]} material={baseMaterial} />
            <RoundedBox args={[panelSize, thickness, panelSize]} radius={fillet} smoothness={2} position={[0, offset, 0]} material={baseMaterial} />

            <RoundedBox args={[panelSize, panelSize, thickness]} radius={fillet} smoothness={2} position={[0, 0, offset]} material={baseMaterial}>
                <mesh position={[0, 0, 0.14 * scale]}>
                    <boxGeometry args={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                    <meshStandardMaterial {...detailMaterial} />
                </mesh>
            </RoundedBox>

            <RoundedBox args={[panelSize, panelSize, thickness]} radius={fillet} smoothness={2} position={[0, 0, -offset]} material={baseMaterial}>
                <mesh position={[0, 0, -0.14 * scale]}>
                    <boxGeometry args={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                    <meshStandardMaterial {...detailMaterial} />
                </mesh>
            </RoundedBox>

            <RoundedBox args={[thickness, panelSize, panelSize]} radius={fillet} smoothness={2} position={[-offset, 0, 0]} material={baseMaterial}>
                <mesh position={[-0.14 * scale, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <boxGeometry args={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                    <meshStandardMaterial {...detailMaterial} />
                </mesh>
            </RoundedBox>

            <RoundedBox args={[thickness, panelSize, panelSize]} radius={fillet} smoothness={2} position={[offset, 0, 0]} material={baseMaterial}>
                <mesh position={[0.14 * scale, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <boxGeometry args={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                    <meshStandardMaterial {...detailMaterial} />
                </mesh>
            </RoundedBox>

            {/* Corners - Move them with expansion too? No, let them float or stay with corners? 
                Corners are at [1,1,1] etc. If panels move, corners should probably move too to mimic a structure breaking apart.
                Let's move them out by expansion logic as well.
            */}
            {[[-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1], [-1, 1, -1], [1, 1, -1], [-1, -1, -1], [1, -1, -1]].map((pos, i) => (
                <mesh key={i} position={[
                    pos[0] * (1.15 * scale + expansion * scale),
                    pos[1] * (1.15 * scale + expansion * scale),
                    pos[2] * (1.15 * scale + expansion * scale)
                ]}>
                    <boxGeometry args={[0.5 * scale, 0.5 * scale, 0.5 * scale]} />
                    <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
                </mesh>
            ))}
        </group>
    )
}
