'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Footer from '@/components/Footer'
import '../styles/common-milestone.css'
import dynamic from 'next/dynamic'
const TeamBackground = dynamic(() => import('@/components/TeamBackground'), { ssr: false })

type Stat = {
    value: string;
    label: string;
}

type MilestoneData = {
    id: string;
    year: string;
    title: string;
    description: string;
    images: string[];
    themeColor?: string;
    details?: {
        aboutHeading?: string;
        fullDescription?: string;
        highlightsHeading?: string;
        stats?: Stat[];
    };
    snapshots?: string[];
}

// Helper to remove emojis
const stripEmojis = (str: string) => {
    if (!str) return '';
    return str
        .replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

export default function MilestoneDetailView({ milestone }: { milestone: MilestoneData }) {
    const [activeImg, setActiveImg] = useState(0)

    // Auto Loop Images
    React.useEffect(() => {
        if (!milestone.images || milestone.images.length <= 1) return
        const interval = setInterval(() => {
            setActiveImg((prev) => (prev + 1) % milestone.images.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [milestone.images])

    // Helper to get RGB from Hex for the glow
    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ?
            `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` :
            '255, 23, 68';
    }

    const accentColor = milestone.themeColor || '#FF1744';
    const accentRgb = hexToRgb(accentColor);

    const cleanTitle = stripEmojis(milestone.title);
    const cleanAboutHeading = stripEmojis(milestone.details?.aboutHeading || 'About Milestone');

    // Split description into paragraphs for better readability
    const descriptionParagraphs = (milestone.details?.fullDescription || milestone.description)
        .split('\n')
        .filter(p => p.trim().length > 0);

    return (
        <div
            className="milestone-detail-wrapper relative min-h-screen bg-black text-white selection:bg-white/20"
            style={{ '--ms-accent': accentColor, '--ms-accent-rgb': accentRgb } as React.CSSProperties}
        >
            {/* Background Elements */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-80">
                <TeamBackground />
            </div>
            <div className="fixed inset-0 z-0 bg-gradient-to-b from-black/10 via-black/60 to-black pointer-events-none" />

            <div className="container relative z-10 mx-auto px-4 py-8 md:py-12 max-w-7xl">
                {/* Navigation */}
                <div className="mb-8 md:mb-12">
                    <Link
                        href="/#milestones"
                        className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 group"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span className="text-sm font-medium tracking-wide">Back to Timeline</span>
                    </Link>
                </div>

                {/* Header Section */}
                <header className="mb-12 md:mb-16">
                    <div className="inline-block px-3 py-1 mb-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
                        <span className="text-xs font-mono text-white/80 tracking-wider">
                            {milestone.year}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2">
                        {cleanTitle}
                    </h1>
                </header>

                {/* Content Layout */}
                <div className="flex flex-col gap-12">

                    {/* TOP SECTION: Gallery + Snapshots */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                        {/* LEFT: Image Gallery (Restored Original Sizing Logic) */}
                        <div className="lg:col-span-7">
                            <div className="gallery-wrapper relative z-10">
                                {/* Main Image Frame */}
                                <div className="main-frame mb-4 relative rounded-xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
                                    {/* Removed fixed aspect ratio to respect image dimensions like before, but kept max-height constraint if needed or let it flow */}
                                    <img
                                        src={milestone.images[activeImg]}
                                        alt={cleanTitle}
                                        className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                                        loading="eager"
                                        fetchPriority="high"
                                    />
                                </div>

                                {/* Thumbnails */}
                                {milestone.images.length > 1 && (
                                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                                        {milestone.images.map((img, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setActiveImg(idx)}
                                                className={`relative flex-shrink-0 h-20 w-32 rounded-lg overflow-hidden border transition-all duration-300 ${activeImg === idx
                                                    ? 'border-white/80 opacity-100 ring-2 ring-white/20'
                                                    : 'border-white/10 opacity-50 hover:opacity-80 hover:border-white/30'
                                                    }`}
                                            >
                                                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" loading="lazy" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* RIGHT: Snapshots (Key Moments) */}
                        <div className="lg:col-span-5 flex flex-col justify-center">
                            {milestone.snapshots && milestone.snapshots.length > 0 ? (
                                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-[var(--ms-accent)] opacity-[0.03] group-hover:opacity-[0.05] transition-opacity" />

                                    <div className="flex items-center gap-3 mb-6 relative z-10">
                                        <div className="h-4 w-1 bg-[var(--ms-accent)] rounded-full" />
                                        <h3 className="text-xl font-medium text-white/90 tracking-wide">Key Moments</h3>
                                    </div>

                                    <div className="space-y-3 relative z-10">
                                        {milestone.snapshots.map((point, idx) => {
                                            const parts = point.split(':');
                                            const label = parts.length > 1 ? parts[0] : null;
                                            const content = parts.length > 1 ? parts.slice(1).join(':') : point;
                                            return (
                                                <div key={idx} className="flex gap-3 items-start border-b border-white/5 pb-3 last:border-0 last:pb-0">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--ms-accent)] shrink-0 opacity-60" />
                                                    <div className="text-sm leading-relaxed text-gray-300">
                                                        {label && <span className="text-[var(--ms-accent)] font-medium uppercase text-xs tracking-wider mr-2">{label}:</span>}
                                                        {content}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                /* Placeholder or empty space if no snapshots, preventing layout collapse */
                                <div className="hidden lg:block h-full border border-dashed border-white/10 rounded-2xl flex items-center justify-center text-white/20">
                                    No Key Moments recorded
                                </div>
                            )}

                            {/* Stats moved here for better balance? Or keep below text? User said "text niche kar". Let's put text below this top block. Stats can stay with text or here. Putting stats here fills the void if snapshots are few. */}
                            {milestone.details?.stats && (
                                <div className="grid grid-cols-2 gap-4 mt-6">
                                    {milestone.details.stats.map((stat, idx) => (
                                        <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/5 text-center transition-colors hover:bg-white/10">
                                            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                                            <div className="text-xs text-white/50 uppercase tracking-widest">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* BOTTOM SECTION: Description (Full Width) */}
                    <div className="prose prose-invert prose-lg max-w-4xl mx-auto text-center md:text-left">
                        <div className="w-20 h-1 bg-gradient-to-r from-[var(--ms-accent)] to-transparent mb-8 mx-auto md:mx-0 rounded-full opacity-50" />

                        <h3 className="text-2xl font-medium text-white mb-6">
                            {cleanAboutHeading}
                        </h3>
                        <div className="space-y-6 text-gray-300 font-light leading-loose text-lg/8">
                            {descriptionParagraphs.map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    )
}
