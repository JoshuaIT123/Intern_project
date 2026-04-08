# TV Platform - Next.js Streaming Application

A modern streaming platform built with Next.js, featuring live TV channels and video-on-demand powered by bunny.net streaming.

## Features

- **Live TV Streaming**: Watch live channels with HLS streaming
- **Video on Demand**: Browse and watch movies and shows
- **Adaptive Streaming**: HLS.js for smooth playback across devices
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Optimized for viewing in low-light environments

## Bunny.net Integration

This platform uses bunny.net Stream for video delivery. Configure your environment variables:

```env
NEXT_PUBLIC_BUNNY_LIBRARY_ID=your_library_id
NEXT_PUBLIC_BUNNY_PULL_ZONE=your-pull-zone.b-cdn.net
```

See `.env.local.example` for details.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000
