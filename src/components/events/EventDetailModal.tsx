'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Tag } from 'lucide-react';
import { EventType } from '@/data/events';

interface EventDetailModalProps {
    event: EventType | null;
    onClose: () => void;
}

const EventDetailModal: React.FC<EventDetailModalProps> = ({ event, onClose }) => {
    if (!event) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/90 backdrop-blur-md"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative bg-[#0F0F0F] border border-white/10 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] z-[10000]"
                >
                    {/* Close Button - Moved inside and styled to be clearly visible */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                        }}
                        className="absolute top-4 right-4 z-50 p-2 bg-black/60 hover:bg-red-600 text-white rounded-full transition-colors backdrop-blur-md border border-white/20"
                    >
                        <X size={24} />
                    </button>

                    {/* Image Section */}
                    <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                        <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent md:bg-gradient-to-r" />
                    </div>

                    {/* Content Section */}
                    <div className="w-full md:w-1/2 p-8 overflow-y-auto custom-scrollbar relative">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="px-3 py-1 bg-red-600/10 text-red-500 text-xs font-bold rounded-full border border-red-500/20 uppercase tracking-wider">
                                {event.category}
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold text-white mb-2">{event.title}</h2>

                        <div className="flex flex-col gap-3 my-6 text-gray-400 text-sm">
                            <div className="flex items-center gap-3">
                                <Calendar size={18} className="text-red-500" />
                                <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin size={18} className="text-red-500" />
                                <span>{event.location}</span>
                            </div>
                        </div>

                        <div className="h-px w-full bg-white/10 mb-6" />

                        <div className="prose prose-invert max-w-none">
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {event.fullDescription}
                            </p>
                            <p className="text-gray-400 mt-4 leading-relaxed">
                                {event.title} brought together brilliant minds and fostered innovation. Stay tuned for our future events!
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default EventDetailModal;
