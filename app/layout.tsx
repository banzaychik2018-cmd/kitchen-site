import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Premium Kitchen Design | KITCHEN",
  description: "Design your dream kitchen with AI-powered configurator. Premium quality, 10-year warranty.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}