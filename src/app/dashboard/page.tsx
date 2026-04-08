"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { liveChannels as defaultChannels, vodContent as defaultVideos, generateHlsUrl, BUNNY_CONFIG } from "@/lib/data";
import { LiveChannel, Video } from "@/types/video";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, user, hasPermission } = useAuth();
  
  const [activeTab, setActiveTab] = useState("channels");
  const [channels, setChannels] = useState<LiveChannel[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  
  // Editing states
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    category: "",
    currentProgram: "",
    nextProgram: "",
  });
  
  // Add channel modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newChannel, setNewChannel] = useState({
    name: "",
    description: "",
    category: "live-tv",
    videoId: "",
  });

  // Load data from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedChannels = localStorage.getItem("tv_platform_channels");
      const savedVideos = localStorage.getItem("tv_platform_videos");
      
      if (savedChannels) {
        try {
          setChannels(JSON.parse(savedChannels));
        } catch {
          setChannels(defaultChannels);
        }
      } else {
        setChannels(defaultChannels);
      }
      
      if (savedVideos) {
        try {
          setVideos(JSON.parse(savedVideos));
        } catch {
          setVideos(defaultVideos);
        }
      } else {
        setVideos(defaultVideos);
      }
      
      setIsLoading(false);
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (!isLoading && typeof window !== 'undefined') {
      localStorage.setItem("tv_platform_channels", JSON.stringify(channels));
      localStorage.setItem("tv_platform_videos", JSON.stringify(videos));
    }
  }, [channels, videos, isLoading]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, router]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEdit = (channel: LiveChannel) => {
    if (!hasPermission("edit")) {
      showNotification("error", "You don't have permission to edit channels");
      return;
    }
    setIsEditing(channel.id);
    setEditForm({
      name: channel.name,
      description: channel.description,
      category: channel.category,
      currentProgram: channel.currentProgram || "",
      nextProgram: channel.nextProgram || "",
    });
  };

  const handleSave = async (channelId: string) => {
    if (!hasPermission("edit")) {
      showNotification("error", "You don't have permission to save changes");
      return;
    }
    
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setChannels(channels.map(ch => 
      ch.id === channelId 
        ? { ...ch, ...editForm }
        : ch
    ));
    setIsEditing(null);
    setIsSaving(false);
    showNotification("success", "Channel updated successfully");
  };

  const handleDelete = (channelId: string) => {
    if (!hasPermission("delete")) {
      showNotification("error", "You don't have permission to delete channels");
      return;
    }
    
    if (confirm("Are you sure you want to delete this channel?")) {
      setChannels(channels.filter(ch => ch.id !== channelId));
      showNotification("success", "Channel deleted");
    }
  };

  const handleAddChannel = async () => {
    if (!hasPermission("edit")) {
      showNotification("error", "You don't have permission to add channels");
      return;
    }

    if (!newChannel.name || !newChannel.videoId) {
      showNotification("error", "Channel name and Video ID are required");
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const channel: LiveChannel = {
      id: `ch-${Date.now()}`,
      name: newChannel.name,
      description: newChannel.description,
      logoUrl: `/channels/default.png`,
      category: newChannel.category,
      videoId: newChannel.videoId,
      libraryId: BUNNY_CONFIG.libraryId,
      hlsUrl: generateHlsUrl(newChannel.videoId),
      isLive: true,
      currentProgram: "Starting soon...",
    };

    setChannels([...channels, channel]);
    setShowAddModal(false);
    setNewChannel({ name: "", description: "", category: "live-tv", videoId: "" });
    setIsSaving(false);
    showNotification("success", "Channel added successfully");
  };

  const handleDeleteVideo = (videoId: string) => {
    if (!hasPermission("delete")) {
      showNotification("error", "You don't have permission to delete videos");
      return;
    }
    
    if (confirm("Are you sure you want to delete this video?")) {
      setVideos(videos.filter(v => v.id !== videoId));
      showNotification("success", "Video deleted");
    }
  };

  const handleResetData = () => {
    if (confirm("This will reset all data to defaults. Are you sure?")) {
      setChannels(defaultChannels);
      setVideos(defaultVideos);
      localStorage.removeItem("tv_platform_channels");
      localStorage.removeItem("tv_platform_videos");
      showNotification("success", "Data reset to defaults");
    }
  };

  // Loading state
  if (authLoading || isLoading) {
    return (
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
          <p className="text-zinc-400">Loading dashboard...</p>
        </div>
      </main>
    );
  }

  // Not authenticated - will redirect
  if (!isAuthenticated) {
    return (
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-zinc-400">Please log in to access the dashboard.</p>
          <Link href="/login" className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded-lg">
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  const stats = [
    { label: "Active Channels", value: channels.length, icon: "📺" },
    { label: "VOD Content", value: videos.length, icon: "🎬" },
    { label: "Total Views", value: "12.5K", icon: "👁️" },
    { label: "Live Viewers", value: "1.2K", icon: "🔴" },
  ];

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Notification */}
        {notification && (
          <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-lg shadow-lg ${
            notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
          } text-white max-w-sm animate-in fade-in slide-in-from-top-2`}>
            {notification.message}
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">TV Manager Dashboard</h1>
            <p className="text-zinc-400 mt-1">
              Welcome back, {user?.name} ({user?.role})
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {hasPermission("stream") && (
              <Link
                href="/stream"
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center gap-2 text-sm shadow-lg shadow-cyan-500/25"
              >
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Go Live
              </Link>
            )}
            <button
              onClick={handleResetData}
              className="px-4 py-2 bg-zinc-700 text-white rounded-lg font-medium hover:bg-zinc-600 transition-colors text-sm"
            >
              Reset Data
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-zinc-900 rounded-lg p-3 sm:p-4 lg:p-6">
              <div className="text-xl sm:text-2xl lg:text-3xl mb-1 sm:mb-2">{stat.icon}</div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold">{stat.value}</div>
              <div className="text-xs sm:text-sm text-zinc-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab("channels")}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium whitespace-nowrap text-sm ${
              activeTab === "channels"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            Live Channels ({channels.length})
          </button>
          <button
            onClick={() => setActiveTab("content")}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium whitespace-nowrap text-sm ${
              activeTab === "content"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            VOD ({videos.length})
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium whitespace-nowrap text-sm ${
              activeTab === "settings"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            Settings
          </button>
        </div>

        {/* Content */}
        {activeTab === "channels" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h2 className="text-lg sm:text-xl font-semibold">Live Channels</h2>
              {hasPermission("edit") && (
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  + Add Channel
                </button>
              )}
            </div>
            
            <div className="bg-zinc-900 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead className="bg-zinc-800">
                    <tr>
                      <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-medium text-zinc-400">Channel</th>
                      <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-medium text-zinc-400 hidden sm:table-cell">Category</th>
                      <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-medium text-zinc-400 hidden md:table-cell">Now Playing</th>
                      <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-medium text-zinc-400">Status</th>
                      <th className="px-3 sm:px-4 py-2 sm:py-3 text-right text-xs sm:text-sm font-medium text-zinc-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {channels.map((channel) => (
                      <tr key={channel.id} className="hover:bg-zinc-800/50">
                        <td className="px-3 sm:px-4 py-3 sm:py-4">
                          {isEditing === channel.id ? (
                            <input
                              type="text"
                              value={editForm.name}
                              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                              className="w-full px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-sm"
                              disabled={isSaving}
                            />
                          ) : (
                            <div>
                              <div className="font-medium text-sm sm:text-base">{channel.name}</div>
                              <div className="text-xs sm:text-sm text-zinc-500 sm:hidden">{channel.category}</div>
                            </div>
                          )}
                        </td>
                        <td className="px-3 sm:px-4 py-3 sm:py-4 text-xs sm:text-sm text-zinc-400 hidden sm:table-cell">
                          {channel.category}
                        </td>
                        <td className="px-3 sm:px-4 py-3 sm:py-4 hidden md:table-cell">
                          {isEditing === channel.id ? (
                            <input
                              type="text"
                              value={editForm.currentProgram}
                              onChange={(e) => setEditForm({ ...editForm, currentProgram: e.target.value })}
                              className="w-full px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-sm"
                              placeholder="Current program"
                              disabled={isSaving}
                            />
                          ) : (
                            <span className="text-xs sm:text-sm text-zinc-300">{channel.currentProgram || "-"}</span>
                          )}
                        </td>
                        <td className="px-3 sm:px-4 py-3 sm:py-4">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:py-1 bg-green-500/20 text-green-400 rounded text-xs font-medium">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            Live
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3 sm:py-4 text-right">
                          <div className="flex items-center justify-end gap-1 sm:gap-2">
                            {isEditing === channel.id ? (
                              <>
                                <button
                                  onClick={() => handleSave(channel.id)}
                                  disabled={isSaving}
                                  className="p-1 text-green-400 hover:bg-green-500/20 rounded disabled:opacity-50"
                                >
                                  {isSaving ? (
                                    <span className="w-4 h-4 border border-green-400 border-t-transparent rounded-full animate-spin block" />
                                  ) : (
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                </button>
                                <button
                                  onClick={() => setIsEditing(null)}
                                  disabled={isSaving}
                                  className="p-1 text-zinc-400 hover:bg-zinc-700 rounded"
                                >
                                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </>
                            ) : (
                              <>
                                <Link
                                  href={`/watch?channel=${channel.id}`}
                                  className="p-1 text-blue-400 hover:bg-blue-500/20 rounded"
                                  title="Preview"
                                >
                                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                  </svg>
                                </Link>
                                {hasPermission("edit") && (
                                  <button
                                    onClick={() => handleEdit(channel)}
                                    className="p-1 text-zinc-400 hover:bg-zinc-700 rounded"
                                    title="Edit"
                                  >
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                  </button>
                                )}
                                {hasPermission("delete") && (
                                  <button
                                    onClick={() => handleDelete(channel.id)}
                                    className="p-1 text-red-400 hover:bg-red-500/20 rounded"
                                    title="Delete"
                                  >
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "content" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h2 className="text-lg sm:text-xl font-semibold">Video on Demand</h2>
              {hasPermission("edit") && (
                <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  + Upload Video
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {videos.map((video) => (
                <div key={video.id} className="bg-zinc-900 rounded-lg overflow-hidden group">
                  <div className="aspect-video bg-zinc-800 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">🎬</div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Link
                        href={`/watch?video=${video.id}`}
                        className="p-2 bg-white text-black rounded-full hover:bg-zinc-200"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </Link>
                    </div>
                    <div className="absolute bottom-2 right-2">
                      <span className="px-2 py-1 bg-black/70 text-white text-xs rounded">
                        {Math.floor(video.duration / 3600)}h {Math.floor((video.duration % 3600) / 60)}m
                      </span>
                    </div>
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="font-medium text-sm sm:text-base truncate">{video.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">{video.category}</p>
                    <div className="flex gap-2 mt-3">
                      {hasPermission("edit") && (
                        <button className="flex-1 px-3 py-1 bg-zinc-800 text-xs sm:text-sm rounded hover:bg-zinc-700">
                          Edit
                        </button>
                      )}
                      {hasPermission("delete") && (
                        <button 
                          className="px-3 py-1 bg-red-500/20 text-red-400 text-xs sm:text-sm rounded hover:bg-red-500/30"
                          onClick={() => handleDeleteVideo(video.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="max-w-2xl">
            <div className="bg-zinc-900 rounded-lg p-4 sm:p-6 space-y-4 sm:space-y-6">
              <h2 className="text-lg sm:text-xl font-semibold">Platform Settings</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Platform Name</label>
                  <input
                    type="text"
                    defaultValue="TV Platform"
                    className="w-full px-3 sm:px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm sm:text-base focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Bunny.net Library ID</label>
                  <input
                    type="text"
                    placeholder="Enter your library ID"
                    defaultValue={BUNNY_CONFIG.libraryId}
                    className="w-full px-3 sm:px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm sm:text-base focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">CDN Pull Zone</label>
                  <input
                    type="text"
                    placeholder="your-zone.b-cdn.net"
                    defaultValue={BUNNY_CONFIG.pullZoneUrl}
                    className="w-full px-3 sm:px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm sm:text-base focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="pt-4 border-t border-zinc-800">
                  <button 
                    onClick={() => showNotification("success", "Settings saved")}
                    className="w-full px-4 py-2 sm:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base"
                  >
                    Save Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Channel Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-zinc-900 rounded-lg p-4 sm:p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg sm:text-xl font-semibold mb-4">Add New Channel</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Channel Name *</label>
                <input
                  type="text"
                  value={newChannel.name}
                  onChange={(e) => setNewChannel({ ...newChannel, name: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                  placeholder="e.g., Sports Channel"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Description</label>
                <textarea
                  value={newChannel.description}
                  onChange={(e) => setNewChannel({ ...newChannel, description: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                  rows={2}
                  placeholder="Brief description..."
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Category</label>
                <select
                  value={newChannel.category}
                  onChange={(e) => setNewChannel({ ...newChannel, category: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                >
                  <option value="live-tv">Live TV</option>
                  <option value="news">News</option>
                  <option value="sports">Sports</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="music">Music</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Bunny.net Video ID *</label>
                <input
                  type="text"
                  value={newChannel.videoId}
                  onChange={(e) => setNewChannel({ ...newChannel, videoId: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                  placeholder="Paste your video GUID here"
                />
                <p className="text-xs text-zinc-500 mt-1">
                  Find this in your bunny.net Stream Library
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 bg-zinc-800 text-white rounded-lg text-sm font-medium hover:bg-zinc-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddChannel}
                disabled={isSaving || !newChannel.name || !newChannel.videoId}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSaving ? "Adding..." : "Add Channel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
