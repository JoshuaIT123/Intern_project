"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";

export default function StreamPage() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [streamTitle, setStreamTitle] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("live-tv");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startStream = useCallback(async () => {
    setError(null);
    setIsLoading(true);
    
    try {
      // Check if browser supports getUserMedia
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Your browser doesn't support camera access. Please use Chrome, Firefox, or Edge.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user"
        },
        audio: true,
      });
      
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        // Ensure video plays
        await videoRef.current.play().catch(console.error);
      }
      
      setIsStreaming(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      let message = "Could not access camera.";
      
      if (err instanceof Error) {
        if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
          message = "Camera permission denied. Please allow camera access in your browser settings and refresh the page.";
        } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
          message = "No camera found. Please connect a camera device.";
        } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
          message = "Camera is already in use by another application. Please close other apps using your camera.";
        } else {
          message = err.message;
        }
      }
      
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setIsStreaming(false);
    setError(null);
  }, []);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Go Live</h1>
            <p className="text-zinc-400 mt-1">Start broadcasting to your audience</p>
          </div>
          <Link 
            href="/dashboard" 
            className="px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700 transition-colors text-sm"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Preview Area */}
          <div className="lg:col-span-2 space-y-4">
            <div className="aspect-video bg-zinc-900 rounded-xl overflow-hidden relative border border-zinc-800">
              {error && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/95 z-20">
                  <div className="text-center px-6 max-w-md">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-500/20 flex items-center justify-center">
                      <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <p className="text-zinc-300 mb-4">{error}</p>
                    <button
                      onClick={() => setError(null)}
                      className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}
              
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 z-10">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-zinc-400">Accessing camera...</p>
                  </div>
                </div>
              )}
              
              {isStreaming ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-zinc-500">
                  <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p className="text-lg">Camera preview will appear here</p>
                  <p className="text-sm text-zinc-600 mt-2">Click "Start Streaming" to begin</p>
                </div>
              )}
              
              {isStreaming && (
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="w-3 h-3 bg-rose-500 rounded-full animate-pulse" />
                  <span className="px-3 py-1 bg-rose-600 text-white text-sm font-bold rounded">
                    LIVE
                  </span>
                </div>
              )}
            </div>

            {/* Stream Controls */}
            <div className="flex flex-col sm:flex-row gap-4">
              {!isStreaming ? (
                <button
                  onClick={startStream}
                  disabled={isLoading}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Starting...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Start Streaming
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={stopStream}
                  className="flex-1 px-6 py-4 bg-zinc-700 text-white rounded-xl font-semibold hover:bg-rose-600 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                  </svg>
                  End Stream
                </button>
              )}
            </div>
          </div>

          {/* Stream Settings */}
          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
              <h2 className="text-lg font-semibold mb-4">Stream Settings</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Stream Title</label>
                  <input
                    type="text"
                    value={streamTitle}
                    onChange={(e) => setStreamTitle(e.target.value)}
                    placeholder="Enter stream title..."
                    className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-colors"
                  >
                    <option value="live-tv">Live TV</option>
                    <option value="news">News</option>
                    <option value="sports">Sports</option>
                    <option value="entertainment">Entertainment</option>
                    <option value="music">Music</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Quality</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="px-3 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium">720p</button>
                    <button className="px-3 py-2 bg-zinc-800 text-zinc-400 rounded-lg text-sm hover:bg-zinc-700 transition-colors">1080p</button>
                    <button className="px-3 py-2 bg-zinc-800 text-zinc-400 rounded-lg text-sm hover:bg-zinc-700 transition-colors">4K</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
              <h2 className="text-lg font-semibold mb-4">Stream Info</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Status</span>
                  <span className={isStreaming ? "text-emerald-400 font-medium" : "text-zinc-500"}>
                    {isStreaming ? "Streaming" : "Offline"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Duration</span>
                  <span className="text-zinc-300 font-mono">00:00:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Bitrate</span>
                  <span className="text-zinc-300">4.5 Mbps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Viewers</span>
                  <span className="text-zinc-300">0</span>
                </div>
              </div>
            </div>

            <div className="bg-cyan-900/20 border border-cyan-700/30 rounded-xl p-4">
              <p className="text-sm text-cyan-200">
                <strong>Tip:</strong> Make sure to allow camera permissions when prompted. If denied, check your browser settings to re-enable access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
