export default function TeamPreviewSection() {
    return (
        <section className="py-24 bg-white text-center">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Powered by Students</h2>
                    <p className="text-xl text-gray-500 font-light">
                        Driven by innovation, united by passion. The team behind E-Cell is a collective of builders, creators, and dreamers.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {['Core Team', 'Volunteers', 'Mentors'].map((group, idx) => (
                        <div key={idx} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-gold/5 transition-colors duration-300">
                            <div className="text-4xl font-bold text-gold/20 mb-2">0{idx + 1}</div>
                            <h3 className="text-2xl font-bold text-gray-900">{group}</h3>
                            <div className="w-8 h-1 bg-gold mx-auto mt-4 rounded-full" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

