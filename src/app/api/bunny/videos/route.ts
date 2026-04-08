import { NextResponse } from "next/server";

const BUNNY_API_BASE = "https://video.bunnycdn.com";
const LIBRARY_ID = process.env.BUNNY_LIBRARY_ID || process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID;
const API_KEY = process.env.BUNNY_API_KEY;

// Helper function for bunny.net API calls
async function bunnyApi(endpoint: string, options: RequestInit = {}) {
  const url = `${BUNNY_API_BASE}/library/${LIBRARY_ID}${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      "AccessKey": API_KEY || "",
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Bunny API error: ${response.status} - ${error}`);
  }

  return response.json();
}

// GET /api/bunny/videos - List all videos
export async function GET() {
  try {
    if (!API_KEY) {
      return NextResponse.json(
        { error: "Bunny API key not configured" },
        { status: 500 }
      );
    }

    const videos = await bunnyApi("/videos");
    
    return NextResponse.json({ 
      success: true, 
      videos: videos.items || videos 
    });
  } catch (error) {
    console.error("Error fetching videos:", error);
    return NextResponse.json(
      { error: "Failed to fetch videos", details: (error as Error).message },
      { status: 500 }
    );
  }
}

// POST /api/bunny/videos - Create video entry (for uploads)
export async function POST(request: Request) {
  try {
    if (!API_KEY) {
      return NextResponse.json(
        { error: "Bunny API key not configured" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { title, collectionId } = body;

    const video = await bunnyApi("/videos", {
      method: "POST",
      body: JSON.stringify({
        title: title || "Untitled Video",
        collectionId: collectionId || "",
      }),
    });

    return NextResponse.json({ 
      success: true, 
      video 
    });
  } catch (error) {
    console.error("Error creating video:", error);
    return NextResponse.json(
      { error: "Failed to create video", details: (error as Error).message },
      { status: 500 }
    );
  }
}
