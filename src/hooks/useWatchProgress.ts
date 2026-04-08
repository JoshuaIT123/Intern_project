"use client";

import { useState, useEffect } from "react";

export interface WatchProgress {
  videoId: string;
  currentTime: number;
  duration: number;
  lastWatched: number;
}

const STORAGE_KEY = "tv_platform_watch_progress";

export function useWatchProgress() {
  const [progress, setProgress] = useState<WatchProgress[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setProgress(JSON.parse(stored));
      } catch {
        setProgress([]);
      }
    }
  }, []);

  const saveProgress = (videoId: string, currentTime: number, duration: number) => {
    if (duration <= 0) return;
    
    const newProgress: WatchProgress = {
      videoId,
      currentTime,
      duration,
      lastWatched: Date.now(),
    };

    setProgress(prev => {
      const filtered = prev.filter(p => p.videoId !== videoId);
      const updated = [...filtered, newProgress];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const getProgress = (videoId: string): WatchProgress | undefined => {
    return progress.find(p => p.videoId === videoId);
  };

  const getContinueWatching = (limit = 6): WatchProgress[] => {
    return [...progress]
      .filter(p => p.currentTime > 0 && p.currentTime < p.duration * 0.95)
      .sort((a, b) => b.lastWatched - a.lastWatched)
      .slice(0, limit);
  };

  const clearProgress = (videoId?: string) => {
    if (videoId) {
      setProgress(prev => {
        const updated = prev.filter(p => p.videoId !== videoId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    } else {
      setProgress([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return {
    progress,
    saveProgress,
    getProgress,
    getContinueWatching,
    clearProgress,
  };
}
