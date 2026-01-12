'use client'

import React, { useEffect, useRef } from 'react'

export default function NetworkAnimation() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: -1000, y: -1000 })

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let width = canvas.width = canvas.offsetWidth
        let height = canvas.height = canvas.offsetHeight

        // Node configuration
        const isMobile = width < 768
        const nodeCount = isMobile ? 50 : 100
        const connectionDistance = isMobile ? 140 : 200 // Increased significantly to keep connected
        const mouseDistance = 180
        const nodes: { x: number; y: number; vx: number; vy: number; radius: number }[] = []

        // Initialize nodes
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                radius: Math.random() * 2.5 + 1.5
            })
        }

        let animationFrameId: number

        const draw = () => {
            ctx.clearRect(0, 0, width, height)

            // Update and draw nodes
            nodes.forEach((node, i) => {
                // Move
                node.x += node.vx
                node.y += node.vy

                // Bounce off walls
                if (node.x < 0 || node.x > width) node.vx *= -1
                if (node.y < 0 || node.y > height) node.vy *= -1

                // Draw node
                ctx.beginPath()
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
                ctx.fillStyle = '#ff1744'
                ctx.fill()

                // Draw connections between nodes
                for (let j = i + 1; j < nodes.length; j++) {
                    const otherNode = nodes[j]
                    const dx = node.x - otherNode.x
                    const dy = node.y - otherNode.y
                    const distance = Math.sqrt(dx * dx + dy * dy)

                    if (distance < connectionDistance) {
                        ctx.beginPath()
                        ctx.moveTo(node.x, node.y)
                        ctx.lineTo(otherNode.x, otherNode.y)
                        const alpha = 1 - (distance / connectionDistance)
                        ctx.strokeStyle = `rgba(255, 23, 68, ${alpha * 0.8})` // Increased opacity
                        ctx.lineWidth = 1.5 // Thicker lines
                        ctx.stroke()
                    }
                }

                // Draw connection to mouse
                const dx = node.x - mouseRef.current.x
                const dy = node.y - mouseRef.current.y
                const distance = Math.sqrt(dx * dx + dy * dy)

                if (distance < mouseDistance) {
                    ctx.beginPath()
                    ctx.moveTo(node.x, node.y)
                    ctx.lineTo(mouseRef.current.x, mouseRef.current.y)
                    const alpha = 1 - (distance / mouseDistance)
                    ctx.strokeStyle = `rgba(255, 23, 68, ${alpha * 0.8})` // Stronger mouse connection
                    ctx.lineWidth = 1.5
                    ctx.stroke()
                }
            })

            animationFrameId = requestAnimationFrame(draw)
        }

        draw()

        const handleResize = () => {
            if (!canvas) return
            width = canvas.width = canvas.offsetWidth
            height = canvas.height = canvas.offsetHeight
        }

        const handleMouseMove = (e: MouseEvent) => {
            if (!canvas) return
            const rect = canvas.getBoundingClientRect()
            mouseRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            }
        }

        const handleMouseLeave = () => {
            mouseRef.current = { x: -1000, y: -1000 }
        }

        window.addEventListener('resize', handleResize)
        canvas.addEventListener('mousemove', handleMouseMove)
        canvas.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            cancelAnimationFrame(animationFrameId)
            window.removeEventListener('resize', handleResize)
            canvas.removeEventListener('mousemove', handleMouseMove)
            canvas.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{ width: '100%', height: '100%' }}
            className="opacity-90"
        />
    )
}
