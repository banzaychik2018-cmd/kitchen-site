'use client'

export default function Novelties() {
  const innovations = [
    {
      icon: "⚡",
      title: "AI-Powered Motors",
      description: "Machine learning optimizes every movement. Quieter, faster, smarter."
    },
    {
      icon: "🌊",
      title: "HydroFlow System",
      description: "Advanced water purification. Safe, efficient, sustainable."
    },
    {
      icon: "🎯",
      title: "Precision Sensors",
      description: "Temperature and humidity auto-adjust. Perfect cooking every time."
    },
    {
      icon: "🔊",
      title: "Sound Silence",
      description: "45dB noise level. Whisper-quiet operation, zero vibration."
    },
    {
      icon: "🌱",
      title: "EcoMode",
      description: "50% less energy consumption. Premium performance, sustainable future."
    },
    {
      icon: "📱",
      title: "Smart Control",
      description: "Voice commands, app integration, remote monitoring."
    }
  ]

  return (
    <section id="innovations" className="py-32 px-4 bg-gradient-to-b from-black via-black to-black border-t border-amber-600/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-amber-500 text-xs font-bold tracking-widest">INNOVATIONS</span>
          <h2 className="text-6xl md:text-7xl font-black mt-4 mb-6">Future-Ready Features</h2>
          <p className="text-gray-400 text-lg">Technology meets craftsmanship</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {innovations.map((item, i) => (
            <div 
              key={i}
              className="group p-8 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-amber-600/50 transition hover:bg-gray-900/80"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-wide">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-6">Want to learn more about our technology?</p>
          <button className="bg-amber-600 hover:bg-amber-500 text-black font-bold py-3 px-8 rounded-lg transition uppercase tracking-wide">
            Download Specs
          </button>
        </div>
      </div>
    </section>
  )
}