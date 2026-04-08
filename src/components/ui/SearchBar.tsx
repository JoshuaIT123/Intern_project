"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchContent } from "@/lib/data";
import { Video } from "@/types/video";

interface SearchBarProps {
  className?: string;
}

export default function SearchBar({ className = "" }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Video[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchContent(query);
      setResults(searchResults.slice(0, 5));
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/browse?q=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
      setQuery("");
    }
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsOpen(false), 200)}
            placeholder="Search movies, shows..."
            className="w-full sm:w-64 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-full text-white text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-zinc-500"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </form>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-800 rounded-lg shadow-xl z-50 overflow-hidden">
          {results.map((video) => (
            <Link
              key={video.id}
              href={`/watch?video=${video.id}`}
              className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-700 transition-colors"
              onClick={() => {
                setIsOpen(false);
                setQuery("");
              }}
            >
              <div className="w-16 aspect-video bg-zinc-700 rounded overflow-hidden shrink-0">
                {video.thumbnailUrl ? (
                  <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xl">🎬</div>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-white font-medium truncate">{video.title}</p>
                <p className="text-zinc-400 text-xs">{video.category} • {video.releaseYear}</p>
              </div>
            </Link>
          ))}
          <Link
            href={`/browse?q=${encodeURIComponent(query)}`}
            className="block px-4 py-3 text-center text-cyan-400 hover:bg-zinc-700 transition-colors border-t border-zinc-700"
            onClick={() => {
              setIsOpen(false);
              setQuery("");
            }}
          >
            See all results
          </Link>
        </div>
      )}
    </div>
  );
}
