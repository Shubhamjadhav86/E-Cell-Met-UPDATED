export default function OfferingsSection() {
    const offerings = [
        {
            title: 'Events',
            desc: 'Workshops, hackathons, and seminars designed to spark creativity.',
            icon: '📅'
        },
        {
            title: 'Startups',
            desc: 'Incubation support for student-led ventures and ideas.',
            icon: '🚀'
        },
        {
            title: 'Mentorship',
            desc: 'Guidance from industry experts and successful entrepreneurs.',
            icon: '🤝'
        },
        {
            title: 'Competitions',
            desc: 'National level contests to test your business acumen.',
            icon: '🏆'
        }
    ]

    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What We Do</h2>
                    <p className="text-gray-500">Fueling the entrepreneurial spirit</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {offerings.map((item, index) => (
                        <div
                            key={index}
                            className="group relative p-8 bg-white rounded-3xl border border-gray-100 hover:border-gold/40 shadow-lg hover:shadow-xl hover:shadow-gold/10 transition-all duration-300"
                        >
                            <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 text-primary">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-sm">
                                {item.desc}
                            </p>

                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

