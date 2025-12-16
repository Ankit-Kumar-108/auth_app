"use client";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState({ id: "", username: "" });
  const [loading, setLoading] = useState(true);

  // 1. Auto-fetch user data
  useEffect(() => {
    const getUserData = async () => {
      try {
        const res = await axios.get('/api/users/me');
        setData({
          id: res.data.data._id,
          username: res.data.data.username
        });
      } catch (error: any) {
        // Not logged in
      } finally {
        setLoading(false);
      }
    };
    getUserData();
  }, []);

  // 2. Logout Function
  const logout = async () => {
    try {
      await axios.get('/api/users/logout');
      toast.success("Logout Successful!");
      setData({ id: "", username: "" });
      router.push('/login');
    } catch (error: any) {
      toast.error("Error during logout");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-black text-white relative overflow-x-hidden">
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-green-900/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 bg-emerald-900/20 rounded-full blur-[120px]" />
      </div>

      <main className="w-full max-w-6xl px-4 py-12 flex flex-col items-center gap-12 z-10">
        
        {/* --- HERO SECTION --- */}
        <div className="text-center space-y-6 mt-10">
            <div className="relative inline-block">
                <div className="absolute inset-0 blur-2xl bg-emerald-500/20 rounded-full"></div>
                <Image
                    className="relative dark:invert drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]"
                    src="/next.svg"
                    alt="Next.js logo"
                    width={180}
                    height={37}
                    priority
                />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                <span className="bg-clip-text text-transparent bg-linear-to-r from-green-400 via-emerald-500 to-teal-500">
                    Secure. Fast. Modern.
                </span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A complete full-stack authentication system built with Next.js 15, Tailwind CSS, and MongoDB. 
                Experience seamless login, secure sessions, and protected routes.
            </p>
        </div>

        {/* --- AUTH STATUS SECTION --- */}
        <div className="w-full max-w-md mx-auto min-h-50 flex items-center justify-center">
            {loading ? (
                <div className="flex items-center gap-3 text-emerald-500 animate-pulse">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span className="font-mono">Verifying Session...</span>
                </div>
            ) : data.username ? (
                // LOGGED IN VIEW
                <div className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-2xl animate-in fade-in zoom-in duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-green-400 to-emerald-600 flex items-center justify-center text-lg font-bold">
                                {data.username[0].toUpperCase()}
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{data.username}</h3>
                                <p className="text-xs text-green-400">● Active Session</p>
                            </div>
                        </div>
                        <button onClick={logout} className="text-xs text-red-400 hover:text-red-300 transition-colors">
                            Sign Out
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Link href={`/profile/${data.id}`} className="col-span-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium transition-all text-center shadow-lg shadow-emerald-900/20">
                            Go to Dashboard
                        </Link>
                    </div>
                </div>
            ) : (
                // LOGGED OUT VIEW
                <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Link href="/login">
                        <button className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-105">
                        Login Now
                        </button>
                    </Link>
                    <Link href="/signup">
                        <button className="px-8 py-3.5 rounded-xl bg-transparent border border-white/20 text-white hover:bg-white/5 font-bold transition-all hover:scale-105">
                        Create Account
                        </button>
                    </Link>
                </div>
            )}
        </div>

        {/* --- FEATURES GRID --- */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors group">
                <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Secure Auth</h3>
                <p className="text-gray-400 text-sm">
                    JWT-based authentication with HTTP-only cookies ensures your users' data stays safe and sessions remain secure.
                </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors group">
                <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Blazing Fast</h3>
                <p className="text-gray-400 text-sm">
                    Built on Next.js 15 App Router. Server-side rendering delivers content instantly with zero layout shift.
                </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors group">
                 <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">MongoDB Ready</h3>
                <p className="text-gray-400 text-sm">
                    Seamlessly connected to MongoDB using Mongoose. Scalable schema design ready for production apps.
                </p>
            </div>
        </div>

        {/* --- TECH STACK STRIP --- */}
        <div className="w-full pt-10 border-t border-white/10">
            <p className="text-center text-sm text-gray-500 mb-6 uppercase tracking-widest">Powered By</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <span className="text-xl font-bold text-white">Next.js 15</span>
                <span className="text-xl font-bold text-white">Tailwind CSS</span>
                <span className="text-xl font-bold text-white">TypeScript</span>
                <span className="text-xl font-bold text-white">Mongoose</span>
                <span className="text-xl font-bold text-white">React 19</span>
            </div>
        </div>

      </main>
    </div>
  );
}