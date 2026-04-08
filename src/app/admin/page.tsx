"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "manager" | "viewer";
  status: "active" | "suspended";
  lastLogin: string;
  createdAt: string;
}

interface SystemStats {
  totalUsers: number;
  activeUsers: number;
  totalContent: number;
  liveStreams: number;
  storageUsed: string;
  bandwidthUsed: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, user, hasPermission } = useAuth();
  
  const [activeTab, setActiveTab] = useState("overview");
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Demo users data
  useEffect(() => {
    const demoUsers: User[] = [
      { id: "1", email: "admin@ngamedia.com", name: "Admin User", role: "admin", status: "active", lastLogin: "2024-04-08 09:30", createdAt: "2024-01-15" },
      { id: "2", email: "manager@ngamedia.com", name: "Content Manager", role: "manager", status: "active", lastLogin: "2024-04-08 08:45", createdAt: "2024-02-01" },
      { id: "3", email: "editor1@ngamedia.com", name: "News Editor", role: "manager", status: "active", lastLogin: "2024-04-07 16:20", createdAt: "2024-02-15" },
      { id: "4", email: "viewer@example.com", name: "Regular Viewer", role: "viewer", status: "active", lastLogin: "2024-04-08 10:15", createdAt: "2024-03-01" },
      { id: "5", email: "suspended@example.com", name: "Suspended User", role: "viewer", status: "suspended", lastLogin: "2024-03-20", createdAt: "2024-02-20" },
    ];
    setUsers(demoUsers);
    
    setStats({
      totalUsers: 1247,
      activeUsers: 892,
      totalContent: 456,
      liveStreams: 12,
      storageUsed: "1.2 TB",
      bandwidthUsed: "45 TB",
    });
    
    setIsLoading(false);
  }, []);

  // Redirect if not admin
  useEffect(() => {
    if (!authLoading && isAuthenticated && user?.role !== "admin") {
      router.push("/dashboard");
    } else if (!authLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, user, router]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleUserAction = (userId: string, action: 'activate' | 'suspend' | 'delete') => {
    if (!hasPermission("settings")) {
      showNotification("error", "You don't have permission to manage users");
      return;
    }

    if (action === 'delete' && !confirm("Are you sure you want to delete this user?")) {
      return;
    }

    setUsers(users.map(u => {
      if (u.id === userId) {
        if (action === 'activate') return { ...u, status: "active" };
        if (action === 'suspend') return { ...u, status: "suspended" };
      }
      return u;
    }));

    if (action === 'delete') {
      setUsers(users.filter(u => u.id !== userId));
    }

    showNotification("success", `User ${action}d successfully`);
  };

  const handleRoleChange = (userId: string, newRole: "admin" | "manager" | "viewer") => {
    setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    showNotification("success", "User role updated");
  };

  if (authLoading || isLoading) {
    return (
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600 dark:text-gray-400">Loading admin dashboard...</p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated || user?.role !== "admin") {
    return null;
  }

  const navItems = [
    { id: "overview", label: "Overview", icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" },
    { id: "users", label: "User Management", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
    { id: "content", label: "Content Review", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
    { id: "analytics", label: "Analytics", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
    { id: "settings", label: "System Settings", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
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
                <h1 className="font-bold text-gray-900 dark:text-white">Admin Panel</h1>
                <p className="text-xs text-gray-500">System Management</p>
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

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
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
                Welcome, {user?.name} • {user?.email}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 text-sm rounded-full font-medium">
                Administrator
              </span>
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { label: "Total Users", value: stats?.totalUsers, icon: "👥", color: "blue" },
                  { label: "Active Now", value: stats?.activeUsers, icon: "🟢", color: "green" },
                  { label: "Total Content", value: stats?.totalContent, icon: "📺", color: "purple" },
                  { label: "Live Streams", value: stats?.liveStreams, icon: "🔴", color: "red" },
                  { label: "Storage Used", value: stats?.storageUsed, icon: "💾", color: "yellow" },
                  { label: "Bandwidth", value: stats?.bandwidthUsed, icon: "📊", color: "cyan" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                      </div>
                      <span className="text-3xl">{stat.icon}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {[
                    { action: "New user registered", user: "john@example.com", time: "5 minutes ago", type: "user" },
                    { action: "Content published", user: "News Editor", time: "15 minutes ago", type: "content" },
                    { action: "Live stream started", user: "Live TV Channel", time: "1 hour ago", type: "stream" },
                    { action: "User suspended", user: "admin@ngamedia.com", time: "2 hours ago", type: "action" },
                  ].map((activity, index) => (
                    <div key={index} className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.type === "user" ? "bg-blue-500" :
                          activity.type === "content" ? "bg-purple-500" :
                          activity.type === "stream" ? "bg-red-500" : "bg-yellow-500"
                        }`} />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                          <p className="text-xs text-gray-500">by {activity.user}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Users Management Tab */}
          {activeTab === "users" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">User Management</h3>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors">
                  + Add User
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</p>
                            <p className="text-xs text-gray-500">{u.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={u.role}
                            onChange={(e) => handleRoleChange(u.id, e.target.value as any)}
                            className="text-sm border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          >
                            <option value="viewer">Viewer</option>
                            <option value="manager">Manager</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            u.status === "active" 
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">{u.lastLogin}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            {u.status === "suspended" ? (
                              <button
                                onClick={() => handleUserAction(u.id, 'activate')}
                                className="text-green-600 hover:text-green-700 text-sm"
                              >
                                Activate
                              </button>
                            ) : (
                              <button
                                onClick={() => handleUserAction(u.id, 'suspend')}
                                className="text-yellow-600 hover:text-yellow-700 text-sm"
                              >
                                Suspend
                              </button>
                            )}
                            <button
                              onClick={() => handleUserAction(u.id, 'delete')}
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

          {/* Other tabs placeholder */}
          {activeTab === "content" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm text-center">
              <p className="text-gray-500">Content review panel - Moderate videos, articles, and comments</p>
              <Link href="/dashboard" className="mt-4 inline-block px-6 py-2 bg-red-600 text-white rounded-lg">
                Go to Content Manager
              </Link>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm text-center">
              <p className="text-gray-500">Detailed analytics dashboard with charts and reports</p>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">System Settings</h3>
              <div className="space-y-4">
                {[
                  { label: "Enable user registration", enabled: true },
                  { label: "Require email verification", enabled: true },
                  { label: "Allow public comments", enabled: false },
                  { label: "Auto-moderate content", enabled: true },
                  { label: "Enable analytics tracking", enabled: true },
                ].map((setting) => (
                  <div key={setting.label} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-gray-700 dark:text-gray-300">{setting.label}</span>
                    <button
                      className={`w-12 h-6 rounded-full transition-colors ${
                        setting.enabled ? "bg-green-500" : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    >
                      <span className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        setting.enabled ? "translate-x-6" : "translate-x-0.5"
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
