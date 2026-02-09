'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import Footer from '@/components/Footer'
import TeamBackground from '@/components/TeamBackground'

interface Startup {
    _id: string;
    startupName: string;
    name: string;
    domain: string;
    stage: string;
    idea: string;
    website?: string;
    images: string[];
    createdAt: string;
}

export default function StartupDetailPage() {
    const params = useParams()
    const router = useRouter()
    const [startup, setStartup] = useState<Startup | null>(null)
    const [loading, setLoading] = useState(true)
    const [mainImageIndex, setMainImageIndex] = useState(0)
    const [isExpanded, setIsExpanded] = useState(false)

    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStartup = async () => {
            try {
                const response = await fetch('/api/startup')
                if (!response.ok) throw new Error('Failed to fetch');
                const data = await response.json()
                if (Array.isArray(data)) {
                    const found = data.find((s: Startup) => s._id === params.id)
                    if (found) {
                        setStartup(found)
                    } else {
                        // If not found, we don't treat it as an error here, but let the !startup check handle it below.
                    }
                } else {
                    setError('Received invalid data format.');
                }
            } catch (error) {
                console.error('Error fetching startup details:', error)
                setError('Failed to load startup details. Please try again later.');
            } finally {
                setLoading(false)
            }
        }

        if (params.id) {
            fetchStartup()
        }
    }, [params.id])

    // Automatic image loop
    useEffect(() => {
        if (!startup || !startup.images || startup.images.length <= 1) return;

        const interval = setInterval(() => {
            setMainImageIndex((prev) => (prev + 1) % startup.images.length);
        }, 2000);

        return () => clearInterval(interval);
    }, [startup]);

    if (loading) {
        return (
            <main className="min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center pt-navbar">
                <div className="w-12 h-12 border-4 border-[#FF1744]/20 border-t-[#FF1744] rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(255,23,68,0.3)]"></div>
                <p className="text-[#FF1744] font-medium animate-pulse tracking-wide uppercase text-sm">Loading Details...</p>
            </main>
        )
    }

    if (error) {
        return (
            <main className="min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center pt-navbar px-4 text-center">
                <div className="inline-block p-4 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
                    <svg width="32" height="32" fill="none" stroke="#FF1744" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h1 className="text-2xl font-bold mb-2">Error Loading Startup</h1>
                <p className="text-gray-400 mb-6 max-w-md">{error}</p>
                <button
                    onClick={() => router.push('/view-startups')}
                    className="px-6 py-2 bg-[#FF1744] hover:bg-[#D50000] text-white rounded-full font-bold transition-colors"
                >
                    Back to Startups
                </button>
            </main>
        )
    }

    if (!startup) {
        return (
            <main className="min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center pt-navbar">
                <h1 className="text-4xl font-bold mb-4">Startup Not Found</h1>
                <button
                    onClick={() => router.push('/view-startups')}
                    className="px-6 py-2 bg-[#FF1744] rounded-full font-bold"
                >
                    Back to Startups
                </button>
            </main>
        )
    }

    const mainImage = startup.images[mainImageIndex];
    const MAX_CHARS = 400;
    const needsTruncate = startup.idea && startup.idea.length > MAX_CHARS;
    const displayText = isExpanded || !needsTruncate
        ? startup.idea
        : startup.idea.substring(0, MAX_CHARS) + '...';

    return (
        <main className="min-h-screen bg-[#121212] text-white font-['Plus_Jakarta_Sans',sans-serif] pt-navbar relative overflow-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none opacity-50">
                <TeamBackground />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Additional mobile spacing */}
                <div className="h-4 md:h-8 w-full"></div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-5xl mx-auto"
                >
                    {/* Breadcrumbs / Back button */}
                    <button
                        onClick={() => router.push('/view-startups')}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 md:mb-8 group"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="group-hover:-translate-x-1 transition-transform">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                        Back to All Startups
                    </button>

                    <div className="block flow-root">
                        {/* Left Column: Images (Floated on LG) */}
                        {startup.images && startup.images.length > 0 && (
                            <div className="lg:float-left lg:w-[45%] lg:mr-12 mb-8 lg:mb-4 space-y-6">
                                <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />

                                    <AnimatePresence mode="wait">
                                        <motion.img
                                            key={mainImageIndex}
                                            src={mainImage}
                                            alt={startup.startupName}
                                            initial={{ opacity: 0, scale: 1.1 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.5 }}
                                            className="w-full h-full object-cover"
                                        />
                                    </AnimatePresence>
                                </div>

                                {startup.images.length > 1 && (
                                    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                        {startup.images.map((img, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setMainImageIndex(idx)}
                                                className={`relative w-24 h-16 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${mainImageIndex === idx ? 'border-[#FF1744] scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                            >
                                                <img src={img} alt="" className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Right Content: Details (Flows around) */}
                        <div className={!startup.images || startup.images.length === 0 ? 'text-center max-w-4xl mx-auto' : ''}>
                            <div className="mb-8">
                                <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-[#FF1744] uppercase bg-[#FF1744]/10 border border-[#FF1744]/20 rounded-full w-fit">
                                    {startup.stage.replace('_', ' ')}
                                </span>

                                <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                                    {startup.startupName}
                                </h1>

                                <p className="text-[#FF1744] text-xl font-semibold uppercase tracking-wider">
                                    {startup.domain}
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div>
                                    <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-2">Founder</p>
                                    <p className="text-2xl text-white font-medium">{startup.name}</p>
                                </div>

                                <div>
                                    <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-2">Full Pitch / Vision</p>
                                    <p className="text-gray-300 text-base md:text-lg leading-relaxed whitespace-pre-wrap">
                                        {displayText}
                                    </p>
                                    {needsTruncate && (
                                        <button
                                            onClick={() => setIsExpanded(!isExpanded)}
                                            className="inline-flex items-center gap-1 mt-3 text-[#FF1744] hover:text-[#D50000] font-semibold text-sm transition-colors group"
                                        >
                                            {isExpanded ? 'Show Less' : 'Read More'}
                                            <svg
                                                width="16"
                                                height="16"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                            </svg>
                                        </button>
                                    )}
                                </div>

                                {startup.website && (
                                    <div className="clear-both pt-4">
                                        <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-2">Official Website</p>
                                        <a
                                            href={startup.website.startsWith('http') ? startup.website : `https://${startup.website}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-[#FF1744] hover:text-[#D50000] font-bold text-lg transition-colors group"
                                        >
                                            {startup.website}
                                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                                            </svg>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Force Bottom Spacing */}
                <div style={{ height: '100px' }} className="w-full"></div>
            </div>

            <Footer />
        </main>
    )
}
