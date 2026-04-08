"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import VideoPlayer from "@/components/ui/VideoPlayer";
import { getChannelById, getVideoById } from "@/lib/data";

function WatchContent() {
  const searchParams = useSearchParams();
  const channelId = searchParams.get("channel");
  const videoId = searchParams.get("video");

  const content = channelId 
    ? getChannelById(channelId) 
    : videoId 
    ? getVideoById(videoId) 
    : null;

  if (!content) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Content Not Found</h1>
          <p className="text-zinc-400 mb-6">The requested channel or video could not be found.</p>
          <Link href="/browse" className="text-blue-400 hover:text-blue-300">
            Browse Available Content →
          </Link>
        </div>
      </div>
    );
  }

  const isLive = "isLive" in content && content.isLive;
  const title = isLive ? (content as { name: string }).name : (content as { title: string }).title;
  const description = isLive 
    ? (content as { description: string }).description 
    : (content as { description: string }).description;

  return (
    <main className="flex-1">
      {/* Video Player */}
      <div className="w-full bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="aspect-video">
            <VideoPlayer
              src={content.hlsUrl}
              poster={isLive ? undefined : (content as { posterUrl?: string }).posterUrl}
              autoPlay
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Content Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-start gap-4">
          {isLive && (
            <span className="px-3 py-1 bg-red-600 text-white text-sm font-bold rounded shrink-0">
              LIVE
            </span>
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">{title}</h1>
            <p className="text-zinc-400">{description}</p>
            
            {isLive && (content as { currentProgram?: string }).currentProgram && (
              <div className="mt-4 text-sm">
                <p className="text-zinc-300">
                  <span className="text-zinc-500">Now Playing:</span>{" "}
                  {(content as { currentProgram?: string }).currentProgram}
                </p>
                {(content as { nextProgram?: string }).nextProgram && (
                  <p className="text-zinc-500 mt-1">
                    Up Next: {(content as { nextProgram?: string }).nextProgram}
                  </p>
                )}
              </div>
            )}
            
            {!isLive && (content as { releaseYear?: number }).releaseYear && (
              <p className="mt-4 text-sm text-zinc-500">
                Released: {(content as { releaseYear?: number }).releaseYear}
              </p>
            )}
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8 pt-6 border-t border-zinc-800">
          <Link 
            href={isLive ? "/live" : "/browse"}
            className="text-blue-400 hover:text-blue-300"
          >
            ← Back to {isLive ? "Live TV" : "Browse"}
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function WatchPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    }>
      <WatchContent />
    </Suspense>
  );
}
