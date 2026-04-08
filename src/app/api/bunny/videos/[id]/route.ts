import { NextResponse } from "next/server";

const BUNNY_API_BASE = "https://video.bunnycdn.com";
const LIBRARY_ID = process.env.BUNNY_LIBRARY_ID || process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID;
const API_KEY = process.env.BUNNY_API_KEY;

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

// GET /api/bunny/videos/[id] - Get specific video details
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!API_KEY) {
      return NextResponse.json(
        { error: "Bunny API key not configured" },
        { status: 500 }
      );
    }

    const { id } = await params;
    const video = await bunnyApi(`/videos/${id}`);
    
    // Generate stream URLs
    const pullZone = process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE;
    const streamUrls = {
      hls: `https://${pullZone}/${video.guid}/playlist.m3u8`,
      thumbnail: video.thumbnailFileName 
        ? `https://${pullZone}/${video.guid}/${video.thumbnailFileName}`
        : null,
      preview: `https://${pullZone}/${video.guid}/preview.webp`,
    };
    
    return NextResponse.json({ 
      success: true, 
      video: {
        ...video,
        streamUrls,
      }
    });
  } catch (error) {
    console.error("Error fetching video:", error);
    return NextResponse.json(
      { error: "Failed to fetch video", details: (error as Error).message },
      { status: 500 }
    );
  }
}

// PUT /api/bunny/videos/[id] - Update video
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!API_KEY) {
      return NextResponse.json(
        { error: "Bunny API key not configured" },
        { status: 500 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const video = await bunnyApi(`/videos/${id}`, {
      method: "POST",
      body: JSON.stringify(body),
    });

    return NextResponse.json({ 
      success: true, 
      video 
    });
  } catch (error) {
    console.error("Error updating video:", error);
    return NextResponse.json(
      { error: "Failed to update video", details: (error as Error).message },
      { status: 500 }
    );
  }
}

// DELETE /api/bunny/videos/[id] - Delete video
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!API_KEY) {
      return NextResponse.json(
        { error: "Bunny API key not configured" },
        { status: 500 }
      );
    }

    const { id } = await params;
    await bunnyApi(`/videos/${id}`, {
      method: "DELETE",
    });

    return NextResponse.json({ 
      success: true,
      message: "Video deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting video:", error);
    return NextResponse.json(
      { error: "Failed to delete video", details: (error as Error).message },
      { status: 500 }
    );
  }
}
