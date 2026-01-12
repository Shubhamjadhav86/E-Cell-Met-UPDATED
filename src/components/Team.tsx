'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import '../styles/team.css'
import '../styles/team-button.css'


// 2025-26 Team Data (Current Team)
export const TEAM_2025 = [
  {
    name: 'Vidhi Belani',
    role: 'President',
    email: 'vidhib.btech_iot@met.bkc.edu',
    linkedin: 'https://www.linkedin.com/in/vidhi-belani-b89a85323/',
    image: '/assets/Vidhi.jpeg'
  },
  {
    name: 'Roshan Bhagat',
    role: 'Vice President',
    email: 'roshanbhagatbusiness2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/roshanbhagat2005/',
    image: '/assets/Roshan dada.jpeg'
  },

  {
    name: 'Rutuja Gawali',
    role: 'General Secretary',
    email: 'gavalirutuja2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/rutujagavali/',
    image: '/assets/Rutuja.jpeg'
  },

  {
    name: 'Shubham Jadhav',
    role: 'Tech Team',
    email: 'shubhamja9863@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shubham-jadhav-b209a6307/',
    image: '/assets/Shubham.png'
  },
  {
    name: 'Yash Patil',
    role: 'Design Team',
    email: 'yashpatil76317@gmail.com',
    linkedin: 'https://www.linkedin.com/in/yash-patil-4a4aa329a',
    image: '/assets/yash.jpeg'
  },
  {
    name: 'Kavita Boradee',
    role: 'Event Team',
    email: 'kavitaboradee@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kavita-borade',
    image: '/assets/kavita.jpg'
  },

  {
    name: 'Rohan Patil',
    role: 'Marketing Team',
    email: 'rohanp.btech_iot@blc.met.edu',
    linkedin: 'https://www.linkedin.com/in/rohansaschinpatil',
    image: '/assets/Rohan Patil.jpeg'
  },
  {
    name: 'Vaishnavi Kumavat',
    role: 'Outreach Team',
    email: 'vnkumavat05@gmail.com',
    linkedin: 'https://www.linkedin.com/in/vaishnavi-kumavat-459228253',
    image: '/assets/Vaishnavi.jpg'
  },
  {
    name: 'Kapil Jadhav',
    role: 'Media Team',
    email: 'kapiljadhav1008@gmail.com',
    linkedin: 'https://in.linkedin.com/in/kapil-jadhav-b9589b3a2',
    image: '/assets/Kapil dada.jpeg'
  },
  {
    name: 'Bhushan Bhusare',
    role: 'Operations Team',
    email: 'bbhusarephotos73@gmail.com',
    linkedin: 'https://www.linkedin.com/in/bhushan-bhusare-581972318',
    image: '/assets/Bhushan.jpeg'
  }
];

// Seed Team Data (Pre-2021-22)
export const TEAM_SEED = [
  {
    name: 'Siddhart Perkar',
    role: 'President',
    email: 'siddharbtech_iot@blc.met.edu',
    linkedin: 'https://www.linkedin.com/in/siddharth-perkar/',
    image: '/assets/seed team/Sidhhart P.png'
  },
  {
    name: 'Shyam Nair',
    role: 'Vice President',
    email: 'shyambtech_iot@blc.met.edu',
    linkedin: 'https://linkedin.com/in/shyam-nair-410192292',
    image: '/assets/seed team/Shyam VP.png'
  },
  {
    name: 'Samarth Kuar',
    role: 'Secretary',
    email: 'samarthkuar2005@gmail.com',
    linkedin: 'https://linkedin.com/in/samarth-kuwar-96993422b',
    image: '/assets/seed team/Samarth secretory.png'
  },
  {
    name: 'Tanmay Hirodkar',
    role: 'Treasurer',
    email: 'tanmayhirodkar@gmail.com',
    linkedin: 'https://linkedin.com/in/hirodkar',
    image: '/assets/seed team/Tanmay T.png'
  },
  {
    name: 'Hitesh Patil',
    role: 'Operation Team',
    email: 'hiteshp.btech_iot@blc.met.edu',
    linkedin: 'https://linkedin.com/in/hiteshpatil26A',
    image: '/assets/seed team/Hitesh O.png'
  },
  {
    name: 'Abhishek Pawar',
    role: 'Marketing Team',
    email: 'abhishekpawar2005@gmail.com',
    linkedin: 'https://linkedin.com/in/pawar-abhishek17',
    image: '/assets/seed team/Abhishek M.png'
  },
  {
    name: 'Snehal Deshmukh',
    role: 'Events Team',
    email: 'snehaldeshmukh2005@gmail.com',
    linkedin: 'https://linkedin.com/in/snehal-deshmukh-aa5666275',
    image: '/assets/seed team/Snehal E.png'
  },
  {
    name: 'Aditya Sonje',
    role: 'Design Team',
    email: 'adityasonje2005@gmail.com',
    linkedin: 'https://linkedin.com/in/aditya-sonje',
    image: '/assets/seed team/Aditya D.png'
  }
];

// 2021-22 Team Data
export const TEAM_2021 = [
  {
    name: 'Abhishek Pawar',
    role: 'President',
    email: 'abhishekpawar2005@gmail.com',
    linkedin: 'https://linkedin.com/in/pawar-abhishek17',
    image: '/assets/Abhishek dada.jpeg'
  },
  {
    name: 'Tanmay Hirodkar',
    role: 'Vice President',
    email: 'tanmayhirodkar@gmail.com',
    linkedin: 'https://linkedin.com/in/hirodkar',
    image: '/assets/tanmay.jpg'
  },
  {
    name: 'Aditya Sonje',
    role: 'General Secretary',
    email: 'aditysonje2006@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aditya-sonje/',
    image: '/assets/sonje.jpg'
  },
  {
    name: 'Darshan Mali',
    role: 'Treasurer',
    email: 'darshanmali2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/darshan-mali-6a740728b/',
    image: '/assets/darshan.jpg'
  },
  {
    name: 'Samarth Kuar',
    role: 'Operations Head',
    email: 'samarthkuar2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/samarth-kuwar-96993422b',
    image: '/assets/samarth.jpeg'
  },
  {
    name: 'Ashwin Shinde',
    role: 'Design Head',
    email: 'ashwinshinde2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ashwin-shinde-00541b329',
    image: '/assets/ashwin.jpg'
  },
  {
    name: 'Siddharth Perkar',
    role: 'Marketing Head',
    email: 'siddharthperkar2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/siddharth-perkar-15a4a8244/',
    image: '/assets/siddharth.png'
  },
  {
    name: 'Vidhi Belani',
    role: 'Event Head',
    email: 'vidhibelani2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/vidhi-belani-b89a85323/',
    image: '/assets/Vidhi.jpeg'
  }
];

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

  const getTeamData = () => {
    switch (activeYear) {
      case 'elite': return TEAM_2021;
      case 'legacy': return TEAM_2025;
      case 'seed': return TEAM_SEED;
      default: return TEAM_SEED;
    }
  }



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
              <div key={index} style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${imgSrc})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: currentImageIndex === index ? 1 : 0,
                transition: 'opacity 0.8s ease-in-out',
                zIndex: currentImageIndex === index ? 1 : 0
              }}>
              </div>
            ))}

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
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
