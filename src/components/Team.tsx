'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import '../styles/team.css'
import '../styles/team-button.css'


// Team Data managed in src/data/teamMembers.ts
// This component now focuses on the Slideshow/Intro


export default function Team() {
  const [activeYear, setActiveYear] = useState<'seed' | 'elite' | 'legacy'>('legacy')
  const [highlightStyle, setHighlightStyle] = useState<React.CSSProperties>({})
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Slideshow Images
  const teamImages = {
    'legacy': [
      '/assets/Teamdictionary/1.JPG',
      '/assets/Teamdictionary/2.JPG',
      '/assets/Teamdictionary/3.JPG',
      '/assets/Teamdictionary/4.JPG',
      '/assets/Teamdictionary/5.JPG',
    ],
    'elite': [
      'https://placehold.co/800x400/333333/ffffff?text=Elite+Demo+1',
      'https://placehold.co/800x400/333333/ffffff?text=Elite+Demo+2',
      'https://placehold.co/800x400/333333/ffffff?text=Elite+Demo+3',
      'https://placehold.co/800x400/333333/ffffff?text=Elite+Demo+4',
      'https://placehold.co/800x400/333333/ffffff?text=Elite+Demo+5',
    ],
    'seed': [
      'https://placehold.co/800x400/333333/ffffff?text=Seed+Demo+1',
      'https://placehold.co/800x400/333333/ffffff?text=Seed+Demo+2',
      'https://placehold.co/800x400/333333/ffffff?text=Seed+Demo+3',
      'https://placehold.co/800x400/333333/ffffff?text=Seed+Demo+4',
      'https://placehold.co/800x400/333333/ffffff?text=Seed+Demo+5',
    ]
  }

  // Slideshow Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % 5)
    }, 2000)
    return () => clearInterval(interval)
  }, [activeYear]) // Reset/Continue on year change

  // Refs for buttons to calculate highlight position
  const btnRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({})

  const updateHighlight = () => {
    const btn = btnRefs.current[activeYear]
    if (btn) {
      setHighlightStyle({
        width: `${btn.offsetWidth}px`,
        left: `${btn.offsetLeft}px`,
        height: `${btn.offsetHeight}px`
      })
    }
  }

  useEffect(() => {
    // Initial and on activeYear change
    const timer = setTimeout(updateHighlight, 150)
    window.addEventListener('resize', updateHighlight)

    // Scroll-triggered reveal for mobile cards (75% visibility threshold)
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (window.innerWidth <= 640) { // Only on mobile
          if (entry.isIntersecting) {
            entry.target.classList.add('card-revealed')
          } else {
            entry.target.classList.remove('card-revealed')
          }
        }
      })
    }, {
      threshold: 0.75, // Trigger when 75% of card is visible
      rootMargin: '0px'
    })

    // Attach observer to all cards after render
    setTimeout(() => {
      const cards = document.querySelectorAll('.leader-card')
      cards.forEach(card => revealObserver.observe(card))
    }, 200)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', updateHighlight)
      revealObserver.disconnect()
    }
  }, [activeYear])





  const handleYearChange = (year: 'seed' | 'elite' | 'legacy') => {
    setActiveYear(year);
    setCurrentImageIndex(0); // Reset slideshow
  }

  // Map Home Page activeYear to Directory Page tab IDs
  const tabMapping: Record<string, string> = {
    'legacy': 'core2025',
    'elite': 'coreElite',
    'seed': 'seed'
  }

  return (
    <section id="team" className="section-common bg-surface">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title text-4xl md:text-5xl font-bold mb-4">
            Meet The <span className="text-primary">Core Team</span>
          </h2>
          <p className="section-desc text-gray-400 text-lg mb-8">
            The minds behind the magic.
          </p>

          <div className="team-year-switcher inline-block">
            <div className="segmented-control relative">
              <div
                className="segmented-highlight"
                style={{
                  ...highlightStyle,
                  position: 'absolute',
                  top: '4px'
                }}
              ></div>

              <button
                type="button"
                ref={el => { btnRefs.current['legacy'] = el }}
                className={`segment-btn ${activeYear === 'legacy' ? 'active' : ''}`}
                onClick={() => handleYearChange('legacy')}
              >
                Team Legacy
              </button>

              <button
                type="button"
                ref={el => { btnRefs.current['elite'] = el }}
                className={`segment-btn ${activeYear === 'elite' ? 'active' : ''}`}
                onClick={() => handleYearChange('elite')}
              >
                Team Elite
              </button>

              <button
                type="button"
                ref={el => { btnRefs.current['seed'] = el }}
                className={`segment-btn ${activeYear === 'seed' ? 'active' : ''}`}
                onClick={() => handleYearChange('seed')}
              >
                Team Seed
              </button>
            </div>
          </div>
        </div>

        {/* Team Slideshow Section - Now Clickable */}
        <Link href={`/team?tab=${tabMapping[activeYear] || 'core2025'}`} className="block">
          <div className="team-slideshow-container mb-12 relative w-full h-[250px] md:h-[400px] rounded-[20px] overflow-hidden shadow-2xl group cursor-pointer" style={{ marginTop: '20px' }}>
            {teamImages[activeYear].map((imgSrc, index) => (
              <NextImage
                key={index}
                src={imgSrc}
                alt={`Team ${activeYear} Slide ${index + 1}`}
                fill
                style={{
                  objectFit: 'cover',
                  opacity: currentImageIndex === index ? 1 : 0,
                  transition: 'opacity 0.8s ease-in-out',
                  zIndex: currentImageIndex === index ? 1 : 0
                }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                priority={index === 0}
              />
            ))}

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <span className="btn btn-white shadow-[0_0_20px_rgba(255,255,255,0.4)] text-black text-xl md:text-2xl font-bold px-8 py-4 rounded-full flex items-center gap-3 transition-transform hover:scale-105">
                View Directory &rarr;
              </span>
            </div>
          </div>
        </Link>





        {/* View All Team Button - Mobile Only with Hero Styling */}
        <div className="team-button-container md:hidden flex justify-center mt-8">
          <Link href="/team" className="btn btn-white shadow-[0_0_20px_rgba(255,255,255,0.4)] flex items-center gap-2 px-8 py-3 rounded-full text-black font-bold transition-transform hover:scale-105">
            <span className="btn-text">Team Directory</span>
            <svg className="btn-arrow" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </Link>
        </div>

      </div>
    </section >
  )
}
