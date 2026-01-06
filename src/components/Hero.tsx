'use client'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background"></div>
      
      {/* Floating Shapes - Mobile Only */}
      <div className="floating-shapes-container absolute inset-0 md:hidden">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
        <div className="floating-shape shape-5"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 text-center">
        <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Igniting the Spirit of<br />
          <span className="gradient-text relative">
            Innovation
            <div className="swoosh-underline absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-pink-500 opacity-60"></div>
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
          We are the driving force for aspiring entrepreneurs at MET, fostering creativity, collaboration, and a premium startup culture.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a 
            href="#startup-registration" 
            className="btn-primary px-8 py-4 text-lg font-semibold rounded-lg"
          >
            Get Started
          </a>
          <a 
            href="#startup-registration" 
            className="glass-panel px-8 py-4 text-lg font-semibold rounded-lg border border-white/20 hover:border-primary/50 transition-colors flex items-center gap-2"
          >
            Register Startup
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Floating Badge Elements */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {/* Badge 1: IIT Bombay Winner */}
        <div className="absolute top-1/4 left-10 glass-panel p-4 rounded-xl animate-float-slow">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-surface rounded-full flex items-center justify-center border border-white/20">
              <span className="text-xs">🏆</span>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">IITB</p>
              <p className="text-sm font-bold text-primary">Winner</p>
            </div>
          </div>
        </div>

        {/* Badge 2: Visitors */}
        <div className="absolute top-1/3 right-16 glass-panel p-4 rounded-xl animate-float-medium">
          <div className="flex items-end gap-1 h-8 mb-2">
            <div className="w-1 bg-gray-600 h-3 rounded-sm"></div>
            <div className="w-1 bg-gray-600 h-5 rounded-sm"></div>
            <div className="w-1 bg-primary h-8 rounded-sm"></div>
            <div className="w-1 bg-gray-600 h-4 rounded-sm"></div>
          </div>
          <p className="text-sm font-bold">4,000+</p>
          <p className="text-xs text-gray-400">Visitors</p>
        </div>

        {/* Badge 3: Rank */}
        <div className="absolute bottom-1/3 left-16 glass-panel p-4 rounded-xl animate-float-fast">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold">#1 Rank</p>
              <p className="text-xs text-gray-400">NEC IITB</p>
            </div>
          </div>
        </div>

        {/* Badge 4: Live Event */}
        <div className="absolute top-1/2 right-8 glass-panel p-3 rounded-xl animate-float-slow transform rotate-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <p className="text-xs font-medium">Live Event</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .floating-shape {
          position: absolute;
          border-radius: 50%;
          background: linear-gradient(45deg, rgba(255, 23, 68, 0.1), rgba(233, 30, 99, 0.1));
          animation: float 6s ease-in-out infinite;
        }

        .shape-1 {
          width: 80px;
          height: 80px;
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        .shape-2 {
          width: 60px;
          height: 60px;
          top: 60%;
          right: 15%;
          animation-delay: 2s;
        }

        .shape-3 {
          width: 100px;
          height: 100px;
          bottom: 20%;
          left: 20%;
          animation-delay: 4s;
        }

        .shape-4 {
          width: 40px;
          height: 40px;
          top: 30%;
          right: 30%;
          animation-delay: 1s;
        }

        .shape-5 {
          width: 70px;
          height: 70px;
          bottom: 40%;
          right: 10%;
          animation-delay: 3s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  )
}
