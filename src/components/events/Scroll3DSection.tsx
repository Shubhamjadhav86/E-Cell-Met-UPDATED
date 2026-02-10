'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

export default function Scroll3DSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Smooth spring physics for "weighty" object feel
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100, // Reduced from 100 for slightly heavier feel? actually 60-80 is good for weight. 
        damping: 20,    // Good damping prevents jitter
        mass: 0.5,
        restDelta: 0.001
    });

    // --- ANIMATION MAPPING ---

    // Phase 1: Flat -> Tilt (0 - 0.3)
    // Phase 2: Full Rotation (0.3 - 0.7)
    // Phase 3: Settle (0.7 - 1.0)

    // Rotation Y: The core flip
    const rotateYRaw = useTransform(smoothProgress,
        [0, 0.2, 0.5, 0.8, 1],
        [0, 0, 180, 360, 360]
    );

    // Reduce rotation on mobile if requested, though full 360 is usually fine if scaled. 
    // User asked to reduce intensity. Let's map it differently for mobile or kept simple.
    // If mobile, maybe just 180 flip? simpler. Let's keep 360 but maybe tighter Z space.

    // Tilt (Rotate X): Adds the "pick up" feel
    const rotateX = useTransform(smoothProgress,
        [0, 0.2, 0.5, 0.8, 1],
        [0, 20, -10, 5, 0] // Tilt up, then slightly down during flip, then settle
    );

    // Depth (Z): Move towards user
    const z = useTransform(smoothProgress,
        [0, 0.3, 0.5, 0.8, 1],
        [0, -100, 100, -50, 0] // Start far, zoom in during flip, settle back
    );

    // Dynamic Lighting (Gradient Overlay Opacity)
    // Simulates light sweeping across as it rotates
    const shineOpacity = useTransform(smoothProgress,
        [0.2, 0.4, 0.6],
        [0, 0.8, 0]
    );

    // Shadow intensity - strongest when closest/most upright
    const shadowOpacity = useTransform(smoothProgress,
        [0, 0.5, 1],
        [0.3, 0.8, 0.3]
    );

    // Scale
    const scale = useTransform(smoothProgress,
        [0, 0.5, 1],
        isMobile ? [0.8, 0.9, 0.8] : [0.8, 1.1, 0.9]
    );

    return (
        <section
            ref={containerRef}
            className="relative h-[400vh] bg-neutral-950"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-900 to-black pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/20 via-transparent to-transparent opacity-50 pointer-events-none" />

            {/* Scroll Indication Text */}
            <motion.div
                style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                className="fixed top-[85vh] left-1/2 -translate-x-1/2 text-white/30 text-xs font-mono tracking-[0.5em] pointer-events-none z-10"
            >
                INITIALIZING PROTOCOL...
            </motion.div>

            {/* 3D Stage - Sticky Wrapper */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center perspective-[2000px] overflow-hidden">

                <motion.div
                    style={{
                        rotateX,
                        rotateY: rotateYRaw,
                        z,
                        scale,
                        transformStyle: "preserve-3d"
                    }}
                    className="relative w-[320px] h-[480px] md:w-[420px] md:h-[620px] cursor-pointer"
                >
                    {/* --- FRONT FACE --- */}
                    <div className="absolute inset-0 bg-[#0A0A0A] rounded-[30px] border border-white/10 overflow-hidden backface-hidden shadow-2xl flex flex-col items-center justify-between p-8">
                        {/* Metallic Noise Texture */}
                        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

                        {/* Glossy Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/80 pointer-events-none" />

                        {/* Content */}
                        <div className="z-10 w-full flex justify-between items-start">
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-red-500 font-bold mb-1">Series A</span>
                                <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase leading-[0.9]">Event<br />Horizon</h2>
                            </div>
                            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                            </div>
                        </div>

                        {/* Center Visual Art */}
                        <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]"></div>
                            <div className="absolute inset-4 border border-red-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                            <div className="w-32 h-32 bg-gradient-to-tr from-red-600 to-black rounded-full shadow-[0_0_50px_rgba(220,38,38,0.4)] flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                            </div>
                        </div>

                        <div className="z-10 w-full grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                            <div>
                                <p className="text-[10px] text-neutral-500 uppercase tracking-wider mb-1">Status</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                                    <p className="text-sm text-white font-mono">ONLINE</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-neutral-500 uppercase tracking-wider mb-1">Encrypted</p>
                                <p className="text-sm text-white font-mono">X-882</p>
                            </div>
                        </div>

                        {/* Dynamic Light Sweep */}
                        <motion.div
                            style={{ opacity: shineOpacity }}
                            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent skew-x-12 translate-x-[-100%]"
                            animate={{ translateX: ["100%", "-100%"] }} // Just a subtle constant movement if needed, or mapped to scroll via transform above
                        />
                    </div>

                    {/* --- BACK FACE --- */}
                    <div
                        className="absolute inset-0 bg-[#0F0F0F] rounded-[30px] border border-red-900/30 overflow-hidden backface-hidden shadow-2xl flex flex-col items-center justify-center p-8"
                        style={{ transform: "rotateY(180deg)" }}
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-red-900/20 via-black to-black" />

                        <div className="text-center z-10">
                            <div className="inline-block px-3 py-1 border border-red-500/30 rounded-full bg-red-500/10 text-red-500 text-[10px] tracking-[0.2em] mb-6">
                                RESTRICTED AREA
                            </div>
                            <h3 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-800 tracking-tighter">
                                001
                            </h3>
                            <p className="text-neutral-500 font-mono text-xs mt-4 max-w-[200px] mx-auto leading-relaxed">
                                Access granted to premium event tier. Prepare for initiation.
                            </p>
                        </div>
                    </div>

                    {/* --- THICKNESS (Sides to give real depth feeling) --- */}
                    {/* The thickness needs to be calculated based on width/depth. 
                        For a truly premium feel, we use thin dark sides. */}
                    <div
                        className="absolute top-0 right-0 w-[4px] h-full bg-[#1a1a1a] origin-right transform-style-3d"
                        style={{ transform: "rotateY(-90deg) translateX(2px)" }}
                    />
                    <div
                        className="absolute top-0 left-0 w-[4px] h-full bg-[#1a1a1a] origin-left transform-style-3d"
                        style={{ transform: "rotateY(90deg) translateX(-2px)" }}
                    />
                </motion.div>

                {/* Dynamic Floor Shadow */}
                <motion.div
                    style={{
                        scale: useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]),
                        opacity: shadowOpacity,
                        rotateX: 90
                    }}
                    className="absolute bottom-[-50px] w-[300px] h-[300px] bg-red-600/20 blur-[100px] rounded-full pointer-events-none"
                />
            </div>
        </section>
    );
}
