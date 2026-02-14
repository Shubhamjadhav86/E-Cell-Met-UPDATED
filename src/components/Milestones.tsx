'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import '../styles/milestones.css'
const MILESTONES: any[] = [] // Static data removed. Use API if revived.

// Helper to remove emojis
const stripEmojis = (str: string) => {
  if (!str) return '';
  return str
    .replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function Milestones() {
  // Infinite scroll list - Quadrupled for seamless looping
  const displayMilestones = [...MILESTONES, ...MILESTONES, ...MILESTONES, ...MILESTONES]

  const scrollContainer = React.useRef<HTMLDivElement>(null)

  // Drag State
  const [isDown, setIsDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const animationRef = React.useRef<number>()

  // Auto-Scroll Logic
  useEffect(() => {
    const container = scrollContainer.current
    if (!container) return

    const scrollSpeed = 0.5

    const animate = () => {
      if (!isDown && !isPaused && container) {
        container.scrollLeft += scrollSpeed
        if (container.scrollLeft >= (container.scrollWidth / 2)) {
          container.scrollLeft = 0;
        }
      }
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [isDown, isPaused])

  // Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDown(true)
    setIsPaused(true)
    if (scrollContainer.current) {
      setStartX(e.pageX - scrollContainer.current.offsetLeft)
      setScrollLeft(scrollContainer.current.scrollLeft)
    }
  }

  const handleMouseLeave = () => {
    setIsDown(false)
    setIsPaused(false)
  }

  const handleMouseUp = () => {
    setIsDown(false)
    setIsPaused(false)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollContainer.current) return
    e.preventDefault()
    const x = e.pageX - scrollContainer.current.offsetLeft
    const walk = (x - startX) * 2
    scrollContainer.current.scrollLeft = scrollLeft - walk
  }

  return (
    <section id="milestones" className="section-common bg-bg">
      {/* Background Glow */}
      <div
        className="absolute left-0 top-20 w-full"
        style={{
          height: '700px',
          background: 'radial-gradient(circle at left, rgba(255,23,68,0.15), transparent 70%)',
          pointerEvents: 'none'
        }}
      ></div>

      <div className="container relative z-10">
        <div className="section-header mb-16" style={{ marginTop: '4rem' }}>
          <h2 className="section-title">Our <span className="text-primary">Milestones</span></h2>
          <p className="section-desc">From our inception to national recognition, here is the timeline of our rapid growth.</p>
        </div>

        <div className="carousel-wrapper relative">
          <div
            className="carousel-overflow"
            ref={scrollContainer}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsPaused(true)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <div className="carousel-track">
              {displayMilestones.map((milestone, index) => (
                <div
                  key={`${milestone.year}-${index}`}
                  className="milestone-card"
                >
                  <div className="milestone-box">
                    <Link
                      href={`/milestones/${milestone.id}`}
                      className="milestone-circle-badge"
                      style={{ cursor: 'pointer' }}
                      onMouseDown={(e) => e.stopPropagation()} // Prevent drag conflict start
                    >
                      <img
                        src={milestone.images[0]}
                        alt="thumb"
                      />
                      {milestone.images.length > 1 && (
                        <div className="badge-count">+{milestone.images.length}</div>
                      )}
                    </Link>

                    <div className="milestone-content">
                      <div className="milestone-year">{milestone.year}</div>
                      <h3 className="milestone-title">{stripEmojis(milestone.title)}</h3>
                      <p className="milestone-desc">{milestone.description}</p>

                      <Link
                        href={`/milestones/${milestone.id}`}
                        className="milestone-btn"
                        onMouseDown={(e) => e.stopPropagation()} // Prevent drag conflict
                      >
                        More Info <span className="arrow">→</span>
                      </Link>
                    </div>
                  </div>
                  <div className="milestone-dot"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
