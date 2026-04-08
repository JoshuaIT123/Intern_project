"use client";

import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export default function LivePage() {
  const { t } = useLanguage();
  const [isLive, setIsLive] = useState(true);
  const [viewerCount, setViewerCount] = useState(1247);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Simulate live viewer count changes
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount((prev) => {
        const change = Math.floor(Math.random() * 20) - 10;
        return Math.max(1000, prev + change);
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const liveStreams = [
    {
      id: 1,
      title: "NextGen Africa News - Live",
      description: "Live news coverage from Eastern DRC",
      thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800",
      isLive: true,
    },
    {
      id: 2,
      title: "Community Talk Show",
      description: "Discussing local issues and solutions",
      thumbnail: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=800",
      isLive: false,
      scheduledTime: "14:00",
    },
    {
      id: 3,
      title: "Sports Highlights",
      description: "Latest sports news and analysis",
      thumbnail: "https://images.unsplash.com/photo-1461896836934- voices-of-africa?w=800",
      isLive: false,
      scheduledTime: "18:00",
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-3 h-3 bg-white rounded-full animate-pulse" />
            <span className="text-lg font-semibold uppercase tracking-wider">LIVE</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            {t("nav.live") || "Live"} {t("nav.streaming") || "Streaming"}
          </h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto">
            Watch our live broadcasts in real-time. Stay connected with the latest news, events, and programs.
          </p>
        </div>
      </section>

      {/* Main Live Player */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Player */}
            <div className="lg:col-span-2">
              <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
                {isLive ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <p className="text-white text-lg">Stream Starting...</p>
                      <p className="text-gray-400 text-sm mt-2">Connecting to live broadcast</p>
                    </div>
                  </div>
                ) : (
                  <video
                    ref={videoRef}
                    className="w-full h-full"
                    controls
                    poster="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920"
                  >
                    <source src="" type="application/x-mpegURL" />
                    Your browser does not support the video tag.
                  </video>
                )}
                
                {/* Live Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  LIVE
                </div>

                {/* Viewer Count */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm">
                  {viewerCount.toLocaleString()} watching
                </div>
              </div>

              {/* Stream Info */}
              <div className="mt-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  NextGen Africa News - Live Broadcast
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Real-time news coverage from across Eastern DRC. Join thousands of viewers staying informed.
                </p>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    Like
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    Share
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                    Save
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar - Other Streams */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">More Streams</h3>
              
              {liveStreams.map((stream) => (
                <div
                  key={stream.id}
                  className="flex gap-4 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                >
                  <div className="relative w-32 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                    <img
                      src={stream.thumbnail}
                      alt={stream.title}
                      className="w-full h-full object-cover"
                    />
                    {stream.isLive ? (
                      <div className="absolute top-1 left-1 bg-red-600 text-white text-xs px-2 py-0.5 rounded">
                        LIVE
                      </div>
                    ) : (
                      <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                        {stream.scheduledTime}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-2">
                      {stream.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {stream.description}
                    </p>
                    {stream.isLive && (
                      <p className="text-xs text-red-600 mt-1">
                        {viewerCount.toLocaleString()} watching
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* Upcoming Schedule */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Upcoming</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-red-600 font-semibold">14:00</span>
                    <span className="text-gray-600 dark:text-gray-400">Community Talk Show</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-red-600 font-semibold">18:00</span>
                    <span className="text-gray-600 dark:text-gray-400">Sports Highlights</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-red-600 font-semibold">20:00</span>
                    <span className="text-gray-600 dark:text-gray-400">Evening News</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Weekly Schedule</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
              <div key={day} className="bg-white dark:bg-gray-700 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">{day}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>08:00</span>
                    <span>Morning News</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>14:00</span>
                    <span>Afternoon Show</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>20:00</span>
                    <span>Evening News</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
