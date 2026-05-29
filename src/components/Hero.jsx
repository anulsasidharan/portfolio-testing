import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen relative flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {/* Profile Image */}
          <div className="relative group flex-shrink-0">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary-500/30 shadow-2xl shadow-primary-500/20 transition-all duration-500 group-hover:border-primary-500/60 group-hover:shadow-primary-500/40">
              <img
                src="/profile.png"
                alt="Anu L Sasidharan"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
          </div>

          {/* Hero Text */}
          <div className="text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-primary-300 text-sm font-medium">Available for opportunities</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              Hi, I'm{' '}
              <span className="gradient-text">Anu L</span>
              <br />
              <span className="text-slate-300">Sasidharan</span>
            </h1>

            <p className="text-xl md:text-2xl text-primary-300 font-medium mb-4">
              AI Product Engineer & GenAI Solutions Architect
            </p>

            <p className="text-slate-400 text-base md:text-lg max-w-2xl mb-8 leading-relaxed">
              14+ years architecting scalable data infrastructure and AI/ML solutions.
              Bridging traditional data engineering with cutting-edge generative AI
              to build production-ready intelligent systems.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full text-base font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5"
              >
                Get In Touch
              </a>
              <a
                href="#experience"
                className="border border-slate-600 hover:border-primary-500 text-slate-300 hover:text-white px-8 py-3 rounded-full text-base font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                View Experience
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 md:gap-10 mt-10 justify-center md:justify-start">
              <div>
                <div className="text-2xl md:text-3xl font-bold gradient-text">14+</div>
                <div className="text-slate-400 text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold gradient-text">30+</div>
                <div className="text-slate-400 text-sm">Projects Delivered</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold gradient-text">5+</div>
                <div className="text-slate-400 text-sm">Cloud Platforms</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;