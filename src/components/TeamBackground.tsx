'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function TeamBackground() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth springs for mouse movement
  const springConfig = { damping: 30, stiffness: 100 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  // Automatic drifting animation state
  const [driftX, setDriftX] = useState(0)
  const [driftY, setDriftY] = useState(0)
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5
      const y = (e.clientY / window.innerHeight) - 0.5
      mouseX.set(x)
      mouseY.set(y)
    }

    // Auto-drift for mobile or when mouse isn't moving
    let angle = 0
    const animate = () => {
      angle += 0.005 // Slower drift
      const dx = Math.cos(angle) * 0.15
      const dy = Math.sin(angle * 0.8) * 0.15
      setDriftX(dx)
      setDriftY(dy)
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    // Start loop
    animationFrameRef.current = requestAnimationFrame(animate)

    handleResize()
    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
    }
  }, []) // Dependency array empty to run once on mount

  // Combine mouse movement with auto-drift
  const finalX = useTransform(smoothX, (val) => val + (driftX as number))
  const finalY = useTransform(smoothY, (val) => val + (driftY as number))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* cursor Spotlight Effect - Reduced blur for perf */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(255, 23, 68, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)', // Reduced from 60px
          x: useTransform(finalX, [-0.65, 0.65], [windowSize.width * 0 - 300, windowSize.width * 1 - 300]),
          y: useTransform(finalY, [-0.65, 0.65], [windowSize.height * 0 - 300, windowSize.height * 1 - 300]),
          zIndex: 1,
          willChange: 'transform'
        }}
      />

      {/* Large Colorful Glows - Reduced blur and opacity */}
      <motion.div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '900px',
          height: '900px',
          background: 'radial-gradient(circle, rgba(76, 29, 149, 0.12) 0%, transparent 70%)',
          filter: 'blur(60px)', // Reduced from 80px
          borderRadius: '50%',
          x: useTransform(finalX, [0.65, -0.65], [120, -120]),
          y: useTransform(finalY, [0.65, -0.65], [80, -80]),
          willChange: 'transform'
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '1000px',
          height: '1000px',
          background: 'radial-gradient(circle, rgba(185, 28, 28, 0.18) 0%, transparent 70%)',
          filter: 'blur(80px)', // Reduced from 100px
          borderRadius: '50%',
          x: useTransform(finalX, [0.65, -0.65], [-140, 140]),
          y: useTransform(finalY, [0.65, -0.65], [-100, 100]),
          willChange: 'transform'
        }}
      />

      {/* Enhanced Technical Grid Pattern */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-15%',
          backgroundImage: `
            radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.15) 1.5px, transparent 0),
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px, 120px 120px, 120px 120px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 90%)',
          x: useTransform(finalX, [0.65, -0.65], [-40, 40]),
          y: useTransform(finalY, [0.65, -0.65], [-40, 40]),
        }}
      />

      {/* Primary Floating Elements - REMOVED MANY FOR PERFORMANCE */}
      {[...Array(6)].map((_, i) => { // Reduced from 12 to 6
        const startX = (i * 23.5) % 100
        const startY = (i * 31.7) % 100
        const depth = 1 + (i % 3) * 0.6

        return (
          <motion.div
            key={`major-${i}`}
            initial={{ left: `${startX}%`, top: `${startY}%`, opacity: 0, scale: 0.5 }}
            animate={{
              y: [0, -50, 0],
              x: [0, (i % 2 === 0 ? 30 : -30), 0],
              opacity: [0.25, 0.45, 0.25],
              rotate: [0, i % 2 === 0 ? 360 : -360],
            }}
            transition={{
              duration: 20 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: 'absolute',
              width: 70 + (i % 4) * 45,
              height: 70 + (i % 4) * 45,
              border: `2.5px solid ${i % 2 === 0 ? 'rgba(255, 23, 68, 0.4)' : 'rgba(76, 29, 149, 0.4)'}`,
              background: i % 4 === 0 ? 'rgba(255, 23, 68, 0.03)' : 'transparent',
              borderRadius: i % 3 === 0 ? '50%' : i % 3 === 1 ? '16px' : '35% 65% 65% 35% / 35% 35% 65% 65%',
              boxShadow: '0 0 20px rgba(255, 23, 68, 0.08)', // Reduced shadow
              x: useTransform(finalX, [0.65, -0.65], [depth * 70, depth * -70]),
            }}
          />
        )
      })}

      {/* Secondary Particle Field - More Vibrant but fewer */}
      {[...Array(15)].map((_, i) => { // Reduced from 40 to 15
        const depth = 0.6 + (i % 5) * 0.5
        const color = i % 3 === 0 ? 'rgba(255, 255, 255, 0.7)' : i % 3 === 1 ? 'rgba(255, 23, 68, 0.7)' : 'rgba(76, 29, 149, 0.7)'

        return (
          <motion.div
            key={`particle-${i}`}
            initial={{
              left: `${(i * 17.3) % 100}%`,
              top: `${(i * 13.1) % 100}%`,
              opacity: 0,
              scale: 0.5
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [0.6, 1.5, 0.6],
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: i * 0.1,
            }}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              backgroundColor: color,
              borderRadius: '50%',
              boxShadow: `0 0 8px ${color}`,
              x: useTransform(finalX, [0.65, -0.65], [depth * 100, depth * -100]),
              y: useTransform(finalY, [0.65, -0.65], [depth * 70, depth * -70]),
            }}
          />
        )
      })}

      {/* Subtle Scanline Effect - Color Accent */}
      <div
        className="absolute inset-0 w-full h-full opacity-[0.05]"
        style={{
          background: 'linear-gradient(to bottom, transparent 50%, rgba(255, 23, 68, 0.25) 50%)',
          backgroundSize: '100% 4px', // Tighter lines
          pointerEvents: 'none'
        }}
      />
    </div>
  )
}
