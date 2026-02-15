'use client'

import React, { useEffect, useState, useRef } from 'react'
import '../styles/digital-presence.css'

// 📊 COUNTER VALUES - EDITABLE HERE
const STATS = [
  {
    label: 'WhatsApp Community',
    value: 250,
    link: 'https://chat.whatsapp.com/DogqWSbKKQZ4LHBKQGRVmc',
    color: 'whatsapp',
    icon: (
      <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    )
  },
  {
    label: 'Instagram Followers',
    value: 650,
    link: 'https://www.instagram.com/ecell.met/',
    color: 'instagram',
    icon: (
      <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    )
  },
  {
    label: 'LinkedIn Followers',
    value: 550,
    link: 'https://www.linkedin.com/company/ecell-met/posts/?feedView=all',
    color: 'linkedin',
    icon: (
      <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    )
  },
  {
    label: 'YouTube Subscribers',
    value: 120,
    link: 'https://www.youtube.com/@ecell_met',
    color: 'medium',
    icon: (
      <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
      </svg>
    )
  }
]

const ANNUAL_REPORTS = [
  {
    year: '2023-24',
    title: 'Annual Report',
    status: 'available',
    link: '/documents/annual-report-23-24.pdf', // Placeholder link
    color: 'primary'
  },
  {
    year: '2025-26',
    title: 'Annual Report',
    status: 'pending',
    link: null,
    color: 'gray'
  }
]

export default function DigitalPresence() {
  const [counts, setCounts] = useState(STATS.map(() => 0))
  const [isCounting, setIsCounting] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const hasAnimated = useRef(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          setIsCounting(true)

          // Staggered counter animation
          STATS.forEach((stat, index) => {
            setTimeout(() => {
              const duration = stat.value >= 1000 ? 3500 : 3000
              const steps = 60
              const increment = stat.value / steps
              let step = 0

              const timer = setInterval(() => {
                step++
                setCounts((prev) => {
                  const newCounts = [...prev]
                  newCounts[index] = Math.min(Math.ceil(step * increment), stat.value)
                  return newCounts
                })

                if (step >= steps) {
                  clearInterval(timer)
                  // Check if all counters finished
                  if (index === STATS.length - 1) {
                    setTimeout(() => setIsCounting(false), 200)
                  }
                }
              }, duration / steps)
            }, index * 100) // 100ms stagger between each card
          })
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="digital-presence" className="digital-presence-section" ref={sectionRef}>
      <div className="container">
        <div className="digital-presence-header">
          <h2 className="digital-presence-title">
            Our <span className="text-primary">Digital Presence</span>
          </h2>
          <div className="digital-presence-underline"></div>
        </div>

        <div className="digital-stats-grid">
          {STATS.map((stat, index) => {
            const CardWrapper = stat.link ? 'a' : 'div'
            const cardProps = stat.link
              ? {
                href: stat.link,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: `stat-card stat-card-${stat.color}`
              }
              : {
                onClick: scrollToTop,
                className: `stat-card stat-card-${stat.color}`,
                style: { cursor: 'pointer' }
              }

            return (
              <CardWrapper key={index} {...cardProps}>
                <div className={`stat-icon-wrapper stat-icon-${stat.color}`}>
                  <div className="stat-icon">{stat.icon}</div>
                </div>
                <div className={`stat-number ${isCounting ? 'pulse' : ''}`}>
                  {counts[index].toLocaleString()}
                  {counts[index] > 0 && '+'}
                </div>
                <div className="stat-label">{stat.label}</div>
              </CardWrapper>
            )
          })}
        </div>


        {/* Annual Reports Section */}
        <div className="annual-reports-container">
          <div className="digital-presence-header" style={{ marginBottom: '3rem' }}>
            <h3 className="digital-presence-title" style={{ fontSize: '2.5rem' }}>
              Annual <span className="text-primary">Reports</span>
            </h3>
            <div className="digital-presence-underline"></div>
          </div>
          <div className="reports-grid">
            {ANNUAL_REPORTS.map((report, index) => (
              <div
                key={index}
                className={`report-card ${report.status === 'pending' ? 'report-pending' : ''}`}
                onClick={() => report.status === 'available' && report.link ? window.open(report.link, '_blank') : null}
              >
                <div className="report-icon">
                  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="report-details">
                  <span className="report-year">{report.year}</span>
                  <span className="report-name">{report.title}</span>
                </div>
                <div className="report-action">
                  {report.status === 'available' ? (
                    <span className="download-btn">
                      Download
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </span>
                  ) : (
                    <span className="pending-badge">Coming Soon</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
