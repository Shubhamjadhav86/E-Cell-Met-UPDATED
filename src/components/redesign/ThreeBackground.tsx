'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Environment, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function Particles({ count = 200 }) {
    const mesh = useRef<THREE.InstancedMesh>(null)
    const dummy = useMemo(() => new THREE.Object3D(), [])

    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100
            const factor = 20 + Math.random() * 100
            const speed = 0.01 + Math.random() / 200
            const xFactor = -50 + Math.random() * 100
            const yFactor = -50 + Math.random() * 100
            const zFactor = -50 + Math.random() * 100
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 })
        }
        return temp
    }, [count])

    useFrame((state) => {
        if (!mesh.current) return

        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle
            t = particle.t += speed / 2
            const a = Math.cos(t) + Math.sin(t * 1) / 10
            const b = Math.sin(t) + Math.cos(t * 2) / 10
            const s = Math.cos(t)

            dummy.position.set(
                (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
                (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
                (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
            )
            dummy.scale.set(s, s, s)
            dummy.rotation.set(s * 5, s * 5, s * 5)
            dummy.updateMatrix()
            mesh.current!.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#D4AF37" roughness={0.5} metalness={1} />
        </instancedMesh>
    )
}

function FloatingShape() {
    const mesh = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (!mesh.current) return
        mesh.current.rotation.x += 0.002
        mesh.current.rotation.y += 0.005
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={mesh} position={[10, 0, -20]}>
                <icosahedronGeometry args={[8, 0]} />
                <meshStandardMaterial
                    color="#F4E5B0"
                    wireframe
                    transparent
                    opacity={0.3}
                />
            </mesh>
        </Float>
    )
}

export default function ThreeBackground() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 30]} fov={75} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#D4AF37" />
                <spotLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />

                <Particles count={150} />
                <FloatingShape />

                <Environment preset="city" />
                <fog attach="fog" args={['#ffffff', 20, 100]} />
            </Canvas>
        </div>
    )
}
