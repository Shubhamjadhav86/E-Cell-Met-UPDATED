'use client'

import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface CameraEffectsProps {
    shake: number // 0 to 1
    followY?: number | null
}

export default function CameraEffects({ shake, followY }: CameraEffectsProps) {
    const { camera } = useThree()
    const basePosition = useRef({ x: 0, y: 1, z: 8 })

    useFrame((state) => {
        // Camera shake during ignition
        const shakeX = shake > 0 ? Math.sin(state.clock.elapsedTime * 50) * shake * 0.05 : 0
        const shakeY = shake > 0 ? Math.cos(state.clock.elapsedTime * 47) * shake * 0.03 : 0

        // Follow rocket during launch
        if (followY !== null && followY !== undefined) {
            basePosition.current.y = THREE.MathUtils.lerp(basePosition.current.y, followY + 1, 0.05)
        } else {
            basePosition.current.y = THREE.MathUtils.lerp(basePosition.current.y, 1, 0.05)
        }

        camera.position.x = basePosition.current.x + shakeX
        camera.position.y = basePosition.current.y + shakeY
        camera.position.z = basePosition.current.z

        camera.lookAt(0, basePosition.current.y - 1, 0)
    })

    return null
}
