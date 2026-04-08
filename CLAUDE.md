# TV Platform

A streaming platform built with Next.js 16, featuring live TV channels and video-on-demand streaming powered by bunny.net.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS 4
- **Streaming**: bunny.net (HLS)
- **Player**: hls.js

## Getting Started

1. Copy `.env.local.example` to `.env.local`
2. Configure your bunny.net credentials:
   - `NEXT_PUBLIC_BUNNY_LIBRARY_ID` - Your bunny.net library ID
   - `NEXT_PUBLIC_BUNNY_PULL_ZONE` - Your CDN pull zone URL
   - `BUNNY_API_KEY` - (optional) API key for server-side operations

3. Run the development server:
   ```bash
   npm run dev
   ```

## Demo Credentials

- **Admin**: admin@tvplatform.com / admin123
- **Manager**: manager@tvplatform.com / manager123

## Features

- Live TV streaming via bunny.net
- Video on demand (VOD)
- Search functionality
- Continue watching with progress tracking
- My List (favorites)
- User authentication & role-based access
- Dashboard for content management

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (home)/            # Home page route group
│   ├── api/               # API routes
│   ├── browse/            # Browse content
│   ├── category/          # Category pages (dynamic)
│   ├── dashboard/         # Admin dashboard
│   ├── live/              # Live TV
│   ├── login/             # Authentication
│   ├── my-list/           # User's saved content
│   ├── profile/           # User profile
│   ├── shows/             # TV shows
│   ├── stream/            # Live streaming
│   └── watch/             # Video player
├── components/
│   ├── layout/            # Header, Footer
│   └── ui/                # VideoPlayer, ContentCards, SearchBar
├── hooks/
│   ├── useAuth.ts         # Authentication
│   ├── useLocalStorage.ts # Local storage
│   └── useWatchProgress.ts# Watch progress tracking
├── lib/
│   ├── api.ts             # API helpers
│   ├── data.ts            # Static data & helpers
│   └── utils.ts           # Utility functions
└── types/
    └── video.ts           # TypeScript definitions
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| NEXT_PUBLIC_BUNNY_LIBRARY_ID | Bunny.net library ID |
| NEXT_PUBLIC_BUNNY_PULL_ZONE | CDN pull zone URL |
| BUNNY_API_KEY | (optional) API key for server operations |

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
