'use client'

import React from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

interface SmokeTextProps {
    text: string
    className?: string
    startScroll?: number // Pixel value to start animation
    endScroll?: number   // Pixel value to end animation (per character duration)
    stagger?: number     // Pixel delay between characters
}

export default function SmokeText({
    text,
    className = "",
    startScroll = 0,
    endScroll = 200,
    stagger = 30
}: SmokeTextProps) {
    const { scrollY } = useScroll()

    // Split text into characters
    const chars = text.split('')

    return (
        <span className={`inline-block ${className}`}>
            {chars.map((char, i) => {
                // Calculate scroll range for this specific character
                const start = startScroll + (i * stagger)
                const end = start + 300 // Duration of individual smoke effect

                // Deterministic random using sine of index to avoid hydration mismatch
                const randomOffset = (Math.sin(i * 123.45) * 0.5) * 150

                return (
                    <SmokeChar
                        key={i}
                        char={char}
                        scrollY={scrollY}
                        range={[start, end]}
                        randomX={randomOffset}
                    />
                )
            })}
        </span>
    )
}

interface SmokeCharProps {
    char: string
    scrollY: MotionValue<number>
    range: [number, number]
    randomX: number
}

function SmokeChar({ char, scrollY, range, randomX }: SmokeCharProps) {
    // Transforms
    const y = useTransform(scrollY, range, ["0%", "-100%"])
    const x = useTransform(scrollY, range, ["0%", `${randomX}%`])
    const opacity = useTransform(scrollY, range, [1, 0])
    const blur = useTransform(scrollY, range, ["blur(0px)", "blur(15px)"])
    const scale = useTransform(scrollY, range, [1, 2.5])

    // Space needs preservation
    if (char === ' ') {
        return <span className="inline-block w-[0.3em]">&nbsp;</span>
    }

    return (
        <motion.span
            className="inline-block transform-gpu"
            style={{
                y,
                x,
                opacity,
                filter: blur,
                scale,
                color: '#fff', // Force white/inherit handling via CSS or transform? 
                // Problem: 'inherit' in useTransform interpolation might be tricky if not explicit colors.
                // Let's rely on opacity/blur for the "smoke" look, and keep original color but fade out.
                // User asked for "white particle". Let's try to shift textShadow.
            }}
        >
            {char}
        </motion.span>
    )
}
