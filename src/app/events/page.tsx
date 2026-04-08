"use client";

import { useState } from "react";
import Link from "next/link";

const events = [
  {
    id: 1,
    title: "Kampala Music Festival 2025",
    date: "March 15, 2025",
    time: "12:00 PM - 11:00 PM",
    venue: "Kololo Airstrip",
    location: "Kampala",
    price: "50,000",
    currency: "UGX",
    image: "🎤",
    status: "Selling Fast",
    category: "Music",
    description: "East Africa's biggest music festival featuring top artists from Uganda, Kenya, Tanzania, Rwanda and Nigeria. Live performances, food vendors, and cultural exhibitions.",
    lineup: ["Bebe Cool", "Sheebah", "Spice Diana", "Fik Fameica", "John Blaq"],
    ticketsAvailable: 1250,
  },
  {
    id: 2,
    title: "Uganda Film Awards 2025",
    date: "April 22, 2025",
    time: "6:00 PM - 11:00 PM",
    venue: "Kampala Serena Hotel",
    location: "Kampala",
    price: "100,000",
    currency: "UGX",
    image: "🏆",
    status: "On Sale",
    category: "Film",
    description: "Celebrating excellence in Ugandan cinema. Red carpet event with awards for Best Film, Best Actor, Best Actress, and more. Black tie event.",
    lineup: ["Awards Ceremony", "Red Carpet", "After Party"],
    ticketsAvailable: 450,
  },
  {
    id: 3,
    title: "Comedy Store Uganda - March Edition",
    date: "March 28, 2025",
    time: "7:00 PM - 10:30 PM",
    venue: "Theatre Factory",
    location: "Kampala",
    price: "30,000",
    currency: "UGX",
    image: "😂",
    status: "Limited",
    category: "Comedy",
    description: "The biggest comedy show in Uganda featuring top comedians from East Africa. Laugh till you drop with MC Mariachi and friends.",
    lineup: ["MC Mariachi", "Alex Muhangi", "Reign", "Maulana", "Dre"],
    ticketsAvailable: 89,
  },
  {
    id: 4,
    title: "NBS Television 15th Anniversary Gala",
    date: "June 10, 2025",
    time: "5:00 PM - 12:00 AM",
    venue: "Kampala Sheraton Hotel",
    location: "Kampala",
    price: "150,000",
    currency: "UGX",
    image: "📺",
    status: "Coming Soon",
    category: "Corporate",
    description: "Celebrating 15 years of NBS Television. Special awards ceremony, live performances, and networking with media personalities.",
    lineup: ["Awards", "Live Band", "Dinner", "Networking"],
    ticketsAvailable: 500,
  },
  {
    id: 5,
    title: "Uganda Premier League Final",
    date: "May 25, 2025",
    time: "4:00 PM - 7:00 PM",
    venue: "Mandela National Stadium",
    location: "Namboole",
    price: "20,000",
    currency: "UGX",
    image: "⚽",
    status: "On Sale",
    category: "Sports",
    description: "The biggest football match of the season. Watch Vipers FC take on KCCA FC for the championship trophy.",
    lineup: ["Vipers FC vs KCCA FC", "Half-time Show", "Trophy Ceremony"],
    ticketsAvailable: 15000,
  },
  {
    id: 6,
    title: "Blankets & Wine Kampala",
    date: "April 5, 2025",
    time: "2:00 PM - 10:00 PM",
    venue: "Lugogo Grounds",
    location: "Kampala",
    price: "75,000",
    currency: "UGX",
    image: "🍷",
    status: "Selling Fast",
    category: "Lifestyle",
    description: "The ultimate picnic experience with live music, wine tasting, gourmet food, and artisanal market. Bring your blankets and enjoy.",
    lineup: ["Live Acoustic Sets", "Wine Tasting", "Food Vendors", "Market"],
    ticketsAvailable: 800,
  },
];

const categories = ["All", "Music", "Film", "Comedy", "Sports", "Corporate", "Lifestyle"];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="flex-1">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Events & Ticketing
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Discover and book tickets to the hottest concerts, festivals, sports events, and shows in East Africa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#events"
              className="px-8 py-3 bg-white text-cyan-700 rounded-xl font-semibold hover:bg-cyan-50 transition-colors"
            >
              Browse Events
            </Link>
            <Link
              href="/stream"
              className="px-8 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-colors"
            >
              Host an Event
            </Link>
          </div>
        </div>
      </div>

      <div id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-cyan-600 text-white"
                    : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative max-w-md w-full">
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-500"
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-500/50 transition-all group"
            >
              {/* Event Image/Banner */}
              <div className="h-48 bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center text-7xl relative">
                {event.image}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    event.status === "Selling Fast" ? "bg-orange-500 text-white" :
                    event.status === "Limited" ? "bg-red-500 text-white" :
                    event.status === "Coming Soon" ? "bg-zinc-500 text-white" :
                    "bg-green-500 text-white"
                  }`}>
                    {event.status}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-black/50 text-white text-xs rounded-full">
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                {/* Event Info */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {event.title}
                </h3>
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                  {event.description}
                </p>

                {/* Date & Venue */}
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {event.date} • {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-zinc-300">
                    <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {event.venue}, {event.location}
                  </div>
                </div>

                {/* Lineup Preview */}
                <div className="mb-4">
                  <p className="text-xs text-zinc-500 mb-2">Featuring</p>
                  <div className="flex flex-wrap gap-1">
                    {event.lineup.slice(0, 3).map((item, i) => (
                      <span key={i} className="px-2 py-1 bg-zinc-800 text-zinc-300 text-xs rounded">
                        {item}
                      </span>
                    ))}
                    {event.lineup.length > 3 && (
                      <span className="px-2 py-1 bg-zinc-800 text-zinc-300 text-xs rounded">
                        +{event.lineup.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <div>
                    <span className="text-2xl font-bold text-cyan-400">{event.price}</span>
                    <span className="text-sm text-zinc-500"> {event.currency}</span>
                    <p className="text-xs text-zinc-600">{event.ticketsAvailable} tickets left</p>
                  </div>
                  <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:from-cyan-400 hover:to-blue-500 transition-all">
                    Get Tickets
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              🎫
            </div>
            <h3 className="font-semibold text-white mb-2">Easy Ticketing</h3>
            <p className="text-sm text-zinc-500">
              Purchase tickets securely with mobile money, cards, or bank transfer
            </p>
          </div>
          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              📱
            </div>
            <h3 className="font-semibold text-white mb-2">Mobile Tickets</h3>
            <p className="text-sm text-zinc-500">
              Get e-tickets sent directly to your phone - no printing needed
            </p>
          </div>
          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              ✨
            </div>
            <h3 className="font-semibold text-white mb-2">VIP Experience</h3>
            <p className="text-sm text-zinc-500">
              Upgrade to VIP for exclusive access, premium seating, and meet & greets
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-2xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Hosting an Event?
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-6">
            Partner with us to sell tickets and promote your events to millions of viewers across our TV network and digital platforms
          </p>
          <Link
            href="/dashboard"
            className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </main>
  );
}
