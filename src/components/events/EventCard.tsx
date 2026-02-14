'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EventType } from '@/data/events';

interface EventCardProps {
    event: EventType;
    onViewMore: (event: EventType) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onViewMore }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleFlip = () => {
        if (!isAnimating) {
            setIsFlipped(!isFlipped);
            setIsAnimating(true);
        }
    };

    return (
        <div
            className="w-full h-[280px] cursor-pointer perspective-1000 group"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-300"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onAnimationComplete={() => setIsAnimating(false)}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Front Side */}
                <div
                    className="absolute inset-0 w-full h-full backface-hidden rounded-xl overflow-hidden shadow-lg border border-white/10 bg-gray-900"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-4">
                        <div className="inline-block px-2 py-0.5 bg-red-600/90 backdrop-blur-sm text-white text-[10px] font-bold rounded-full mb-1 w-fit uppercase tracking-wider">
                            {event.category}
                        </div>
                        <h3 className="text-lg font-bold text-white leading-tight">{event.title}</h3>
                        <p className="text-gray-400 text-xs mt-1">{event.date}</p>
                    </div>
                </div>

                {/* Back Side */}
                <div
                    className="absolute inset-0 w-full h-full backface-hidden rounded-xl overflow-hidden shadow-xl border border-white/10 bg-[#0F0F0F] p-4 flex flex-col justify-center items-center text-center transform rotate-y-180"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                    <h3 className="text-lg font-bold text-white mb-2">{event.title}</h3>
                    <p className="text-gray-400 text-xs mb-4 leading-relaxed line-clamp-4">
                        {event.shortDescription}
                    </p>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onViewMore(event);
                        }}
                        className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-full transition-colors transform hover:scale-105"
                    >
                        View More
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default EventCard;
