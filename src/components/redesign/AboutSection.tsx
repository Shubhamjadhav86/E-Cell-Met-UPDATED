export default function AboutSection() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Content */}
        <div className="flex-1 space-y-8 z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Who We Are
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
          <p className="text-lg text-gray-600 leading-relaxed font-light">
            E-Cell MET is a platform that empowers students to bring their ideas to reality. 
            We bridge the gap between academic learning and real-world entrepreneurship through 
            innovation, mentorship, and hands-on experience.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed font-light">
            Our mission is to cultivate a community of leaders, thinkers, and doers who define the future.
          </p>
        </div>

        {/* Right Glass Card */}
        <div className="flex-1 w-full z-10">
          <div className="relative p-8 bg-white/60 backdrop-blur-xl border border-gold/20 rounded-3xl shadow-2xl hover:shadow-gold/20 transition-all duration-500 transform hover:scale-[1.02]">
            <div className="grid grid-cols-2 gap-6">
              {[
                { title: 'Innovation', icon: '✨' },
                { title: 'Networking', icon: '🌐' },
                { title: 'Leadership', icon: '🚀' },
                { title: 'Startups', icon: '💡' },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-gold/50 transition-colors group">
                  <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                  <span className="font-semibold text-gray-800">{item.title}</span>
                </div>
              ))}
            </div>
            
            {/* Decorative Glow */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
      
      {/* Background Shapes */}
      <div className="absolute top-1/2 right-0 w-1/3 h-full bg-gradient-to-l from-gold/5 to-transparent skew-x-12 -z-0" />
    </section>
  )
}
