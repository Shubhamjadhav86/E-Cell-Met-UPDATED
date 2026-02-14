'use client'

import React, { useRef, useEffect } from 'react'

interface StarfieldProps {
    speed?: number
    backgroundColor?: string
    starColor?: string
    count?: number
}

export default function Starfield({
    speed = 0.05,
    backgroundColor = 'transparent',
    starColor = '#ffffff',
    count = 1000
}: StarfieldProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let animationFrameId: number
        let stars: { x: number; y: number; z: number; o: number }[] = []

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            initStars()
        }

        const initStars = () => {
            stars = []
            for (let i = 0; i < count; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    z: Math.random() * 2 + 0.5, // Depth (0.5 to 2.5)
                    o: Math.random(), // Opacity
                })
            }
        }

        const animate = () => {
            if (!ctx || !canvas) return

            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Only fill background if it's not transparent
            if (backgroundColor !== 'transparent') {
                ctx.fillStyle = backgroundColor
                ctx.fillRect(0, 0, canvas.width, canvas.height)
            }

            stars.forEach((star) => {
                // Move star
                star.y -= speed * star.z

                // Reset if off screen
                if (star.y < 0) {
                    star.y = canvas.height
                    star.x = Math.random() * canvas.width
                }

                // Draw star
                ctx.beginPath()
                const size = Math.max(0.5, 1.2 * star.z)
                ctx.arc(star.x, star.y, size, 0, Math.PI * 2)
                ctx.fillStyle = starColor

                // Twinkle effect
                const opacity = star.o * (0.5 + Math.sin(Date.now() * 0.001 * star.z) * 0.5)
                ctx.globalAlpha = opacity
                ctx.fill()
            })

            ctx.globalAlpha = 1
            animationFrameId = requestAnimationFrame(animate)
        }

        window.addEventListener('resize', resizeCanvas)
        resizeCanvas()
        animate()

        return () => {
            window.removeEventListener('resize', resizeCanvas)
            cancelAnimationFrame(animationFrameId)
        }
    }, [speed, backgroundColor, starColor, count])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0
            }}
        />
    )
}
