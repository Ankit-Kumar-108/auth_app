"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();
    const [Data, setData] = useState({
        forNone: "nothing",
        id: "",
        username: ""
    });
    const [loading, setLoading] = useState(false);

    // 1. Function to Logout
    const logout = async () => {
        try {
            await axios.get("/api/users/logout");
            toast.success("Logout Successful");
            router.push("/login");
        } catch (error: any) {
            console.log(error.message);
            toast.error(error.message);
        }
    };

    // 2. Function to Get User Details (ID and username)
    const getUserDetails = async () => {
        try {
            setLoading(true);
            const res = await axios.get('/api/users/UserInfo');
            console.log(res.data);
            setData({
                forNone: "fetched",
                username: res.data.data.username,
                id: res.data.data._id
            });
        } catch (error: any) {
            console.log(error.message);
            toast.error("Failed to fetch user data");
        } finally {
            setLoading(false);
        }

    };
    
    useEffect(() => {
        getUserDetails()
    }, [])

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-green-950 via-black to-emerald-950">
            
            {/* Background Decorative Blobs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            {/* Glass Card */}
            <div className="relative w-full max-w-md p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-10 flex flex-col items-center">
                
                {/* Profile Avatar Icon */}
                <div className="mb-6 p-4 rounded-full bg-linear-to-br from-green-400 to-emerald-600 shadow-lg shadow-emerald-500/30">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                </div>

                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600 mb-2">
                    Welcome Back
                </h1>
                <p className="text-gray-400 text-sm mb-8">Manage your account settings</p>

                {/* --- Dynamic Data Display --- */}
                <div className="w-full mb-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700 text-center">
                    <p className="text-gray-400 text-sm mb-2">Username Status: (click username for ID)</p>
                    <h2 className={`font-mono text-lg break-all ${Data.forNone === "nothing" ? "text-red-400" : "text-green-400"}`}>
                        {Data.forNone === "nothing" ? (
                            "No Data Fetched"
                        ) : (
                            <Link href={`/profile/${Data.id}`} className="hover:underline hover:text-emerald-300 transition-colors">
                                {Data.username}
                            </Link>
                        )}
                    </h2>
                </div>

                {/* --- Action Buttons --- */}
                <div className="w-full space-y-4">

                    {/* Logout Button */}
                    <button
                        onClick={logout}
                        className="w-full py-3 px-4 bg-red-500/10 text-red-400 border border-red-500/50 rounded-lg hover:bg-red-600 hover:text-white transition-all duration-300 font-medium"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}