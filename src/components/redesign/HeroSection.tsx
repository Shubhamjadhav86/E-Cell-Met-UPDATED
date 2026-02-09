import Link from 'next/link'

export default function HeroSection() {
    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden z-10">
            {/* Content Container */}
            <div className="container mx-auto px-4 text-center z-10 pt-20">

                {/* Animated Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
                    <span className="block text-gray-900 drop-shadow-sm mb-2">Building the</span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-gold to-gold-dark animate-pulse-glow">
                        Future of Business
                    </span>
                </h1>

                {/* Sub-headline */}
                <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-10 font-light">
                    The Entrepreneurship Cell of Mumbai Educational Trust.
                    <br className="hidden md:block" />
                    Incubating ideas, fostering innovation, and leading the next startup revolution.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        href="/join"
                        className="group relative px-8 py-4 bg-primary text-white rounded-full font-bold text-lg overflow-hidden shadow-lg hover:shadow-gold/50 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        <span className="relative z-10 group-hover:tracking-wider transition-all">Join E-Cell</span>
                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-shine" />
                    </Link>

                    <Link
                        href="/events"
                        className="px-8 py-4 bg-white/30 backdrop-blur-md border border-gold/30 text-gray-800 rounded-full font-semibold text-lg hover:bg-white/50 hover:border-gold transition-all duration-300"
                    >
                        Explore Events
                    </Link>
                </div>
            </div>

            {/* Decorative Gradients */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent opacity-80 z-0"></div>
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent opacity-80 z-0"></div>
        </section>
    )
}
