"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { VideoCard } from "@/components/ui/ContentCards";
import { getVodContent } from "@/lib/data";
import { Video } from "@/types/video";

export default function MyListPage() {
  const [savedVideos, setSavedVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load saved videos from localStorage
    const savedIds = JSON.parse(localStorage.getItem("tv_platform_mylist") || "[]");
    const allVideos = getVodContent();
    const videos = allVideos.filter(v => savedIds.includes(v.id));
    setSavedVideos(videos);
    setIsLoading(false);
  }, []);

  const removeFromList = (videoId: string) => {
    const savedIds = JSON.parse(localStorage.getItem("tv_platform_mylist") || "[]");
    const newIds = savedIds.filter((id: string) => id !== videoId);
    localStorage.setItem("tv_platform_mylist", JSON.stringify(newIds));
    setSavedVideos(savedVideos.filter(v => v.id !== videoId));
  };

  if (isLoading) {
    return (
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[400px]">
          <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">My List</h1>
            <p className="text-zinc-400">
              {savedVideos.length} {savedVideos.length === 1 ? "title" : "titles"} saved
            </p>
          </div>
          <Link 
            href="/browse" 
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors"
          >
            + Add More
          </Link>
        </div>

        {savedVideos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {savedVideos.map((video) => (
              <div key={video.id} className="relative group">
                <VideoCard video={video} />
                <button
                  onClick={() => removeFromList(video.id)}
                  className="absolute top-2 right-2 p-2 bg-red-600/80 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  title="Remove from list"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-zinc-900/50 rounded-2xl">
            <div className="text-6xl mb-4">📺</div>
            <h2 className="text-xl font-semibold mb-2">Your list is empty</h2>
            <p className="text-zinc-400 mb-6">Start adding shows and movies you want to watch</p>
            <Link 
              href="/browse" 
              className="inline-block px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors"
            >
              Browse Content
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
