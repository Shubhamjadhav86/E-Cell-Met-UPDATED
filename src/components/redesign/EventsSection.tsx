export default function EventsSection() {
    const events = [
        { id: 1, name: "E-Summit 2024", date: "Coming Soon", desc: "Our flagship entrepreneurship summit.", align: "left" },
        { id: 2, name: "Ideathon", date: "March 2024", desc: "48-hour challenge to solve real-world problems.", align: "right" },
        { id: 3, name: "Speaker Series", date: "Monthly", desc: "Talks by visionary leaders.", align: "left" }
    ]

    return (
        <section className="py-24 bg-surface relative overflow-hidden">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">Upcoming Initiatives</h2>

                <div className="relative max-w-4xl mx-auto">
                    {/* Center Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold/50 to-transparent" />

                    <div className="space-y-12">
                        {events.map((event, index) => (
                            <div key={event.id} className={`flex flex-col md:flex-row ${event.align === 'right' ? 'md:flex-row-reverse' : ''} items-center group`}>

                                {/* Timeline Dot */}
                                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white border-4 border-gold rounded-full transform -translate-x-1.5 z-10 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(212,175,55,0.5)]" />

                                {/* Content */}
                                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${event.align === 'right' ? 'md:pr-16 text-left md:text-right' : 'md:pl-16'}`}>
                                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all duration-300">
                                        <span className="text-gold font-bold text-sm tracking-widest uppercase">{event.date}</span>
                                        <h3 className="text-2xl font-bold text-gray-900 mt-1 mb-2">{event.name}</h3>
                                        <p className="text-gray-600">{event.desc}</p>
                                        <button className="mt-4 text-primary font-semibold hover:text-gold-dark transition-colors text-sm flex items-center gap-2">
                                            Learn More <span className="group-hover:translate-x-1 transition-transform">→</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Spacer for other side */}
                                <div className="w-full md:w-1/2" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

