'use client'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-black" />
      
      {/* Animated orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-amber-600/10 rounded-full blur-3xl opacity-20" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl">
        <div className="mb-8">
          <span className="text-amber-500 text-xs font-bold tracking-widest uppercase">The Future of Kitchens</span>
        </div>

        <h1 className="text-7xl md:text-8xl font-black leading-tight mb-6">
          Your Perfect
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-400">
            Kitchen
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Engineered precision meets timeless design. Create your dream kitchen in minutes with our AI-powered configurator.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => document.getElementById("configurator")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-amber-600 hover:bg-amber-500 text-black font-bold py-4 px-8 rounded-lg transition transform hover:scale-105"
          >
            START DESIGNING
          </button>
          <button className="border-2 border-amber-600 text-amber-500 hover:bg-amber-600/10 font-bold py-4 px-8 rounded-lg transition">
            BOOK A CALL
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 text-sm">
          <div>
            <p className="text-3xl font-black text-amber-500">10Y</p>
            <p className="text-gray-500">Warranty</p>
          </div>
          <div>
            <p className="text-3xl font-black text-amber-500">5D</p>
            <p className="text-gray-500">Install</p>
          </div>
          <div>
            <p className="text-3xl font-black text-amber-500">0%</p>
            <p className="text-gray-500">Finance</p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}