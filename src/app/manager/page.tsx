"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

interface ContentItem {
  id: string;
  title: string;
  type: "video" | "article" | "live";
  status: "draft" | "published" | "archived" | "pending" | "upcoming";
  author: string;
  createdAt: string;
  views: number;
  category: string;
}

interface ScheduleItem {
  id: string;
  title: string;
  type: string;
  scheduledTime: string;
  duration: string;
  status: "upcoming" | "live" | "completed";
}

export default function ManagerDashboard() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, user, hasPermission } = useAuth();
  
  const [activeTab, setActiveTab] = useState("content");
  const [content, setContent] = useState<ContentItem[]>([]);
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Demo content data
  useEffect(() => {
    const demoContent: ContentItem[] = [
      { id: "1", title: "Breaking: Local Elections Results", type: "article", status: "published", author: "News Team", createdAt: "2024-04-08", views: 1247, category: "Politics" },
      { id: "2", title: "Community Development Project Launch", type: "video", status: "published", author: "Field Reporter", createdAt: "2024-04-07", views: 892, category: "Community" },
      { id: "3", title: "Sports Highlights: Weekend Games", type: "video", status: "pending", author: "Sports Desk", createdAt: "2024-04-08", views: 0, category: "Sports" },
      { id: "4", title: "Youth Innovation Summit 2024", type: "live", status: "upcoming", author: "Events Team", createdAt: "2024-04-06", views: 0, category: "Events" },
      { id: "5", title: "Economic Report: Q1 Analysis", type: "article", status: "draft", author: "Finance Team", createdAt: "2024-04-05", views: 0, category: "Economy" },
    ];
    setContent(demoContent);

    const demoSchedule: ScheduleItem[] = [
      { id: "1", title: "Morning News Bulletin", type: "News", scheduledTime: "08:00", duration: "30 min", status: "upcoming" },
      { id: "2", title: "Community Talk Show", type: "Talk Show", scheduledTime: "10:00", duration: "45 min", status: "upcoming" },
      { id: "3", title: "Live: Press Conference", type: "Live Event", scheduledTime: "14:00", duration: "60 min", status: "upcoming" },
      { id: "4", title: "Evening News", type: "News", scheduledTime: "18:00", duration: "45 min", status: "upcoming" },
    ];
    setSchedule(demoSchedule);
    
    setIsLoading(false);
  }, []);

  // Redirect if not manager or admin
  useEffect(() => {
    if (!authLoading && isAuthenticated && !hasPermission("edit")) {
      router.push("/dashboard");
    } else if (!authLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, user, router, hasPermission]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleContentAction = (contentId: string, action: 'publish' | 'archive' | 'delete') => {
    if (!hasPermission("edit")) {
      showNotification("error", "You don't have permission to manage content");
      return;
    }

    if (action === 'delete' && !confirm("Are you sure you want to delete this content?")) {
      return;
    }

    setContent(content.map(c => {
      if (c.id === contentId) {
        if (action === 'publish') return { ...c, status: "published" };
        if (action === 'archive') return { ...c, status: "archived" };
      }
      return c;
    }));

    if (action === 'delete') {
      setContent(content.filter(c => c.id !== contentId));
    }

    showNotification("success", `Content ${action}d successfully`);
  };

  const handleScheduleAction = (scheduleId: string, action: 'edit' | 'cancel') => {
    if (action === 'cancel' && confirm("Cancel this scheduled broadcast?")) {
      setSchedule(schedule.filter(s => s.id !== scheduleId));
      showNotification("success", "Schedule cancelled");
    }
  };

  if (authLoading || isLoading) {
    return (
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600 dark:text-gray-400">Loading manager dashboard...</p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated || !hasPermission("edit")) {
    return null;
  }

  const navItems = [
    { id: "content", label: "Content", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
    { id: "schedule", label: "Schedule", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
    { id: "live", label: "Live Control", icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" },
    { id: "moderation", label: "Moderation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
    { id: "analytics", label: "Analytics", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  ];

  const stats = [
    { label: "Published", value: content.filter(c => c.status === "published").length, color: "green" },
    { label: "Pending Review", value: content.filter(c => c.status === "pending").length, color: "yellow" },
    { label: "Drafts", value: content.filter(c => c.status === "draft").length, color: "gray" },
    { label: "Scheduled", value: schedule.length, color: "blue" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
        } text-white max-w-sm`}>
          {notification.message}
        </div>
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 min-h-screen border-r border-gray-200 dark:border-gray-700 hidden lg:block">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div>
                <h1 className="font-bold text-gray-900 dark:text-white">Manager</h1>
                <p className="text-xs text-gray-500">Content Panel</p>
              </div>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? "bg-red-50 dark:bg-red-900/20 text-red-600"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <Link href="/stream" className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Go Live
            </Link>
            <Link href="/dashboard" className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-red-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dashboard
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {navItems.find(i => i.id === activeTab)?.label}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Welcome, {user?.name} • Content Management
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-sm rounded-full font-medium">
                Content Manager
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Content Tab */}
          {activeTab === "content" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">Content Management</h3>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200">
                    Filter
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
                    + New Content
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Views</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {content.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                            <p className="text-xs text-gray-500">by {item.author}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 capitalize">
                            {item.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{item.category}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            item.status === "published" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                            item.status === "pending" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                            item.status === "draft" ? "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400" :
                            "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {item.views > 0 ? item.views.toLocaleString() : "-"}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            {item.status !== "published" && (
                              <button
                                onClick={() => handleContentAction(item.id, 'publish')}
                                className="text-green-600 hover:text-green-700 text-sm"
                              >
                                Publish
                              </button>
                            )}
                            {item.status === "published" && (
                              <button
                                onClick={() => handleContentAction(item.id, 'archive')}
                                className="text-yellow-600 hover:text-yellow-700 text-sm"
                              >
                                Archive
                              </button>
                            )}
                            <button
                              onClick={() => handleContentAction(item.id, 'delete')}
                              className="text-red-600 hover:text-red-700 text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Schedule Tab */}
          {activeTab === "schedule" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">Broadcast Schedule</h3>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
                  + Add Schedule
                </button>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {schedule.map((item) => (
                  <div key={item.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                        <span className="text-lg font-bold text-red-600">{item.scheduledTime}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.type} • {item.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        item.status === "live" ? "bg-red-100 text-red-700" :
                        item.status === "upcoming" ? "bg-blue-100 text-blue-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {item.status}
                      </span>
                      <button
                        onClick={() => handleScheduleAction(item.id, 'cancel')}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Live Control Tab */}
          {activeTab === "live" && (
            <div className="grid gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Live Stream Control</h3>
                <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <p className="text-white text-lg">Stream Offline</p>
                    <p className="text-gray-400 text-sm">Ready to go live</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link
                    href="/stream"
                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg text-center font-semibold hover:bg-red-700 transition-colors"
                  >
                    Start Live Stream
                  </Link>
                  <Link
                    href="/live"
                    className="flex-1 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-center font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Preview Live Page
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Moderation Tab */}
          {activeTab === "moderation" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm text-center">
              <p className="text-gray-500">Content moderation panel</p>
              <p className="text-sm text-gray-400 mt-2">Review user comments and reported content</p>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm text-center">
              <p className="text-gray-500">Content performance analytics</p>
              <p className="text-sm text-gray-400 mt-2">View detailed statistics about your content</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
