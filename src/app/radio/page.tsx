"use client";

import { useState } from "react";
import Link from "next/link";

const radioStations = [
  { 
    id: "next", 
    name: "Next Radio", 
    frequency: "106.1 FM", 
    location: "Kampala",
    genre: "Hits & Big Interviews", 
    color: "from-cyan-500 to-blue-600",
    nowPlaying: "Morning Xpress with Lucky, Dero & Fyfe",
    description: "Informative & exciting pioneer audio-visual radio known for big hits and big interviews with a loyal community.",
    schedule: [
      { time: "06:00 - 10:00", show: "Morning Xpress" },
      { time: "10:00 - 14:00", show: "Mid Morning Show" },
      { time: "14:00 - 19:00", show: "Evening Drive" },
      { time: "19:00 - 22:00", show: "Night Beats" },
    ]
  },
  { 
    id: "pulse", 
    name: "Pulse Radio", 
    frequency: "Online Streaming", 
    location: "Nationwide",
    genre: "Youth & Entertainment", 
    color: "from-pink-500 to-rose-600",
    nowPlaying: "Afro Beats Mix - DJ Khaled",
    description: "Internet audio-visual radio curated for the entertainment, engagement, empowerment and education of the youth.",
    schedule: [
      { time: "06:00 - 10:00", show: "Pulse Breakfast" },
      { time: "10:00 - 14:00", show: "Campus Vibe" },
      { time: "14:00 - 18:00", show: "Trending Now" },
      { time: "18:00 - 22:00", show: "Party Mix" },
    ]
  },
  { 
    id: "sanyuka", 
    name: "Sanyuka Radio", 
    frequency: "100.2 FM", 
    location: "Kampala",
    genre: "Local Music & Culture", 
    color: "from-yellow-500 to-orange-600",
    nowPlaying: "Music Jam - Live Request Show",
    description: "The home of authentic Ugandan music, culture and entertainment. Connect with your roots.",
    schedule: [
      { time: "06:00 - 09:00", show: "Morning Coffee" },
      { time: "09:00 - 12:00", show: "Tunnyuke Show" },
      { time: "12:00 - 15:00", show: "Lunch Request" },
      { time: "15:00 - 19:00", show: "Evening Jam" },
    ]
  },
];

export default function RadioPage() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [volume, setVolume] = useState(75);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Live Radio</h1>
            <p className="text-zinc-400 mt-1">Stream East Africa's top radio stations anywhere, anytime</p>
          </div>
          <Link 
            href="/" 
            className="px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700 transition-colors text-sm"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Now Playing Bar */}
        {playing && (
          <div className="mb-8 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-3xl">
                📻
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-cyan-200 text-sm">Now Playing</p>
                <h3 className="text-xl font-bold text-white">
                  {radioStations.find(s => s.id === playing)?.name}
                </h3>
                <p className="text-white/80 text-sm">
                  {radioStations.find(s => s.id === playing)?.nowPlaying}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(parseInt(e.target.value))}
                    className="w-24 accent-white"
                  />
                </div>
                <button
                  onClick={() => setPlaying(null)}
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Radio Stations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {radioStations.map((station) => (
            <div
              key={station.id}
              className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-500/50 transition-all group"
            >
              {/* Station Header */}
              <div className={`h-32 bg-gradient-to-br ${station.color} p-6 flex items-center justify-between`}>
                <div className="text-5xl">📻</div>
                <button
                  onClick={() => setPlaying(playing === station.id ? null : station.id)}
                  className="w-14 h-14 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full flex items-center justify-center transition-all group-hover:scale-110"
                >
                  {playing === station.id ? (
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  ) : (
                    <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="p-6">
                {/* Station Info */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white">{station.name}</h3>
                    {playing === station.id && (
                      <span className="px-2 py-0.5 bg-rose-500 text-white text-xs rounded-full animate-pulse">
                        LIVE
                      </span>
                    )}
                  </div>
                  <p className="text-cyan-400 font-medium">{station.frequency}</p>
                  <p className="text-zinc-500 text-sm">{station.location} • {station.genre}</p>
                </div>

                {/* Now Playing */}
                <div className="bg-zinc-800/50 rounded-lg p-3 mb-4">
                  <p className="text-xs text-zinc-500 mb-1">Now Playing</p>
                  <p className="text-white text-sm font-medium flex items-center gap-2">
                    {playing === station.id && (
                      <span className="flex items-center gap-1">
                        {[...Array(3)].map((_, i) => (
                          <span
                            key={i}
                            className="w-1 bg-cyan-500 rounded-full animate-pulse"
                            style={{ height: '12px', animationDelay: `${i * 0.2}s` }}
                          />
                        ))}
                      </span>
                    )}
                    {station.nowPlaying}
                  </p>
                </div>

                {/* Description */}
                <p className="text-zinc-400 text-sm mb-4">{station.description}</p>

                {/* Schedule */}
                <div>
                  <h4 className="text-sm font-semibold text-white mb-2">Today's Schedule</h4>
                  <div className="space-y-2">
                    {station.schedule.map((item, index) => (
                      <div 
                        key={index} 
                        className="flex items-center justify-between text-sm py-2 border-b border-zinc-800 last:border-0"
                      >
                        <span className="text-zinc-500 font-mono">{item.time}</span>
                        <span className="text-zinc-300">{item.show}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-2xl mb-3">
              📱
            </div>
            <h3 className="font-semibold text-white mb-1">Mobile Apps</h3>
            <p className="text-sm text-zinc-500">Download our apps for iOS and Android to listen on the go</p>
          </div>
          <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-2xl mb-3">
              🎙️
            </div>
            <h3 className="font-semibold text-white mb-1">Request a Song</h3>
            <p className="text-sm text-zinc-500">Call in or tweet your requests using #NextRadioRequests</p>
          </div>
          <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-2xl mb-3">
              🎧
            </div>
            <h3 className="font-semibold text-white mb-1">Podcasts</h3>
            <p className="text-sm text-zinc-500">Catch up on missed shows with our podcast archive</p>
          </div>
        </div>
      </div>
    </main>
  );
}
