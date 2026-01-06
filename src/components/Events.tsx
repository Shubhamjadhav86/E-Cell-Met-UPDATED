'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

// Import events data
const eventsData = [
  {
    id: "1",
    title: "NATIONAL ENTREPRENEURSHIP CHALLENGE: ACHIEVEMENT REPORT",
    date: "February 09, 2024",
    headline: "AIR-05 Achievement at IIT Bombay E-Summit '24",
    tagline: "Innovate • Build • Lead",
    detailPageLink: "events/event-1.html",
    images: ["/MajarIMG/NEC2024/1.jpeg", "/MajarIMG/NEC2024/2.jpeg", "/MajarIMG/NEC2024/3.jpeg"]
  },
  {
    id: "2",
    title: "EUREKA! 2024",
    date: "September 30, 2024",
    headline: "Zonal Business Model Competition",
    tagline: "Innovate • Build • Lead",
    detailPageLink: "events/event-2.html",
    images: ["/MajarIMG/Eureka2024/1.jpeg", "/MajarIMG/Eureka2024/2.jpeg", "/MajarIMG/Eureka2024/3.jpeg"]
  },
  {
    id: "3",
    title: "IIC IPL MOCK AUCTION",
    date: "December 01, 2024",
    headline: "IPL Mock Auction: A Simulation in Strategic Resource Allocation",
    tagline: "Innovate • Build • Lead",
    detailPageLink: "events/event-3.html",
    images: ["/MajarIMG/IICIPL/1.png", "/MajarIMG/IICIPL/2.png", "/MajarIMG/IICIPL/3.png"]
  },
  {
    id: "4",
    title: "MET ILLUMINATE WORKSHOP",
    date: "February 27, 2023",
    headline: "MET Illuminate Entrepreneurship Workshop",
    tagline: "Innovate • Build • Lead",
    detailPageLink: "events/event-4.html",
    images: ["/MajarIMG/IILUMINATION2023/1.jpeg", "/MajarIMG/IILUMINATION2023/2.jpeg", "/MajarIMG/IILUMINATION2023/3.jpeg"]
  },
  {
    id: "5",
    title: "Western Entrepreneurship Challenge (WEC) 2025",
    date: "27–28, 2025",
    headline: "1st Runner-Up position at WEC 2025",
    tagline: "Innovate • Build • Lead",
    detailPageLink: "events/event-5.html",
    images: ["/MajarIMG/WEC2025/1.jpeg", "/MajarIMG/WEC2025/2.jpeg", "/MajarIMG/WEC2025/3.jpeg"]
  },
  {
    id: "6",
    title: "IPL Mock Auction 2.0",
    date: "November 22, 2025",
    headline: "Strategic Resource Allocation Simulation",
    tagline: "Innovate • Build • Lead",
    detailPageLink: "events/event-6.html",
    images: ["/MajarIMG/IPL2025/1.png", "/MajarIMG/IPL2025/2.png", "/MajarIMG/IPL2025/3.png"]
  }
]

export default function Events() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true)
          }
        })
      },
      { threshold: 0.1 }
    )

    const currentRef = trackRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return (
    <section id="events" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Major Events <span className="text-gray-400">2024-25</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Events Diagonal Infinite Loop */}
        <div className="events-loop-wrapper overflow-hidden">
          <div className="events-diagonal-wrapper" ref={trackRef}>
            <div className={`events-track flex gap-8 ${isInView ? 'animate-scroll' : ''}`}>
              {/* Duplicate events for infinite scroll effect */}
              {[...eventsData, ...eventsData].map((event, index) => (
                <div
                  key={`${event.id}-${index}`}
                  className="event-card glass-panel flex-shrink-0 w-80 h-96 rounded-xl overflow-hidden group hover:scale-105 transition-all duration-300"
                >
                  {/* Event Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={event.images[0]}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>

                  {/* Event Content */}
                  <div className="p-6 flex flex-col justify-between h-48">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                          {event.date}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {event.headline}
                      </h3>
                      <p className="text-gray-400 text-sm line-clamp-2">
                        {event.tagline}
                      </p>
                    </div>

                    {/* View More Button */}
                    <button className="event-view-btn text-primary font-bold text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View More →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .events-loop-wrapper {
          mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
        }

        .events-track {
          animation: scroll 30s linear infinite;
        }

        .events-track:hover {
          animation-play-state: paused;
        }

        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  )
}
