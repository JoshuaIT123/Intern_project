"use client";

import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState("ndamagejoshua");
  const [email, setEmail] = useState(user?.email || "ndamagejoshua@tvplatform.com");

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">My Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-900 rounded-xl p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-3xl font-bold text-white">
                {displayName[0]?.toUpperCase()}
              </div>
              <h2 className="text-xl font-semibold mb-1">{displayName}</h2>
              <p className="text-zinc-400 text-sm mb-4">{user?.role || "Viewer"}</p>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="w-full px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors"
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            <div className="mt-4 bg-zinc-900 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link href="/my-list" className="block px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors">
                  My List
                </Link>
                <Link href="/dashboard" className="block px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors">
                  Dashboard
                </Link>
                <Link href="/stream" className="block px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors">
                  Go Live
                </Link>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-900 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold mb-6">Profile Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Display Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                    />
                  ) : (
                    <p className="text-white">{displayName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                    />
                  ) : (
                    <p className="text-white">{email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Role</label>
                  <p className="text-white capitalize">{user?.role || "Viewer"}</p>
                </div>
              </div>

              {isEditing && (
                <div className="mt-6 flex gap-3">
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            <div className="bg-zinc-900 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-6">Account Statistics</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-zinc-800 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-400">12</div>
                  <div className="text-xs text-zinc-400 mt-1">Watchlist</div>
                </div>
                <div className="bg-zinc-800 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-400">48</div>
                  <div className="text-xs text-zinc-400 mt-1">Watched</div>
                </div>
                <div className="bg-zinc-800 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-400">156h</div>
                  <div className="text-xs text-zinc-400 mt-1">Watch Time</div>
                </div>
                <div className="bg-zinc-800 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-400">3</div>
                  <div className="text-xs text-zinc-400 mt-1">Reviews</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button 
                onClick={logout}
                className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
