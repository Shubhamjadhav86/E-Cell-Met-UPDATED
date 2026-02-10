'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const SPLIT_IMAGE_URL = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop";

export default function ScrollImageSplit() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // --- ANIMATIONS ---
    // The timeline of the scroll:
    // 0.0 - 0.2: Pinning starts, nothing happens
    // 0.2 - 0.5: SPLIT (Cards separate)
    // 0.5 - 0.8: FLIP (Cards rotate)
    // 0.8 - 1.0: Hold final state before unpinning

    // 1. Separation (Gap)
    const gap = useTransform(smoothProgress, [0.2, 0.5], ["0px", "40px"]);

    // 2. Rotation (Flip)
    const rotateY = useTransform(smoothProgress, [0.5, 0.8], [0, 180]);

    // 3. Scale/Depth - Slight pulse
    const scale = useTransform(smoothProgress, [0.2, 0.5, 0.8], [1, 0.95, 1]);

    // 4. Header Opacity
    const headerOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-[500vh] bg-black">
            {/* Sticky Viewport - This MUST match screen height and be sticky */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-[2000px]">

                <div className="relative w-full max-w-6xl px-4 flex flex-col items-center justify-center transform-style-3d">

                    {/* Header Text */}
                    <motion.div
                        style={{ opacity: headerOpacity }}
                        className="absolute -top-32 text-center z-10"
                    >
                        <h2 className="text-white/50 text-sm font-mono tracking-[0.5em] uppercase">System Architecture</h2>
                    </motion.div>

                    {/* Cards Container */}
                    <motion.div
                        className="flex items-center justify-center perspective-[2000px]"
                        style={{ gap, scale }}
                    >
                        {/* --- LEFT CARD --- */}
                        <FlipCard
                            rotateY={rotateY}
                            imgPos="left"
                            title="CORE"
                            desc="Quantum Processing Unit"
                            index={0}
                        />

                        {/* --- CENTER CARD --- */}
                        <FlipCard
                            rotateY={rotateY}
                            imgPos="center"
                            title="NEXUS"
                            desc="Neural Network Bridge"
                            index={1}
                        />

                        {/* --- RIGHT CARD --- */}
                        <FlipCard
                            rotateY={rotateY}
                            imgPos="right"
                            title="VOID"
                            desc="Null Point Energy"
                            index={2}
                        />

                    </motion.div>
                </div>

                {/* Background ambient elements */}
                <div className="absolute inset-0 pointer-events-none -z-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] bg-red-900/10 blur-[120px] rounded-full" />
                </div>
            </div>
        </section>
    );
}

// Sub-component for individual card logic
function FlipCard({ rotateY, imgPos, title, desc, index }: { rotateY: any, imgPos: 'left' | 'center' | 'right', title: string, desc: string, index: number }) {

    const objectPosition = {
        left: '0% 50%',
        center: '50% 50%',
        right: '100% 50%'
    }[imgPos];

    return (
        <motion.div
            style={{
                rotateY,
                transformStyle: "preserve-3d",
                zIndex: 10
            }}
            className="relative w-[28vw] md:w-[320px] h-[40vh] md:h-[480px]"
        >
            {/* FRONT FACE (Image Slice) */}
            <div className="absolute inset-0 backface-hidden bg-neutral-900 overflow-hidden shadow-2xl">
                <img
                    src={SPLIT_IMAGE_URL}
                    alt="Split view"
                    className="w-[300%] max-w-none h-full object-cover grayscale-[20%] contrast-125"
                    style={{
                        objectPosition: objectPosition,
                        width: '300%',
                        transform: imgPos === 'left' ? 'translateX(0)' : imgPos === 'center' ? 'translateX(-33.33%)' : 'translateX(-66.66%)'
                    }}
                />

                {/* Overlay simulating screen/tech feel */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>

                <div className="absolute bottom-6 left-6">
                    <div className="w-1 h-1 bg-red-500 rounded-full mb-2 shadow-[0_0_5px_red]"></div>
                    <p className="text-white/60 text-xs font-mono tracking-widest">PARTITION 0{index + 1}</p>
                </div>
            </div>

            {/* BACK FACE (Content) */}
            <div
                className="absolute inset-0 backface-hidden bg-neutral-950 border border-white/5 flex flex-col items-center justify-center p-6 text-center shadow-2xl"
                style={{ transform: "rotateY(180deg)" }}
            >
                {/* Inner Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/30 via-black to-black" />

                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full border border-red-500/20 flex items-center justify-center mb-6 bg-red-900/5 backdrop-blur-sm">
                        <span className="text-red-500 font-bold text-xl">{index + 1}</span>
                    </div>
                    <h3 className="text-3xl font-black text-white mb-3 tracking-tighter uppercase">{title}</h3>
                    <div className="w-8 h-[2px] bg-red-600 mb-4 opacity-50"></div>
                    <p className="text-neutral-500 text-xs font-mono leading-relaxed max-w-[200px]">{desc}</p>
                </div>

                {/* Tech decors */}
                <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/20"></div>
                <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/20"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/20"></div>
                <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/20"></div>
            </div>

        </motion.div>
    )
}
