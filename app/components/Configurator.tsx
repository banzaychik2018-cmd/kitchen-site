'use client'

import { useState } from "react"

interface Preset {
  name: string
  price: number
  description: string
  features: string[]
  appliances: string[]
}

export default function Configurator() {
  const [selected, setSelected] = useState<"economy" | "middle" | "premium">("middle")
  const [material, setMaterial] = useState<"white" | "oak" | "black" | "walnut">("oak")
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ name: "", phone: "", city: "" })

  const presets: Record<string, Preset> = {
    economy: {
      name: "ESSENTIAL",
      price: 250000,
      description: "Premium basics for smart budgets",
      features: ["Standard Hardware", "Essential Design", "Quality Materials"],
      appliances: ["Candy Cooktop", "Zanussi Hood", "Beko Dishwasher"]
    },
    middle: {
      name: "PROFESSIONAL",
      price: 650000,
      description: "Perfect balance of quality and value",
      features: ["Soft-Close Technology", "Premium Finishes", "Smart Storage"],
      appliances: ["Bosch Cooktop", "Electrolux Hood", "Siemens Dishwasher"]
    },
    premium: {
      name: "ULTIMATE",
      price: 1500000,
      description: "Luxury engineering perfected",
      features: ["AI-Powered Motors", "Premium Materials", "Full Automation"],
      appliances: ["Miele Cooktop", "AEG Hood", "Gaggenau Dishwasher"]
    }
  }

  const materials = {
    white: { name: "Pearl White", hex: "#ffffff" },
    oak: { name: "Oak Veneer", hex: "#d4a574" },
    black: { name: "Matte Black", hex: "#1a1a1a" },
    walnut: { name: "Walnut", hex: "#8b5a3c" }
  }

  const current = presets[selected]

  const handleOrder = async () => {
    if (!formData.phone.trim()) {
      alert("Please enter your phone number")
      return
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          level: selected,
          material,
          price: current.price,
          createdAt: new Date()
        })
      })

      if (response.ok) {
        alert("✅ Thank you! We'll contact you within an hour")
        setFormData({ name: "", phone: "", city: "" })
        setShowModal(false)
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Error sending request. Please try again.")
    }
  }

  return (
    <section id="configurator" className="py-32 px-4 bg-black border-t border-amber-600/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-amber-500 text-xs font-bold tracking-widest">CONFIGURATOR</span>
          <h2 className="text-6xl md:text-7xl font-black mt-4 mb-6">Design Your Kitchen</h2>
          <p className="text-gray-400 text-lg">Choose your configuration and we'll bring it to life</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <h3 className="text-2xl font-bold mb-6 uppercase tracking-wide">Choose Level</h3>
            <div className="space-y-3 mb-12">
              {Object.entries(presets).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setSelected(key as any)}
                  className={`w-full p-6 rounded-lg border transition text-left ${
                    selected === key
                      ? "border-amber-600 bg-amber-600/10"
                      : "border-gray-700 bg-gray-900/50 hover:border-amber-600/50"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg">{data.name}</h4>
                      <p className="text-gray-400 text-sm mt-1">{data.description}</p>
                    </div>
                    <p className="text-amber-500 font-bold text-xl">₽{data.price.toLocaleString()}</p>
                  </div>
                </button>
              ))}
            </div>

            <h3 className="text-2xl font-bold mb-6 uppercase tracking-wide">Select Finish</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(materials).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setMaterial(key as any)}
                  className={`p-4 rounded-lg border transition ${
                    material === key
                      ? "border-amber-600"
                      : "border-gray-700 hover:border-amber-600/50"
                  }`}
                >
                  <div 
                    className="w-full h-24 rounded mb-3"
                    style={{ backgroundColor: data.hex, border: "1px solid #444" }}
                  />
                  <p className="font-semibold text-sm">{data.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="sticky top-32">
            <div className="bg-gradient-to-b from-gray-900/50 to-black/50 rounded-xl p-8 border border-gray-700 backdrop-blur-sm">
              <h3 className="text-5xl font-black text-amber-500 mb-2">
                ₽{current.price.toLocaleString()}
              </h3>
              <p className="text-gray-400 mb-8">Including installation and setup</p>

              <div className="space-y-3 mb-8 pb-8 border-b border-gray-700">
                <p className="flex items-center text-gray-300">
                  <span className="w-5 h-5 rounded-full bg-amber-600 text-black flex items-center justify-center mr-3 text-xs font-bold">✓</span>
                  10-Year Warranty
                </p>
                <p className="flex items-center text-gray-300">
                  <span className="w-5 h-5 rounded-full bg-amber-600 text-black flex items-center justify-center mr-3 text-xs font-bold">✓</span>
                  5-Day Installation
                </p>
                <p className="flex items-center text-gray-300">
                  <span className="w-5 h-5 rounded-full bg-amber-600 text-black flex items-center justify-center mr-3 text-xs font-bold">✓</span>
                  0% Financing Available
                </p>
              </div>

              <div className="mb-8">
                <h4 className="font-bold mb-3 uppercase tracking-wide">Appliances</h4>
                <ul className="space-y-2">
                  {current.appliances.map((item, i) => (
                    <li key={i} className="text-gray-400 text-sm">• {item}</li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => setShowModal(true)}
                className="w-full bg-amber-600 hover:bg-amber-500 text-black font-bold py-4 rounded-lg transition uppercase tracking-wide"
              >
                Get Consultation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-6">Book Consultation</h3>
            
            <input 
              type="text" 
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg mb-4 text-white placeholder-gray-500 focus:border-amber-600 focus:outline-none"
            />

            <input 
              type="tel" 
              placeholder="+7 (999) 123-45-67"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg mb-4 text-white placeholder-gray-500 focus:border-amber-600 focus:outline-none"
            />

            <input 
              type="text" 
              placeholder="City"
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg mb-6 text-white placeholder-gray-500 focus:border-amber-600 focus:outline-none"
            />

            <div className="flex gap-3">
              <button 
                onClick={handleOrder}
                className="flex-1 bg-amber-600 hover:bg-amber-500 text-black font-bold py-3 rounded-lg transition"
              >
                SEND
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 border border-amber-600 text-amber-500 hover:bg-amber-600/10 font-bold py-3 rounded-lg transition"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}