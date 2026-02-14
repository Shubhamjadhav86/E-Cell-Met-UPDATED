'use client'

import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

// Reusable geometry/material to save memory
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const baseMaterial = new THREE.MeshStandardMaterial({
    color: '#050505',
    metalness: 0.9,
    roughness: 0.4,
});
const detailMaterial = new THREE.MeshStandardMaterial({
    color: '#111111',
    metalness: 0.5,
    roughness: 0.7,
});

interface DecorativeCubeProps {
    scale?: number
    position?: [number, number, number]
    rotation?: [number, number, number]
    color?: string
    expansion?: number
    expansionRef?: React.MutableRefObject<number>
}

export default function DecorativeCube({ scale = 1, position = [0, 0, 0], rotation = [0, 0, 0], color = '#ff0000', expansion = 0, expansionRef }: DecorativeCubeProps) {
    const groupRef = useRef<THREE.Group>(null)
    const objectsRef = useRef<THREE.Object3D[]>([])

    // Store objects in ref array
    // [0,1] = Y axis panels (Top/Bottom)
    // [2,3] = Z axis panels (Front/Back)
    // [4,5] = X axis panels (Left/Right)
    // [6-13] = Corners

    useFrame((state, delta) => {
        if (!groupRef.current) return

        // Slow random rotation
        groupRef.current.rotation.x += delta * 0.1
        groupRef.current.rotation.y += delta * 0.15

        // Check expansion source
        const currentExpansion = expansionRef ? expansionRef.current : expansion;
        const offset = (1.2 + currentExpansion) * scale;

        const objs = objectsRef.current;


        // Update Panel Positions
        // Top (Y+)
        if (objs[0]) objs[0].position.set(0, -offset, 0);
        // Bottom (Y-)
        if (objs[1]) objs[1].position.set(0, offset, 0);
        // Front (Z+)
        if (objs[2]) objs[2].position.set(0, 0, offset);
        // Back (Z-)
        if (objs[3]) objs[3].position.set(0, 0, -offset);
        // Left (X-)
        if (objs[4]) objs[4].position.set(-offset, 0, 0);
        // Right (X+)
        if (objs[5]) objs[5].position.set(offset, 0, 0);

        // Update Corners
        // Corners move out proportionally
        const cornerScale = 1.15 * scale + currentExpansion * scale;
        const corners = [
            [-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1],
            [-1, 1, -1], [1, 1, -1], [-1, -1, -1], [1, -1, -1]
        ];

        corners.forEach((pos, i) => {
            if (objs[6 + i]) {
                objs[6 + i].position.set(
                    pos[0] * cornerScale,
                    pos[1] * cornerScale,
                    pos[2] * cornerScale
                );
            }
        });
    })

    const panelSize = 2.2 * scale
    const thickness = 0.25 * scale
    const fillet = 0.02 * scale

    return (
        <group ref={groupRef} position={position} rotation={new THREE.Euler(...rotation)}>
            {/* Core Glow */}
            <mesh>
                <boxGeometry args={[panelSize * 0.4, panelSize * 0.4, panelSize * 0.4]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} toneMapped={false} />
            </mesh>

            {/* Panels - Using RoundedBox manually or simple boxes? User used RoundedBox. keeping it. 
                We need to capture refs. 
            */}

            <group ref={el => { if (el) objectsRef.current[0] = el }}>
                <RoundedBox args={[panelSize, thickness, panelSize]} radius={fillet} smoothness={2} material={baseMaterial} />
            </group>
            <group ref={el => { if (el) objectsRef.current[1] = el }}>
                <RoundedBox args={[panelSize, thickness, panelSize]} radius={fillet} smoothness={2} material={baseMaterial} />
            </group>

            <group ref={el => { if (el) objectsRef.current[2] = el }}>
                <RoundedBox args={[panelSize, panelSize, thickness]} radius={fillet} smoothness={2} material={baseMaterial}>
                    <mesh position={[0, 0, 0.14 * scale]} geometry={boxGeometry} material={detailMaterial} scale={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                </RoundedBox>
            </group>
            <group ref={el => { if (el) objectsRef.current[3] = el }}>
                <RoundedBox args={[panelSize, panelSize, thickness]} radius={fillet} smoothness={2} material={baseMaterial}>
                    <mesh position={[0, 0, -0.14 * scale]} geometry={boxGeometry} material={detailMaterial} scale={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                </RoundedBox>
            </group>

            <group ref={el => { if (el) objectsRef.current[4] = el }}>
                <RoundedBox args={[thickness, panelSize, panelSize]} radius={fillet} smoothness={2} material={baseMaterial}>
                    <mesh position={[-0.14 * scale, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={boxGeometry} material={detailMaterial} scale={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                </RoundedBox>
            </group>
            <group ref={el => { if (el) objectsRef.current[5] = el }}>
                <RoundedBox args={[thickness, panelSize, panelSize]} radius={fillet} smoothness={2} material={baseMaterial}>
                    <mesh position={[0.14 * scale, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={boxGeometry} material={detailMaterial} scale={[1.6 * scale, 1.6 * scale, 0.05 * scale]} />
                </RoundedBox>
            </group>

            {/* Corners */}
            {[[-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1], [-1, 1, -1], [1, 1, -1], [-1, -1, -1], [1, -1, -1]].map((pos, i) => (
                <mesh key={i} ref={el => { if (el) objectsRef.current[6 + i] = el }}>
                    <boxGeometry args={[0.5 * scale, 0.5 * scale, 0.5 * scale]} />
                    <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
                </mesh>
            ))}
        </group>
    )
}
