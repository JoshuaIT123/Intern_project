"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { id: "all", name: "All News", color: "bg-zinc-700" },
  { id: "breaking", name: "Breaking", color: "bg-rose-600" },
  { id: "politics", name: "Politics", color: "bg-blue-600" },
  { id: "sports", name: "Sports", color: "bg-green-600" },
  { id: "entertainment", name: "Entertainment", color: "bg-purple-600" },
  { id: "business", name: "Business", color: "bg-amber-600" },
  { id: "technology", name: "Technology", color: "bg-cyan-600" },
];

const newsArticles = [
  {
    id: 1,
    title: "Uganda Cranes Secure AFCON 2025 Spot with Dramatic Win Over Nigeria",
    excerpt: "The Uganda national football team has qualified for the 2025 Africa Cup of Nations after a thrilling 2-1 victory against Nigeria in Kampala...",
    category: "sports",
    author: "John Mukasa",
    time: "2 hours ago",
    readTime: "4 min read",
    image: "⚽",
    featured: true,
  },
  {
    id: 2,
    title: "Parliament Passes New Digital Media Regulations Bill",
    excerpt: "The Ugandan Parliament has approved comprehensive new regulations governing digital media platforms, social media influencers, and online content creators...",
    category: "politics",
    author: "Sarah Nambi",
    time: "4 hours ago",
    readTime: "6 min read",
    image: "🏛️",
    featured: true,
  },
  {
    id: 3,
    title: "Kampala International Film Festival Opens with Record Attendance",
    excerpt: "The 15th edition of the Kampala International Film Festival kicked off yesterday with over 5,000 attendees, featuring films from 45 countries...",
    category: "entertainment",
    author: "David Okello",
    time: "5 hours ago",
    readTime: "3 min read",
    image: "🎬",
    featured: false,
  },
  {
    id: 4,
    title: "Sheebah Karungi Drops Highly Anticipated Album 'Samali'",
    excerpt: "Ugandan music queen Sheebah has released her 5th studio album featuring collaborations with top East African artists...",
    category: "entertainment",
    author: "Grace Auma",
    time: "8 hours ago",
    readTime: "2 min read",
    image: "🎵",
    featured: false,
  },
  {
    id: 5,
    title: "MTN Uganda Reports Record Profits in Q4 2024",
    excerpt: "Telecommunications giant MTN Uganda has announced record-breaking profits for the fourth quarter of 2024, driven by mobile money growth...",
    category: "business",
    author: "Peter Ochieno",
    time: "10 hours ago",
    readTime: "5 min read",
    image: "📊",
    featured: false,
  },
  {
    id: 6,
    title: "New Tech Hub Opens in Kampala to Support Startups",
    excerpt: "A state-of-the-art technology hub has been launched in Nakasero to provide co-working spaces and funding for Ugandan tech entrepreneurs...",
    category: "technology",
    author: "Alice Nakato",
    time: "12 hours ago",
    readTime: "3 min read",
    image: "💻",
    featured: false,
  },
  {
    id: 7,
    title: "BREAKING: Cabinet Reshuffle Announced by State House",
    excerpt: "President Museveni has announced a major cabinet reshuffle affecting multiple ministries including Health, Education, and ICT...",
    category: "breaking",
    author: "James Mugisha",
    time: "30 minutes ago",
    readTime: "2 min read",
    image: "🚨",
    featured: true,
  },
  {
    id: 8,
    title: "Vipers FC Sign Kenyan Striker from Tusker FC",
    excerpt: "Ugandan Premier League champions Vipers FC have completed the signing of striker Michael Omondi from Kenyan giants Tusker FC...",
    category: "sports",
    author: "Tom Ssekandi",
    time: "6 hours ago",
    readTime: "3 min read",
    image: "⚽",
    featured: false,
  },
];

const trendingTopics = [
  "#AFCON2025",
  "#UgandaCranes",
  "#KampalaFilmFest",
  "#SheebahSamali",
  "#CabinetReshuffle",
  "#TechHubKampala",
];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNews = newsArticles.filter((article) => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredNews = filteredNews.filter(n => n.featured);
  const regularNews = filteredNews.filter(n => !n.featured);

  return (
    <main className="flex-1">
      {/* Breaking News Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
          <span className="font-bold text-sm shrink-0 bg-white/20 px-3 py-1 rounded-full animate-pulse">BREAKING</span>
          <p className="text-sm font-medium truncate">
            Cabinet Reshuffle Announced • President Museveni reshuffles multiple ministries • Read more →
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Latest News</h1>
            <p className="text-zinc-400 mt-1">Breaking stories and in-depth coverage from East Africa</p>
          </div>
          
          {/* Search */}
          <div className="relative max-w-md w-full">
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-500"
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? `${cat.color} text-white`
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Featured Articles */}
            {featuredNews.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featuredNews.slice(0, 2).map((article) => (
                  <Link
                    key={article.id}
                    href={`/news/${article.id}`}
                    className="group bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-500/50 transition-all"
                  >
                    <div className="h-40 bg-zinc-800 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                      {article.image}
                    </div>
                    <div className="p-4">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium mb-2 ${
                        categories.find(c => c.id === article.category)?.color || "bg-zinc-700"
                      } text-white`}>
                        {categories.find(c => c.id === article.category)?.name}
                      </span>
                      <h3 className="font-bold text-white mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span>{article.author}</span>
                        <span>•</span>
                        <span>{article.time}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Regular Articles List */}
            <div className="space-y-4">
              {regularNews.map((article) => (
                <Link
                  key={article.id}
                  href={`/news/${article.id}`}
                  className="group flex gap-4 bg-zinc-900 rounded-xl p-4 border border-zinc-800 hover:border-cyan-500/50 transition-all"
                >
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-zinc-800 rounded-lg flex items-center justify-center text-4xl shrink-0 group-hover:scale-105 transition-transform">
                    {article.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-2 ${
                      categories.find(c => c.id === article.category)?.color || "bg-zinc-700"
                    } text-white`}>
                      {categories.find(c => c.id === article.category)?.name}
                    </span>
                    <h3 className="font-semibold text-white mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-zinc-400 line-clamp-2 mb-2 hidden sm:block">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-zinc-500">
                      <span>{article.author}</span>
                      <span>•</span>
                      <span>{article.time}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center">
              <button className="px-6 py-3 bg-zinc-800 text-white rounded-lg font-medium hover:bg-zinc-700 transition-colors">
                Load More News
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
              <h3 className="font-semibold text-white mb-4">Trending Topics</h3>
              <div className="flex flex-wrap gap-2">
                {trendingTopics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm hover:bg-cyan-500/20 cursor-pointer transition-colors"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">Stay Informed</h3>
              <p className="text-sm text-cyan-100 mb-4">
                Get the latest news delivered to your inbox daily
              </p>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white mb-2"
              />
              <button className="w-full py-2 bg-white text-cyan-700 rounded-lg font-medium hover:bg-cyan-50 transition-colors">
                Subscribe
              </button>
            </div>

            {/* Most Read */}
            <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
              <h3 className="font-semibold text-white mb-4">Most Read</h3>
              <div className="space-y-3">
                {newsArticles.slice(0, 5).map((article, index) => (
                  <Link
                    key={article.id}
                    href={`/news/${article.id}`}
                    className="flex items-start gap-3 group"
                  >
                    <span className="text-2xl font-bold text-zinc-700 group-hover:text-cyan-500 transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-sm text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                        {article.title}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">{article.time}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
