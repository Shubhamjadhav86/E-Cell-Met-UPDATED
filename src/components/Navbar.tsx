'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <div className="glass-panel px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image 
                src="/assets/ecell-png.png" 
                alt="E-Cell MET" 
                fill
                className="object-contain"
              />
            </div>
            <div className="text-xl font-bold tracking-tight">
              ECell <span className="text-primary">MET</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#home" className="nav-link">Home</Link>
            <Link href="#events" className="nav-link">Events</Link>
            <Link href="/tec" className="nav-link">TEC</Link>
            <Link href="#startup-registration" className="nav-link">Startup Registration</Link>
            <Link href="#team" className="nav-link">Team</Link>
            <Link href="#contact" className="nav-link">Contact</Link>
          </div>

          {/* CTA Button */}
          <Link 
            href="https://www.whatsapp.com/channel/0029VaE4pti6LwHuWQ1v4W2S" 
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex btn-primary"
          >
            Join Community
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="hamburger-icon">
              <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 mt-2 glass-panel p-4">
          <div className="flex flex-col gap-4">
            <Link href="#home" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link href="#events" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Events
            </Link>
            <Link href="/tec" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              TEC
            </Link>
            <Link href="#startup-registration" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Startup Registration
            </Link>
            <Link href="#team" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Team
            </Link>
            <Link href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            <Link 
              href="https://www.whatsapp.com/channel/0029VaE4pti6LwHuWQ1v4W2S" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center"
            >
              Join Community
            </Link>
          </div>
        </div>
      )}

      <style jsx>{`
        .nav-link {
          position: relative;
          padding: 8px 16px;
          color: white;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .nav-link:hover {
          color: var(--primary-color);
        }

        .hamburger-icon {
          width: 24px;
          height: 20px;
          position: relative;
          cursor: pointer;
        }

        .hamburger-line,
        .hamburger-line::before,
        .hamburger-line::after {
          content: '';
          display: block;
          height: 2px;
          width: 100%;
          background: white;
          transition: all 0.3s ease;
          position: absolute;
        }

        .hamburger-line::before {
          top: -8px;
        }

        .hamburger-line::after {
          bottom: -8px;
        }

        .hamburger-line.active {
          background: transparent;
        }

        .hamburger-line.active::before {
          transform: rotate(45deg);
          top: 0;
        }

        .hamburger-line.active::after {
          transform: rotate(-45deg);
          bottom: 0;
        }
      `}</style>
    </nav>
  )
}
