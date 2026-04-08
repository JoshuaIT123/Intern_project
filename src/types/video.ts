// Type definitions for TV Platform with bunny.net streaming support

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  posterUrl?: string;
  duration: number;
  category: string;
  releaseYear: number;
  rating?: string;
  // bunny.net specific fields
  videoId: string;
  libraryId: string;
  hlsUrl: string;
  mp4Url?: string;
  isLive?: boolean;
}

export interface LiveChannel {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
  category: string;
  // bunny.net streaming
  videoId: string;
  libraryId: string;
  hlsUrl: string;
  isLive: true;
  currentProgram?: string;
  nextProgram?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

// bunny.net API response types
export interface BunnyVideo {
  guid: string;
  title: string;
  thumbnailFileName: string;
  transcodingMessages: string[];
}

export interface BunnyStreamConfig {
  libraryId: string;
  pullZoneUrl: string;
  apiKey?: string;
}
