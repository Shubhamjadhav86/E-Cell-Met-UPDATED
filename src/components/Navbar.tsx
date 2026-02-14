'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import { usePathname } from 'next/navigation'


export default function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Lock scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const handleScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    // Only handle smooth scroll for home link when already on home page
    if (href === '/' && pathname === '/') {
      e.preventDefault();
      const homeSection = document.getElementById('home');
      if (homeSection) {
        homeSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setIsMenuOpen(false);
    } else if (href.startsWith('/#')) {
      // Handle other hash links if needed, but Next.js usually handles them. 
      // We can add smooth scroll for them too if desired, but user specifically asked for Home.
      setIsMenuOpen(false);
    }
    else {
      setIsMenuOpen(false);
    }
  }, [pathname]);

  return (
    <>
      <nav className="nav-wrapper">
        <div className="nav-card glass-panel">
          <div className="flex items-center gap-3">
            <NextImage src="/assets/ecell png.png" alt="E-Cell MET" className="nav-logo" width={40} height={40} priority />
            <div className="text-xl font-bold tracking-tight">
              ECell <span className="text-primary">MET</span>
            </div>
          </div>

          <div className="nav-links md-flex hidden-mobile">
            <Link href="/" onClick={(e) => handleScroll(e, '/')}>Home <span></span></Link>
            <Link href="/#events" onClick={(e) => handleScroll(e, '/#events')}>Events <span></span></Link>
            <Link href="/view-startups">Startups <span></span></Link>
            <Link href="/#startup-registration">Startup Registration <span></span></Link>
            <Link href="/#team">Team <span></span></Link>
            <Link href="/#contact">Contact <span></span></Link>
          </div>

          <Link
            href="https://www.whatsapp.com/channel/0029VaE4pti6LwHuWQ1v4W2S"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-join md-flex hidden-mobile"
          >
            Join Community
          </Link>

          <button
            className={`hamburger-btn md-hidden ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            <div className="hamburger-icon">
              <span className="hamburger-line"></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? 'active' : ''}`} aria-hidden={!isMenuOpen}>
        <div className="mobile-menu-content">
          <button
            className="mobile-close-btn"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <Link href="/" className="mobile-nav-link" onClick={(e) => handleScroll(e, '/')}>Home</Link>
          <Link href="/#events" className="mobile-nav-link" onClick={(e) => handleScroll(e, '/#events')}>Events</Link>
          <Link href="/view-startups" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Startups</Link>
          <Link href="/#startup-registration" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Startup Registration</Link>
          <Link href="/#team" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Team</Link>
          <Link href="/#contact" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>

          <Link
            href="https://www.whatsapp.com/channel/0029VaE4pti6LwHuWQ1v4W2S"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-join"
            style={{ alignSelf: 'flex-start', marginTop: '1rem' }}
          >
            Join Community
          </Link>
        </div>
      </div>
    </>
  )
}
