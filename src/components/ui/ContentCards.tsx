"use client";

import Link from "next/link";
import { LiveChannel, Video } from "@/types/video";
import { useWatchProgress } from "@/hooks/useWatchProgress";

interface ChannelCardProps {
  channel: LiveChannel;
}

export function ChannelCard({ channel }: ChannelCardProps) {
  return (
    <Link
      href={`/watch?channel=${channel.id}`}
      className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
    >
      <div className="aspect-video relative bg-zinc-800">
        {channel.logoUrl ? (
          <img
            src={channel.logoUrl}
            alt={channel.name}
            className="w-full h-full object-contain p-4"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">
            📺
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold rounded">
            LIVE
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
          {channel.name}
        </h3>
        <p className="text-sm text-zinc-400 mt-1 line-clamp-2">
          {channel.description}
        </p>
        {channel.currentProgram && (
          <p className="text-xs text-zinc-500 mt-2">
            Now: {channel.currentProgram}
          </p>
        )}
      </div>
    </Link>
  );
}

interface VideoCardProps {
  video: Video;
  showProgress?: boolean;
}

export function VideoCard({ video, showProgress = false }: VideoCardProps) {
  const { getProgress } = useWatchProgress();
  const progress = showProgress ? getProgress(video.videoId) : undefined;
  const progressPercent = progress ? (progress.currentTime / progress.duration) * 100 : 0;

  return (
    <Link
      href={`/watch?video=${video.id}`}
      className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
    >
      <div className="aspect-video relative bg-zinc-800">
        {video.thumbnailUrl ? (
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">
            🎬
          </div>
        )}
        
        {progress && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-700">
            <div 
              className="h-full bg-cyan-500 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
        
        <div className="absolute bottom-2 right-2">
          <span className="px-2 py-1 bg-black/70 text-white text-xs rounded">
            {Math.floor(video.duration / 3600)}h {Math.floor((video.duration % 3600) / 60)}m
          </span>
        </div>
        {video.rating && (
          <div className="absolute top-2 left-2">
            <span className="px-2 py-1 bg-zinc-700 text-white text-xs rounded">
              {video.rating}
            </span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="p-3 bg-white text-black rounded-full hover:bg-zinc-200 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
          {video.title}
        </h3>
        <p className="text-sm text-zinc-400 mt-1 line-clamp-2">
          {video.description}
        </p>
        <p className="text-xs text-zinc-500 mt-2">
          {video.releaseYear} • {video.category}
        </p>
      </div>
    </Link>
  );
}
