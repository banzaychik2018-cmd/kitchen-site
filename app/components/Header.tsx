'use client'

import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-black/80 backdrop-blur-xl border-b border-amber-600/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black text-amber-500">KITCHEN</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <a href="#configurator" className="text-gray-400 hover:text-amber-500 transition text-sm font-medium">
              DESIGN
            </a>
            <a href="#innovations" className="text-gray-400 hover:text-amber-500 transition text-sm font-medium">
              INNOVATIONS
            </a>
            <a href="#insights" className="text-gray-400 hover:text-amber-500 transition text-sm font-medium">
              INSIGHTS
            </a>
          </nav>

          <button className="hidden md:inline-block bg-amber-600 hover:bg-amber-500 text-black font-bold py-2 px-6 rounded-lg text-sm transition">
            CONTACT
          </button>

          <button 
            className="md:hidden text-amber-500"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 space-y-3">
            <a href="#configurator" className="block text-gray-400 hover:text-amber-500 py-2">DESIGN</a>
            <a href="#innovations" className="block text-gray-400 hover:text-amber-500 py-2">INNOVATIONS</a>
            <a href="#insights" className="block text-gray-400 hover:text-amber-500 py-2">INSIGHTS</a>
          </nav>
        )}
      </div>
    </header>
  )
}