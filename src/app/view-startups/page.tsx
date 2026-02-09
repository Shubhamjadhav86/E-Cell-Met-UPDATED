'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '@/components/Footer'
import { useRouter } from 'next/navigation'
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

const StartupCard = ({ startup, index }: { startup: Startup; index: number }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const router = useRouter();

    useEffect(() => {
        if (!startup.images || startup.images.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % startup.images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [startup.images]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            onClick={() => router.push(`/startups/${startup._id}`)}
            className="group relative bg-[#0F0F0F] border border-white/5 rounded-[2rem] hover:border-[#FF1744]/40 transition-all duration-500 backdrop-blur-xl overflow-hidden flex flex-col cursor-pointer shadow-2xl"
            style={{
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            }}
        >
            {/* --- INTERNAL THEME ELEMENTS --- */}
            {/* Subtle Dot Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

            {/* Background Glows */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#FF1744]/10 blur-[60px] rounded-full group-hover:bg-[#FF1744]/20 transition-all duration-700" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#FF1744]/5 blur-[60px] rounded-full group-hover:bg-[#FF1744]/15 transition-all duration-700" />

            {/* --- TOP IMAGE SECTION --- */}
            <div className="relative h-48 md:h-56 w-full overflow-hidden bg-[#151515]">
                <AnimatePresence mode="wait">
                    {startup.images && startup.images.length > 0 ? (
                        <motion.img
                            key={`${startup._id}-${currentImageIndex}`}
                            src={startup.images[currentImageIndex]}
                            alt={startup.startupName}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A]">
                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-3">
                                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="opacity-20 text-white">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">E-Cell Venture</span>
                        </div>
                    )}
                </AnimatePresence>

                {/* Glassy Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-90" />

                {/* Stage Badge - Floating at top left */}
                <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1.5 text-[10px] font-black bg-black/60 backdrop-blur-md text-[#FF1744] border border-[#FF1744]/30 rounded-full uppercase tracking-widest shadow-lg">
                        {startup.stage.replace('_', ' ')}
                    </span>
                </div>

                {/* Image Indicator Dots */}
                {startup.images && startup.images.length > 1 && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-20">
                        {startup.images.map((_, i) => (
                            <div key={i} className={`h-1 rounded-full transition-all duration-500 ${i === currentImageIndex ? 'bg-[#FF1744] w-6' : 'bg-white/20 w-2'}`} />
                        ))}
                    </div>
                )}
            </div>

            {/* --- CONTENT SECTION --- */}
            <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10">
                <div className="flex flex-col mb-4">
                    <p className="text-[#FF1744] text-[10px] font-black uppercase tracking-[0.25em] mb-1 opacity-80">{startup.domain}</p>
                    <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-[#FF1744] transition-colors tracking-tight leading-tight">
                        {startup.startupName}
                    </h3>
                </div>

                <div className="mt-auto space-y-4">
                    <div className="pt-4 border-t border-white/5">
                        <p className="text-gray-500 text-[10px] uppercase font-black tracking-[0.15em] mb-1">Founder</p>
                        <p className="text-gray-100 text-base md:text-lg font-bold group-hover:translate-x-1 transition-transform duration-300">{startup.name}</p>
                    </div>

                    <div className="flex items-center justify-between group/link">
                        <div className="h-px flex-grow bg-gradient-to-r from-red-600/20 to-transparent mr-4" />
                        <span className="flex items-center gap-2 text-xs font-black text-[#FF1744] group-hover:text-white transition-all duration-300 uppercase tracking-widest whitespace-nowrap px-4 py-2 bg-red-500/5 rounded-full border border-red-500/10 group-hover:bg-red-500 group-hover:shadow-[0_0_20px_rgba(255,23,68,0.4)]">
                            Explore Story
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default function ViewStartupsPage() {
    const [startups, setStartups] = useState<Startup[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStartups = async () => {
            try {
                const response = await fetch('/api/startup')
                if (!response.ok) throw new Error('Failed to fetch');
                const data = await response.json()
                if (Array.isArray(data)) {
                    setStartups(data)
                } else {
                    console.error('Data fetched is not an array:', data)
                    setError('Received invalid data format.');
                }
            } catch (error) {
                console.error('Error fetching startups:', error)
                setError('Failed to load startups. Please try again later.');
            } finally {
                setLoading(false)
            }
        }

        fetchStartups()
    }, [])

    return (
        <main className="min-h-screen bg-[#121212] text-white font-['Plus_Jakarta_Sans',sans-serif] pt-navbar relative overflow-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
                <TeamBackground />
            </div>
            <div className="container mx-auto px-4 md:px-8 relative z-10">
                {/* Additional mobile spacing */}
                <div className="h-4 md:h-8 w-full"></div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 relative"
                >
                    <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-[#FF1744] uppercase bg-[#FF1744]/10 border border-[#FF1744]/20 rounded-full">
                        E-CELL VENTURES
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Registered <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF1744] to-[#f44336]">Startups</span>
                    </h1>
                    {/* Count Badge - Centered on mobile, top-right on desktop */}
                    {startups.length > 0 && (
                        <div className="inline-block md:absolute md:top-0 md:right-0 px-5 py-2 mb-6 md:mb-0 bg-[#FF1744]/10 border border-[#FF1744]/20 rounded-full">
                            <p className="text-[#FF1744] font-bold text-sm md:text-base">
                                <span className="text-xl md:text-2xl">{startups.length}</span> {startups.length === 1 ? 'Startup' : 'Startups'}
                            </p>
                        </div>
                    )}
                    <div className="w-24 h-1 bg-[#FF1744] mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(255,23,68,0.5)]"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Discover the innovative startups emerging from our ecosystem. From ideation to growth, explore the future of entrepreneurship.
                    </p>
                </motion.div>

                {error ? (
                    <div className="text-center py-20">
                        <div className="inline-block p-4 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
                            <svg width="24" height="24" fill="none" stroke="#FF1744" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Something went wrong</h3>
                        <p className="text-gray-400">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-6 px-6 py-2 bg-[#FF1744]/10 hover:bg-[#FF1744]/20 text-[#FF1744] rounded-lg transition-colors text-sm font-semibold"
                        >
                            Try Again
                        </button>
                    </div>
                ) : loading ? (
                    <div className="flex flex-col justify-center items-center py-20">
                        <div className="w-12 h-12 border-4 border-[#FF1744]/20 border-t-[#FF1744] rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(255,23,68,0.3)]"></div>
                        <p className="text-[#FF1744] font-medium animate-pulse tracking-wide uppercase text-sm">Loading Startups...</p>
                    </div>
                ) : startups.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20 px-4 bg-gradient-to-b from-white/5 to-transparent rounded-3xl border border-white/10 backdrop-blur-md max-w-2xl mx-auto relative overflow-hidden"
                    >
                        {/* Decorative Background Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#FF1744]/20 rounded-full blur-[100px] -z-10"></div>

                        <div className="w-20 h-20 bg-[#FF1744]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#FF1744]/20">
                            <svg width="40" height="40" fill="none" stroke="#FF1744" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-3">No Innovators Yet</h3>
                        <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto leading-relaxed">
                            The stage is set, but the actors haven't arrived. Be the first to showcase your visionary startup to the world.
                        </p>

                        <button
                            onClick={() => router.push('/#startup-registration')}
                            className="group relative px-8 py-3 bg-[#FF1744] hover:bg-[#D50000] text-white rounded-full font-bold transition-all shadow-[0_5px_15px_rgba(255,23,68,0.3)] hover:shadow-[0_8px_25px_rgba(255,23,68,0.4)] overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Register Your Startup
                                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="group-hover:translate-x-1 transition-transform">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                        </button>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-4 md:mx-0">
                        {startups.map((startup, index) => (
                            <StartupCard key={startup._id} startup={startup} index={index} />
                        ))}
                    </div>
                )}

                <div className="mt-10 mb-6 text-center">
                    <button
                        onClick={() => router.push('/')}
                        className="inline-flex items-center gap-2 group text-gray-400 hover:text-white transition-colors"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="group-hover:-translate-x-1 transition-transform">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                        Back to Home
                    </button>
                </div>

                {/* Force Bottom Spacing */}
                <div style={{ height: '80px' }} className="w-full"></div>
            </div>

            <Footer />
        </main>
    )
}
