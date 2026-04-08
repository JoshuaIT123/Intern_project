import { Video, LiveChannel, Category } from "@/types/video";

// bunny.net configuration - replace with your actual values
export const BUNNY_CONFIG = {
  libraryId: process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID || "123456",
  pullZoneUrl: process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE || "your-pull-zone.b-cdn.net",
  apiKey: process.env.BUNNY_API_KEY,
};

// Helper to generate bunny.net HLS URLs
export function generateHlsUrl(videoId: string): string {
  return `https://${BUNNY_CONFIG.pullZoneUrl}/${videoId}/playlist.m3u8`;
}

export function generateThumbnailUrl(videoId: string, thumbnailName: string = "thumbnail.jpg"): string {
  return `https://${BUNNY_CONFIG.pullZoneUrl}/${videoId}/${thumbnailName}`;
}

export function generatePosterUrl(videoId: string): string {
  return `https://${BUNNY_CONFIG.pullZoneUrl}/${videoId}/preview.webp`;
}

// Categories
export const categories: Category[] = [
  { id: "1", name: "Live TV", slug: "live-tv" },
  { id: "2", name: "Movies", slug: "movies" },
  { id: "3", name: "TV Shows", slug: "tv-shows" },
  { id: "4", name: "Sports", slug: "sports" },
  { id: "5", name: "News", slug: "news" },
  { id: "6", name: "Documentaries", slug: "documentaries" },
];

// Live TV Channels (using sample video IDs - replace with your bunny.net video IDs)
export const liveChannels: LiveChannel[] = [
  {
    id: "ch1",
    name: "Global News 24",
    description: "24/7 breaking news coverage from around the world",
    logoUrl: "/channels/news24.png",
    category: "news",
    videoId: "sample-live-1",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("sample-live-1"),
    isLive: true,
    currentProgram: "Evening News Live",
    nextProgram: "Night Edition",
  },
  {
    id: "ch2",
    name: "Sports Central",
    description: "Live sports events and highlights",
    logoUrl: "/channels/sports.png",
    category: "sports",
    videoId: "sample-live-2",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("sample-live-2"),
    isLive: true,
    currentProgram: "Premier League Live",
    nextProgram: "Post-Match Analysis",
  },
  {
    id: "ch3",
    name: "Movie Hub",
    description: "Classic and blockbuster movies 24/7",
    logoUrl: "/channels/movies.png",
    category: "movies",
    videoId: "sample-live-3",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("sample-live-3"),
    isLive: true,
    currentProgram: "Action Movie Marathon",
    nextProgram: "Comedy Hour",
  },
  {
    id: "ch4",
    name: "Documentary Plus",
    description: "Award-winning documentaries",
    logoUrl: "/channels/docs.png",
    category: "documentaries",
    videoId: "sample-live-4",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("sample-live-4"),
    isLive: true,
    currentProgram: "Nature's Wonders",
    nextProgram: "History Uncovered",
  },
  {
    id: "ch5",
    name: "Music TV",
    description: "Non-stop music videos and concerts",
    logoUrl: "/channels/music.png",
    category: "entertainment",
    videoId: "sample-live-5",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("sample-live-5"),
    isLive: true,
    currentProgram: "Top 40 Countdown",
    nextProgram: "Indie Spotlight",
  },
  {
    id: "ch6",
    name: "Kids Zone",
    description: "Safe and educational kids content",
    logoUrl: "/channels/kids.png",
    category: "kids",
    videoId: "sample-live-6",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("sample-live-6"),
    isLive: true,
    currentProgram: "Cartoon Adventures",
    nextProgram: "Learning Time",
  },
];

