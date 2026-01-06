'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'

// Milestones data directly in component to avoid import issues
const milestonesData = [
  {
    year: '2024',
    title: 'IIT Bombay NEC',
    desc: 'AIR-5 Rank in National Entrepreneurship Challenge Basic Track at IIT Bombay E-Summit',
    images: [
      '/MajarIMG/NEC2024/1.jpeg',
      '/MajarIMG/NEC2024/2.jpeg'
    ],
    link: 'milestones/nec-basic.html'
  },
  {
    year: 'Winner',
    title: 'All India 1st Rank',
    desc: 'National Entrepreneurship Challenge Advanced Track at IIT Bombay E-Summit 2024',
    highlight: true,
    images: [
      '/MajarIMG/NEC2024/1.jpeg',
      '/MajarIMG/NEC2024/2.jpeg',
      '/MajarIMG/NEC2024/3.jpeg'
    ],
    link: 'milestones/nec-advanced.html'
  },
  {
    year: 'KIT Kolhapur',
    title: '1st Runner Up WEC',
    desc: 'Western Entrepreneurship Challenge 2025 - Winning the silver trophy at KIT Kolhapur',
    images: [
      '/MajarIMG/WEC2025/1.jpeg',
      '/MajarIMG/WEC2025/2.jpeg'
    ],
    link: 'milestones/wec.html'
  },
  {
    year: '2025',
    title: 'IdeaStorm Qualification',
    desc: 'Two teams successfully qualified for the prestigious IdeaStorm competition',
    images: [
      '/assets/ecell png.png'
    ],
    link: 'milestones/eureka.html'
  },
  {
    year: '2024',
    title: 'InspireX Success',
    desc: 'Outstanding performance in our first Tech Startup Competition - InspireX',
    images: [
      '/MilesIMG/InspireX/1.jpg',
      '/MilesIMG/InspireX/2.jpg'
    ],
    link: 'milestones/demo.html'
  }
]

export function Milestones() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % milestonesData.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % milestonesData.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + milestonesData.length) % milestonesData.length)
  }

  return (
    <section id="milestones" className="py-20 bg-gradient-to-br from-background to-background/80">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-primary">Milestones</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Celebrating our journey of achievements and recognition in the entrepreneurial ecosystem
          </p>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Milestone Carousel */}
        <div className="relative overflow-hidden rounded-2xl" ref={containerRef}>
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {milestonesData.map((milestone, index) => (
              <div key={index} className="w-full flex-shrink-0">
                <div className="glass-panel p-8 md:p-12 mx-4 rounded-2xl">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Content */}
                    <div className="order-2 lg:order-1">
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`px-4 py-2 rounded-full text-sm font-bold ${
                          milestone.highlight 
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black' 
                            : 'bg-primary/20 text-primary'
                        }`}>
                          {milestone.year}
                        </div>
                        {milestone.highlight && (
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-400">⭐</span>
                            <span className="text-yellow-400">⭐</span>
                            <span className="text-yellow-400">⭐</span>
                          </div>
                        )}
                      </div>
                      
                      <h3 className={`text-2xl md:text-3xl font-bold mb-4 ${
                        milestone.highlight ? 'text-yellow-400' : 'text-white'
                      }`}>
                        {milestone.title}
                      </h3>
                      
                      <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                        {milestone.desc}
                      </p>

                      {milestone.highlight && (
                        <div className="flex items-center gap-2 text-yellow-400 font-semibold">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                          <span>Major Achievement</span>
                        </div>
                      )}
                    </div>

                    {/* Images */}
                    <div className="order-1 lg:order-2">
                      <div className="relative">
                        {milestone.images.length === 1 ? (
                          <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
                            <Image
                              src={milestone.images[0]}
                              alt={milestone.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-4">
                            {milestone.images.slice(0, 4).map((image, imgIndex) => (
                              <div key={imgIndex} className="relative h-32 md:h-40 rounded-lg overflow-hidden">
                                <Image
                                  src={image}
                                  alt={`${milestone.title} ${imgIndex + 1}`}
                                  fill
                                  className="object-cover hover:scale-110 transition-transform duration-500"
                                  sizes="(max-width: 768px) 50vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {milestone.highlight && (
                          <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-sm font-bold animate-bounce">
                            🏆 Winner
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 glass-panel p-3 rounded-full hover:scale-110 transition-all duration-300"
            aria-label="Previous milestone"
          >
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 glass-panel p-3 rounded-full hover:scale-110 transition-all duration-300"
            aria-label="Next milestone"
          >
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {milestonesData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-primary scale-125' 
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              aria-label={`Go to milestone ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="text-center glass-panel p-6 rounded-xl">
            <div className="text-2xl md:text-3xl font-bold text-primary mb-2">1st</div>
            <div className="text-gray-400">All India Rank</div>
          </div>
          <div className="text-center glass-panel p-6 rounded-xl">
            <div className="text-2xl md:text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-gray-400">Major Competitions</div>
          </div>
          <div className="text-center glass-panel p-6 rounded-xl">
            <div className="text-2xl md:text-3xl font-bold text-primary mb-2">3</div>
            <div className="text-gray-400">Years Journey</div>
          </div>
          <div className="text-center glass-panel p-6 rounded-xl">
            <div className="text-2xl md:text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-gray-400">Team Members</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Events() {
  return <section className="py-20 bg-background"><div className="container mx-auto px-4 text-center"><h2 className="text-3xl font-bold">Major Events</h2></div></section>
}

export function TEC() {
  return <section className="py-20 bg-surface"><div className="container mx-auto px-4 text-center"><h2 className="text-3xl font-bold">The Entrepreneurship Community</h2></div></section>
}

export function Team() {
  return <section className="py-20 bg-background"><div className="container mx-auto px-4 text-center"><h2 className="text-3xl font-bold">Meet The Core Team</h2></div></section>
}

export function Leadership() {
  return <section className="py-20 bg-surface"><div className="container mx-auto px-4 text-center"><h2 className="text-3xl font-bold">Leadership</h2></div></section>
}

export function DigitalPresence() {
  return <section className="py-20 bg-background"><div className="container mx-auto px-4 text-center"><h2 className="text-3xl font-bold">Our Digital Presence</h2></div></section>
}

export function StartupRegistration() {
  return <section className="py-20 bg-surface"><div className="container mx-auto px-4 text-center"><h2 className="text-3xl font-bold">Startup Registration</h2></div></section>
}

export function Footer() {
  return <footer className="py-10 bg-background"><div className="container mx-auto px-4 text-center"><p>© 2026 E-Cell MET. All rights reserved.</p></div></footer>
}

export default Milestones
