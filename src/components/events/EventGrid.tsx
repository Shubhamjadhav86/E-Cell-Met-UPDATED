'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EVENTS_DATA, EventType } from '@/data/events';
import EventCard from './EventCard';
import EventDetailModal from './EventDetailModal';


const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const EventGrid = () => {
    const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);

    return (
        <section id="event-arena-grid" className="py-24 bg-black relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
                        EVENT <span className="text-red-600">ARENA</span>
                    </h2>
                    <p className="text-white/50 max-w-2xl mx-auto">
                        Explore our lineup of groundbreaking events.
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4"
                >
                    {EVENTS_DATA.map((event) => (
                        <motion.div key={event.id} variants={itemVariants}>
                            <EventCard
                                event={event}
                                onViewMore={(evt) => setSelectedEvent(evt)}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {selectedEvent && (
                <EventDetailModal
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                />
            )}
        </section>
    );
};

export default EventGrid;
