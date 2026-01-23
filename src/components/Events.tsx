'use client'

import React from 'react'
import '../styles/events.css'

export default function Events() {
  return (
    <section id="events" className="py-20 bg-[#121212]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-[#FF1744] uppercase bg-[#FF1744]/10 border border-[#FF1744]/20 rounded-full">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#FF1744]">Events</span>
          </h2>
          <div className="w-20 h-1 bg-[#FF1744] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 text-lg mb-8">
            E-Cell MET organizes various events throughout the year to foster entrepreneurship,
            innovation, and learning. From workshops and bootcamps to pitch competitions and networking sessions,
            we provide opportunities for aspiring entrepreneurs to grow and connect.
          </p>

          <div className="inline-block px-6 py-3 bg-[#FF1744]/10 border border-[#FF1744]/20 rounded-lg">
            <p className="text-gray-300">
              🚀 <span className="font-semibold text-white">Events content coming soon!</span> Stay tuned for updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
