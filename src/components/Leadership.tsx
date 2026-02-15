'use client'

import React, { useEffect } from 'react'
import NextImage from 'next/image'
import '../styles/leadership.css'

export default function Leadership() {
  useEffect(() => {
    // Scroll-triggered reveal for mobile Leadership cards
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('card-revealed')
        } else {
          entry.target.classList.remove('card-revealed')
        }
      })
    }, {
      threshold: 0.4, // Higher threshold for PC cards (40% visible)
      rootMargin: '0px'
    })

    // Attach to leadership and faculty cards (skip Principal - first card)
    setTimeout(() => {
      const leadershipCards = document.querySelectorAll('.leadership-panel')
      const facultyCards = document.querySelectorAll('.faculty-advisor-testimonial-card')

      // Skip the first leadership card (Principal)
      leadershipCards.forEach((card) => {
        revealObserver.observe(card)
      })

      facultyCards.forEach(card => revealObserver.observe(card))
    }, 200)

    return () => {
      revealObserver.disconnect()
    }
  }, [])

  return (
    <>
      {/* Leadership & Guidance Section - Split Panel Layout */}
      <section id="leadership" className="leadership-section">
        {/* Section Heading */}
        <div className="container">
          <div className="leadership-heading-wrapper">
            <h2 className="leadership-title">Leadership</h2>
            <div className="leadership-underline"></div>
            <p className="leadership-subtitle">The visionaries guiding E-Cell MET</p>
          </div>
        </div>

        <div className="leadership-panels">
          {/* Principal Panel */}
          <div className="leadership-panel">
            <div className="panel-bg-image">
              <NextImage
                src="/assets/blank img.jpg"
                alt="Principal"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3 className="panel-label">PRINCIPAL</h3>
              <div className="panel-details">
                <h4 className="leader-full-name">Dr. Rajendra Narkhede</h4>
                <p className="leader-position">Principal, MET Institute of Technology</p>
                <p className="leader-description">"Fostering innovation and academic excellence, guiding students toward entrepreneurial success."</p>
                <p className="leader-tagline">Leading with vision · Inspiring tomorrow's entrepreneurs</p>
              </div>
            </div>
          </div>

          {/* Trustee Panel */}
          <div className="leadership-panel">
            <div className="panel-bg-image">
              <NextImage
                src="/assets/Shefhali mam(1).jpeg"
                alt="Trustee"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3 className="panel-label">TRUSTEE</h3>
              <div className="panel-details">
                <h4 className="leader-full-name">Dr. Shaifali Bhujbal</h4>
                <p className="leader-position">Trustee, MET Group</p>
                <p className="leader-description">"Empowering the next generation through strategic vision and unwavering support."</p>
              </div>
            </div>
          </div>

          {/* External Mentor Panel */}
          <div className="leadership-panel">
            <div className="panel-bg-image">
              <NextImage
                src="/assets/Deepak sir.jpg"
                alt="External Mentor"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3 className="panel-label">EXTERNAL MENTOR</h3>
              <div className="panel-details">
                <h4 className="leader-full-name">Prof. Deepak Vartak</h4>
                <p className="leader-position">Industry Expert</p>
                <p className="leader-description">"Bringing real-world insights to nurture bold ideas into sustainable ventures."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Advisor Section */}
      <section className="faculty-advisor-section section-common" style={{ background: '#0a0a0a' }}>
        <div className="container">
          <div className="faculty-advisor-card-wrapper">
            <div className="faculty-advisor-testimonial-card">
              <div className="faculty-advisor-image-container">
                <NextImage src="/assets/Pathak sir .jpeg" alt="Prof. Umesh Pathak" className="faculty-advisor-profile" width={150} height={150} style={{ objectFit: 'cover' }} />
              </div>
              <div
                className="faculty-advisor-content"
                style={{ '--avatar-url': `url('/assets/Pathak sir .jpeg')` } as React.CSSProperties}
              >
                <h3 className="faculty-advisor-name">Dr. Umesh Pathak</h3>
                <p className="faculty-advisor-designation">Faculty Coordinator</p>
                <p className="faculty-advisor-quote">Supporting and nurturing student entrepreneurs with academic wisdom, practical guidance, and a commitment to transforming innovative ideas into impactful ventures that shape the future.</p>
                <div className="faculty-advisor-socials">
                  <a href="#" className="social-icon" title="LinkedIn">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                  </a>
                  <a href="mailto:umesh.pathak@met.edu" className="social-icon" title="Mail">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </a>
                  <a href="tel:+91" className="social-icon" title="Call">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* New Card: Nayan Sir */}
            <div className="faculty-advisor-testimonial-card">
              <div className="faculty-advisor-image-container">
                <NextImage src="/assets/nayansir.jpeg" alt="Prof. Nayan" className="faculty-advisor-profile" width={150} height={150} style={{ objectFit: 'cover' }} />
              </div>
              <div
                className="faculty-advisor-content"
                style={{ '--avatar-url': `url('/assets/nayansir.jpeg')` } as React.CSSProperties}
              >
                <h3 className="faculty-advisor-name">Prof. Nayan Sanap</h3>
                <p className="faculty-advisor-designation">Faculty Coordinator</p>
                <p className="faculty-advisor-quote">Guiding students to explore new horizons, fostering a culture of innovation, and building a strong foundation for future leaders.</p>
                <div className="faculty-advisor-socials">
                  <a href="#" className="social-icon" title="LinkedIn">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                  </a>
                  <a href="mailto:nayan.g@met.edu" className="social-icon" title="Mail">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </a>
                  <a href="tel:+91" className="social-icon" title="Call">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
