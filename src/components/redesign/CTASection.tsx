import Link from 'next/link'

export default function CTASection() {
    return (
        <section className="py-24 relative overflow-hidden flex items-center justify-center">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black z-0" />

            {/* Content */}
            <div className="container mx-auto px-4 text-center z-10 relative">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    Have an Idea? <br />
                    <span className="text-gold">Let’s Build It Together.</span>
                </h2>

                <Link
                    href="/registration"
                    className="inline-block mt-8 px-10 py-5 bg-gold text-white rounded-full font-bold text-lg hover:bg-white hover:text-gold transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                    Get Started
                </Link>
            </div>

            {/* Decorative Particles (Static CSS) */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] filter brightness-100 contrast-125 pointer-events-none"></div>
        </section>
    )
}
