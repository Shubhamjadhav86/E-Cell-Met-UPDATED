'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation, useScroll } from 'framer-motion';

// 15 Sample Images for Circular Gallery - Doubled for density
const RAW_IMAGES = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1531297461136-82lw9f20938?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1555685812-4b943f3db990?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1496065180242-27870aca8ef1?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=600&w=800",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1520697517317-67675549880d?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=600"
];

const GALLERY_IMAGES = [...RAW_IMAGES, ...RAW_IMAGES].slice(0, 20); // Exactly 20 images

export default function CircularGallery() {
    const rotationRef = useRef(0);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const [radius, setRadius] = useState(1500);

    // CONFIGURATION
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setRadius(750); // Calculated for scale 0.9 items to touch (approx)
            } else {
                setRadius(1100); // Reduced to 1100 (Less space between cards on PC)
            }
        };

        // Initial set
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const count = GALLERY_IMAGES.length;
    const angleStep = 360 / count;

    // Constant Auto-rotation loop (No Scroll Velocity)
    useEffect(() => {
        let animationFrameId: number;

        const animate = () => {
            // Rotate "backwards" to simulate items moving left-to-right or right-to-left
            // +0.2 moves images to the left
            rotationRef.current = (rotationRef.current + 0.2) % 360;

            // Update styles directly
            const rotation = rotationRef.current;

            cardsRef.current.forEach((card, index) => {
                if (!card) return;

                const baseAngle = index * angleStep;
                let currentAngle = (baseAngle - rotation) % 360;
                if (currentAngle < 0) currentAngle += 360;

                let normalizedAngle = currentAngle;
                if (normalizedAngle > 180) normalizedAngle -= 360;

                const distanceFromCenter = Math.abs(normalizedAngle) / 180;
                const scale = 0.9 + (distanceFromCenter * 0.25);
                const opacity = Math.max(0.5, 1 - (distanceFromCenter * 0.6));
                const zIndex = Math.round(100 - Math.abs(normalizedAngle));

                const transform = `rotateY(${baseAngle - rotation}deg) translateZ(-${radius}px) scale(${scale})`;

                card.style.transform = transform;
                card.style.opacity = opacity.toString();
                card.style.zIndex = zIndex.toString();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [radius, angleStep]); // Re-start animation if radius changes

    return (
        <section className="relative w-full h-[600px] md:h-[700px] bg-black overflow-hidden flex items-center justify-center py-2 md:py-6 perspective-2000">

            {/* Ambient Title - Moved even higher for compact layout */}
            <div className="absolute top-2 md:top-6 w-full text-center z-20 pointer-events-none px-2">
                <span className="text-red-500 font-mono text-[10px] md:text-sm tracking-[0.5em] uppercase block mb-1">Visual Archive</span>
                <h2 className="text-white text-2xl sm:text-3xl md:text-7xl font-black tracking-tighter uppercase drop-shadow-2xl mb-1 truncate px-4">
                    FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">MOMENTS</span>
                </h2>
                <div className="w-16 md:w-24 h-1 bg-red-600 mx-auto rounded-full opacity-80" />
            </div>

            {/* 3D Container */}
            <div className="relative w-full h-full flex items-center justify-center transform-style-3d mt-8 md:mt-0">
                <div
                    className="relative w-0 h-0 transform-style-3d"
                // ... comments preserved ...
                >
                    {GALLERY_IMAGES.map((src, index) => {
                        return (
                            <div
                                key={index}
                                ref={(el) => { cardsRef.current[index] = el; }}
                                // Adjusted Sizes:
                                // Mobile: w-[260px] h-[400px] (Taller & slightly narrower to fit one line heading above)
                                // Desktop: w-[400px] h-[500px] (Shorter to avoid clipping in 700px section)
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[400px] md:w-[400px] md:h-[500px] bg-neutral-900 rounded-xl overflow-hidden border border-white/10 shadow-2xl backface-hidden transition-all duration-0"
                                style={{
                                    // Initial styles will be overwritten by RAF immediately
                                    transform: `rotateY(${index * angleStep}deg) translateZ(-${radius}px) scale(0.9)`,
                                    zIndex: 10,
                                    opacity: 1
                                }}
                            >
                                <img
                                    src={src}
                                    alt={`Gallery ${index}`}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                                {/* Reflection effect at bottom */}
                                <div className="absolute -bottom-[100%] left-0 w-full h-full transform scale-y-[-1] opacity-30 bg-gradient-to-t from-transparent to-black pointer-events-none">
                                    <img src={src} className="w-full h-full object-cover blur-sm" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Gradient Fade Edges - Stronger now to hide the 'loop' seam if any */}
            <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none" />

        </section>
    );
}
