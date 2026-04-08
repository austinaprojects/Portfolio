const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-800" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-12 items-center py-24">
        <div className="space-y-8">
          <div className="space-y-3">
            <p className="text-blue-400 font-body text-sm tracking-[0.35em] uppercase font-semibold">
              Creative Developer · Portfolio
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95]">
              <span className="bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400 bg-clip-text text-transparent">
                Austina
              </span>
              <br />
              <span className="bg-gradient-to-r from-slate-300 via-slate-400 to-slate-500 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
          </div>

          <p className="text-slate-400 font-body text-lg max-w-md leading-relaxed">
            Building meaningful digital experiences with creativity and precision.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="#about"
              className="inline-flex items-center px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-body font-semibold hover:from-blue-500 hover:to-blue-600 transition-all duration-300 shadow-lg shadow-blue-900/40 hover:shadow-blue-800/50"
            >
              About Me
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-3.5 border border-slate-600 text-slate-300 rounded-lg font-body font-semibold hover:border-blue-500 hover:text-blue-300 hover:bg-blue-950/30 transition-all duration-300"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Logo - right side */}
        <div className="hidden lg:flex justify-center items-center">
          <div className="relative">
            {/* Soft blue glow behind logo */}
            <div className="absolute inset-0 rounded-full bg-blue-600/10 blur-[60px] scale-150" />
            <img
              src="/logo.png"
              alt="Austina Portfolio Logo"
              className="relative z-10 w-80 h-80 object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.3)]"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