// Video on Demand content (replace video IDs with your bunny.net video IDs)
export const vodContent: Video[] = [
  {
    id: "v1",
    title: "The Adventure Begins",
    description: "An epic journey across uncharted territories",
    thumbnailUrl: generateThumbnailUrl("vid-001"),
    posterUrl: generatePosterUrl("vid-001"),
    duration: 7200,
    category: "movies",
    releaseYear: 2024,
    rating: "PG-13",
    videoId: "vid-001",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-001"),
  },
  {
    id: "v2",
    title: "Mystery at Midnight",
    description: "A thrilling detective story",
    thumbnailUrl: generateThumbnailUrl("vid-002"),
    posterUrl: generatePosterUrl("vid-002"),
    duration: 5400,
    category: "movies",
    releaseYear: 2023,
    rating: "R",
    videoId: "vid-002",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-002"),
  },
  {
    id: "v3",
    title: "Tech Revolution",
    description: "How AI is changing our world",
    thumbnailUrl: generateThumbnailUrl("vid-003"),
    posterUrl: generatePosterUrl("vid-003"),
    duration: 3600,
    category: "documentaries",
    releaseYear: 2024,
    videoId: "vid-003",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-003"),
  },
  {
    id: "v4",
    title: "Championship Finals",
    description: "The most intense match of the season",
    thumbnailUrl: generateThumbnailUrl("vid-004"),
    posterUrl: generatePosterUrl("vid-004"),
    duration: 9000,
    category: "sports",
    releaseYear: 2024,
    videoId: "vid-004",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-004"),
  },
  {
    id: "v5",
    title: "Breaking: Major Event",
    description: "Exclusive coverage of today's headlines",
    thumbnailUrl: generateThumbnailUrl("vid-005"),
    posterUrl: generatePosterUrl("vid-005"),
    duration: 1800,
    category: "news",
    releaseYear: 2024,
    videoId: "vid-005",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-005"),
  },
  {
    id: "v6",
    title: "Comedy Night Special",
    description: "Laugh out loud with top comedians",
    thumbnailUrl: generateThumbnailUrl("vid-006"),
    posterUrl: generatePosterUrl("vid-006"),
    duration: 4800,
    category: "tv-shows",
    releaseYear: 2024,
    videoId: "vid-006",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-006"),
  },
  {
    id: "v7",
    title: "Ocean Depths",
    description: "Exploring the mysterious underwater world",
    thumbnailUrl: generateThumbnailUrl("vid-007"),
    posterUrl: generatePosterUrl("vid-007"),
    duration: 5400,
    category: "documentaries",
    releaseYear: 2024,
    videoId: "vid-007",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-007"),
  },
  {
    id: "v8",
    title: "Street Racing Champions",
    description: "High-octane racing action",
    thumbnailUrl: generateThumbnailUrl("vid-008"),
    posterUrl: generatePosterUrl("vid-008"),
    duration: 7200,
    category: "sports",
    releaseYear: 2023,
    videoId: "vid-008",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-008"),
  },
  {
    id: "v9",
    title: "The Last Stand",
    description: "An action-packed survival thriller",
    thumbnailUrl: generateThumbnailUrl("vid-009"),
    posterUrl: generatePosterUrl("vid-009"),
    duration: 8400,
    category: "movies",
    releaseYear: 2024,
    rating: "R",
    videoId: "vid-009",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-009"),
  },
  {
    id: "v10",
    title: "World News Today",
    description: "Your daily dose of global news",
    thumbnailUrl: generateThumbnailUrl("vid-010"),
    posterUrl: generatePosterUrl("vid-010"),
    duration: 3600,
    category: "news",
    releaseYear: 2024,
    videoId: "vid-010",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-010"),
  },
  {
    id: "v11",
    title: "Space Odyssey",
    description: "Journey through the cosmos",
    thumbnailUrl: generateThumbnailUrl("vid-011"),
    posterUrl: generatePosterUrl("vid-011"),
    duration: 6600,
    category: "documentaries",
    releaseYear: 2024,
    videoId: "vid-011",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-011"),
  },
  {
    id: "v12",
    title: "Stand-Up Comedy Special",
    description: "Hilarious jokes from top comedians",
    thumbnailUrl: generateThumbnailUrl("vid-012"),
    posterUrl: generatePosterUrl("vid-012"),
    duration: 5400,
    category: "tv-shows",
    releaseYear: 2024,
    videoId: "vid-012",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-012"),
  },
  {
    id: "v13",
    title: "Epic Goals Collection",
    description: "The best goals from around the world",
    thumbnailUrl: generateThumbnailUrl("vid-013"),
    posterUrl: generatePosterUrl("vid-013"),
    duration: 4800,
    category: "sports",
    releaseYear: 2024,
    videoId: "vid-013",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-013"),
  },
  {
    id: "v14",
    title: "Romance in Paris",
    description: "A love story set in the city of lights",
    thumbnailUrl: generateThumbnailUrl("vid-014"),
    posterUrl: generatePosterUrl("vid-014"),
    duration: 7200,
    category: "movies",
    releaseYear: 2024,
    rating: "PG-13",
    videoId: "vid-014",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-014"),
  },
  {
    id: "v15",
    title: "Market Watch",
    description: "Latest financial news and analysis",
    thumbnailUrl: generateThumbnailUrl("vid-015"),
    posterUrl: generatePosterUrl("vid-015"),
    duration: 2400,
    category: "news",
    releaseYear: 2024,
    videoId: "vid-015",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-015"),
  },
  {
    id: "v16",
    title: "Wild Africa",
    description: "Life in the African savanna",
    thumbnailUrl: generateThumbnailUrl("vid-016"),
    posterUrl: generatePosterUrl("vid-016"),
    duration: 5400,
    category: "documentaries",
    releaseYear: 2023,
    videoId: "vid-016",
    libraryId: BUNNY_CONFIG.libraryId,
    hlsUrl: generateHlsUrl("vid-016"),
  },
];

// Helper functions
export function getLiveChannels(): LiveChannel[] {
  return liveChannels;
}

export function getChannelById(id: string): LiveChannel | undefined {
  return liveChannels.find((ch) => ch.id === id);
}

export function getVodContent(): Video[] {
  return vodContent;
}

export function getVideoById(id: string): Video | undefined {
  return vodContent.find((v) => v.id === id);
}

export function getContentByCategory(category: string): Video[] {
  return vodContent.filter((v) => v.category === category);
}

export function searchContent(query: string): Video[] {
  const lowercaseQuery = query.toLowerCase();
  return vodContent.filter(
    (v) =>
      v.title.toLowerCase().includes(lowercaseQuery) ||
      v.description.toLowerCase().includes(lowercaseQuery)
  );
}
