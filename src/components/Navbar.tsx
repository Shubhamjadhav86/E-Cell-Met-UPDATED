'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, Home, Calendar, Rocket, Users, Phone, LayoutGrid, ArrowRight
} from 'lucide-react'

export default function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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

  const handleScrollToInfo = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    if (href === '/' && pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsMenuOpen(false);
    } else if (href.startsWith('/#')) {
      setIsMenuOpen(false);
    } else {
      setIsMenuOpen(false);
    }
  }, [pathname]);

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/#events', label: 'Events', icon: Calendar },
    { href: '/view-startups', label: 'Startups', icon: Rocket },
    { href: '/#startup-registration', label: 'Register Startup', icon: LayoutGrid },
    { href: '/#team', label: 'Team', icon: Users },
    { href: '/#contact', label: 'Contact', icon: Phone },
  ]

  return (
    <>
      {/* Desktop Navbar (Original Pill Design) */}
      <nav className="nav-wrapper !hidden md:!flex">
        <div className="nav-card glass-panel">
          <Link href="/" className="flex items-center gap-3 group" onClick={(e) => handleScrollToInfo(e, '/')}>
            <NextImage
              src="/assets/ecell_logo.png"
              alt="E-Cell MET"
              className="nav-logo"
              width={40}
              height={40}
              priority
            />
            <div className="text-xl font-bold tracking-tight text-white">
              ECell <span className="text-red-500">MET</span>
            </div>
          </Link>

          <div className="nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleScrollToInfo(e, link.href)}
              >
                {link.label}
                <span></span>
              </Link>
            ))}
          </div>

          <Link
            href="https://www.whatsapp.com/channel/0029VaE4pti6LwHuWQ1v4W2S"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-join"
          >
            Join Community
          </Link>
        </div>
      </nav>

      {/* Mobile Navbar (Fixed Full Width) */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 bg-[#121212]/90 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between px-4 py-4 w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 md:flex" onClick={(e) => handleScrollToInfo(e, '/')}>
            <div className="relative w-10 h-10">
              <NextImage
                src="/assets/ecell_logo.png"
                alt="E-Cell MET"
                fill
                className="object-contain drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]"
                priority
              />
            </div>
            <div className="text-xl font-bold tracking-tight text-white">
              ECell <span className="text-red-500">MET</span>
            </div>
          </Link>

          {/* Hamburger (Relative in Flex Flow) */}
          <button
            className="p-2 text-white hover:text-red-500 transition-colors bg-white/10 rounded-full backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="fixed inset-0 z-[99] bg-[#050505] md:hidden flex flex-col pt-24 pb-8 px-6 overflow-y-auto"
          >
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Links Container */}
            <div className="flex flex-col gap-2 relative z-10 overflow-y-auto custom-scrollbar flex-1">
              {navLinks.map((link, i) => {
                const Icon = link.icon
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleScrollToInfo(e, link.href)}
                      className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all active:scale-98 group"
                    >
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-red-500 group-hover:bg-red-500/10 transition-all">
                        <Icon size={20} />
                      </div>
                      <span className="text-lg font-medium text-gray-200 group-hover:text-white">
                        {link.label}
                      </span>
                      <ArrowRight className="ml-auto text-gray-600 group-hover:text-white/50 transition-colors" size={18} />
                    </Link>
                  </motion.div>
                )
              })}
            </div>

            {/* Footer Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 pt-6 border-t border-white/10 relative z-10"
            >
              <Link
                href="https://www.whatsapp.com/channel/0029VaE4pti6LwHuWQ1v4W2S"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-600/20 active:scale-95 transition-all"
              >
                <span>Join Community</span>
                <ArrowRight size={18} />
              </Link>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
