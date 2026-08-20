'use client'

export default function Articles() {
  const articles = [
    {
      id: 1,
      title: "The Science Behind Perfect Kitchen Ergonomics",
      excerpt: "How proper measurements and spacing can transform your cooking experience.",
      category: "Design",
      readTime: "5 min",
      image: "🏗️"
    },
    {
      id: 2,
      title: "Sustainable Materials in Modern Kitchens",
      excerpt: "Exploring eco-friendly options without compromising on style or durability.",
      category: "Sustainability",
      readTime: "7 min",
      image: "♻️"
    },
    {
      id: 3,
      title: "Smart Kitchen Technology Trends for 2025",
      excerpt: "AI, IoT, and automation are reshaping how we cook and interact with our kitchens.",
      category: "Technology",
      readTime: "8 min",
      image: "🤖"
    },
    {
      id: 4,
      title: "Color Psychology in Kitchen Design",
      excerpt: "Understanding how colors influence mood, appetite, and overall kitchen experience.",
      category: "Design",
      readTime: "6 min",
      image: "🎨"
    },
    {
      id: 5,
      title: "Maximizing Small Spaces: Big Ideas",
      excerpt: "Clever storage solutions and layouts for apartments and compact kitchens.",
      category: "Space",
      readTime: "4 min",
      image: "📦"
    },
    {
      id: 6,
      title: "Investment in Quality: Cost-Benefit Analysis",
      excerpt: "Why premium kitchens deliver better value over time than budget alternatives.",
      category: "Economics",
      readTime: "9 min",
      image: "💰"
    }
  ]

  return (
    <section id="insights" className="py-32 px-4 bg-black border-t border-amber-600/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-amber-500 text-xs font-bold tracking-widest">INSIGHTS</span>
          <h2 className="text-6xl md:text-7xl font-black mt-4 mb-6">Kitchen Wisdom</h2>
          <p className="text-gray-400 text-lg">Expert tips and industry insights</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article 
              key={article.id}
              className="group bg-gray-900/50 rounded-lg overflow-hidden border border-gray-700 hover:border-amber-600/50 transition cursor-pointer hover:bg-gray-900/80"
            >
              <div className="h-40 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center text-6xl group-hover:scale-110 transition">
                {article.image}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-wide">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>

                <h3 className="text-lg font-bold mb-3 leading-tight group-hover:text-amber-500 transition">
                  {article.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>

                <button className="text-amber-500 hover:text-amber-400 text-sm font-bold uppercase tracking-wide transition">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-20 p-12 rounded-lg bg-gradient-to-r from-amber-600/10 to-black border border-amber-600/20 text-center">
          <h3 className="text-3xl font-bold mb-3">Stay Updated</h3>
          <p className="text-gray-400 mb-6">Get weekly kitchen design tips and exclusive offers</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-amber-600 focus:outline-none"
            />
            <button className="bg-amber-600 hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-lg transition uppercase tracking-wide whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}