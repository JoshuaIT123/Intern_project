"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

export default function StreamingPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "news", label: "News" },
    { id: "sports", label: "Sports" },
    { id: "entertainment", label: "Entertainment" },
    { id: "documentary", label: "Documentary" },
  ];

  const streams = [
    {
      id: 1,
      title: "NextGen Africa News",
      category: "news",
      thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800",
      description: "24/7 news coverage from Eastern DRC",
      isLive: true,
      viewers: 1247,
    },
    {
      id: 2,
      title: "Sports Central",
      category: "sports",
      thumbnail: "https://images.unsplash.com/photo-1461896836934- voices-of-africa?w=800",
      description: "Latest sports highlights and analysis",
      isLive: false,
      duration: "45:30",
    },
    {
      id: 3,
      title: "Cultural Showcase",
      category: "entertainment",
      thumbnail: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800",
      description: "Celebrating African heritage and culture",
      isLive: false,
      duration: "1:20:15",
    },
    {
      id: 4,
      title: "Community Voices",
      category: "documentary",
      thumbnail: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800",
      description: "Stories from local communities",
      isLive: false,
      duration: "32:45",
    },
    {
      id: 5,
      title: "Political Roundtable",
      category: "news",
      thumbnail: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=800",
      description: "In-depth political discussions",
      isLive: true,
      viewers: 892,
    },
    {
      id: 6,
      title: "Youth Innovation",
      category: "documentary",
      thumbnail: "https://images.unsplash.com/photo-1529397938791-2aba4681454f?w=800",
      description: "Showcasing young entrepreneurs",
      isLive: false,
      duration: "28:20",
    },
  ];

  const filteredStreams = activeCategory === "all" 
    ? streams 
    : streams.filter(s => s.category === activeCategory);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            {t("nav.streaming") || "Streaming"}
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Access our on-demand content library. Watch past broadcasts, documentaries, and exclusive content anytime.
          </p>
        </div>
      </section>

      {/* Featured Live Stream */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920"
              alt="Featured Stream"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-red-700 transition-colors cursor-pointer">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">Now Streaming</h2>
                <p className="text-gray-300">NextGen Africa News - Live</p>
                <Link
                  href="/live"
                  className="inline-flex items-center gap-2 mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  Watch Live
                </Link>
              </div>
            </div>
            {/* Live Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              LIVE
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Streams Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {activeCategory === "all" ? "All Content" : `${categories.find(c => c.id === activeCategory)?.label} Content`}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStreams.map((stream) => (
              <div
                key={stream.id}
                className="group bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden hover:shadow-xl transition-all"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={stream.thumbnail}
                    alt={stream.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {stream.isLive ? (
                      <span className="bg-red-600 text-white text-xs px-2 py-1 rounded font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        LIVE
                      </span>
                    ) : (
                      <span className="bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {stream.duration}
                      </span>
                    )}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 dark:bg-black/70 text-gray-900 dark:text-white text-xs px-2 py-1 rounded capitalize">
                      {stream.category}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-red-600 transition-colors">
                    {stream.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {stream.description}
                  </p>
                  <div className="flex items-center justify-between">
                    {stream.isLive ? (
                      <span className="text-sm text-red-600 font-medium">
                        {stream.viewers?.toLocaleString()} watching
                      </span>
                    ) : (
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        On Demand
                      </span>
                    )}
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                      Watch Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Playlists */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Popular Playlists</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Best of 2024", count: 24, thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400" },
              { title: "Documentaries", count: 18, thumbnail: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400" },
              { title: "Sports Specials", count: 32, thumbnail: "https://images.unsplash.com/photo-1461896836934- voices-of-africa?w=400" },
              { title: "Community Stories", count: 45, thumbnail: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400" },
            ].map((playlist, index) => (
              <div
                key={index}
                className="group relative aspect-video rounded-xl overflow-hidden cursor-pointer"
              >
                <img
                  src={playlist.thumbnail}
                  alt={playlist.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-semibold text-white">{playlist.title}</h3>
                  <p className="text-sm text-gray-300">{playlist.count} videos</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Never Miss a Broadcast
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
            Subscribe to our newsletter and get notified about upcoming live streams and new content.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Subscribe Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
