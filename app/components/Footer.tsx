'use client'

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-black border-t border-amber-600/10 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black text-amber-500 mb-4">KITCHEN</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium kitchen solutions engineered for perfection. Transform your culinary space into a masterpiece.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold uppercase tracking-wide mb-4 text-sm">Product</h4>
            <ul className="space-y-3 text-sm text-gray-500 hover:text-gray-400 transition">
              <li><Link href="#" className="hover:text-amber-500 transition">Features</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Pricing</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Gallery</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Warranty</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold uppercase tracking-wide mb-4 text-sm">Company</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-amber-500 transition">About</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Blog</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Careers</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold uppercase tracking-wide mb-4 text-sm">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-amber-500 transition">Privacy</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Terms</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Cookies</Link></li>
              <li><Link href="#" className="hover:text-amber-500 transition">Sitemap</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2025 KITCHEN. All rights reserved.
            </p>
            
            {/* Social */}
            <div className="flex gap-6 mt-6 md:mt-0">
              <a href="#" className="text-gray-500 hover:text-amber-500 transition">
                <span className="text-lg">𝕏</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-amber-500 transition">
                <span className="text-lg">f</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-amber-500 transition">
                <span className="text-lg">in</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-amber-500 transition">
                <span className="text-lg">ig</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center pt-8 text-gray-600 text-xs">
          <p>Made with <span className="text-amber-500">❤</span> in Russia</p>
        </div>
      </div>
    </footer>
  )
}