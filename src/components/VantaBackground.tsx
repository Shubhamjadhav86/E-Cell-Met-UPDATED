'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
// @ts-ignore
import NET from 'vanta/dist/vanta.net.min'

export default function VantaBackground() {
    const vantaRef = useRef<HTMLDivElement>(null)
    const [vantaEffect, setVantaEffect] = useState<any>(null)

    useEffect(() => {
        if (!vantaEffect && vantaRef.current) {
            setVantaEffect(
                NET({
                    el: vantaRef.current,
                    THREE: THREE,
                    mouseControls: true,
                    touchControls: true,
                    gyroControls: false,
                    minHeight: 200.0,
                    minWidth: 200.0,
                    scale: 1.0,
                    scaleMobile: 1.0,
                    color: 0xb33232,
                    backgroundColor: 0x0a070f,
                    points: 13.0,
                    maxDistance: 24.0,
                    spacing: 18.0
                })
            )
        }
        return () => {
            if (vantaEffect) vantaEffect.destroy()
        }
    }, [vantaEffect])

    return (
        <div
            ref={vantaRef}
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                zIndex: -1
            }}
        />
    )
}
