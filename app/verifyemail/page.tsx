"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function VerifyEmailPage() {
    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    // Function to call the API
    const verifyUserEmail = async () => {
        try {
            await axios.post("/api/users/verifyemail", { token });
            setVerified(true);
        } catch (error: any) {
            setError(true);
            console.log(error.response?.data);
        }
    };

    // 1. Extract token from URL on component mount
    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);

    // 2. Trigger verification when token is set
    useEffect(() => {
        if (token.length > 0) {
            verifyUserEmail();
        }
    }, [token]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-green-950 via-black to-emerald-950">
            
            {/* Background Decorative Blobs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            {/* Card Container (Glassmorphism) */}
            <div className="relative p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl w-full max-w-md text-center z-10">
                
                <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
                    Verify Email 
                </h1>

                {/* --- UPDATED H3 DESIGN --- */}
                {/* Only show this instruction if not yet verified to keep UI clean */}
                {!verified && (
                    <div className="mb-6 px-4">
                        <div className="flex flex-col items-center justify-center space-y-2">
                             {/* Optional Icon */}
                             <div className="p-2 bg-white/5 rounded-full mb-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                </svg>
                             </div>
                            
                            <h3 className="text-gray-300 font-medium text-sm leading-relaxed">
                                Please check your inbox for the verification link.
                                <span className="block text-xs text-gray-500 mt-1 font-light">
                                    (If not found, please check your spam folder)
                                </span>
                            </h3>
                        </div>
                    </div>
                )}

                {/* Display Token (Styled for Dark Mode) */}
                <div className={`p-2 rounded mb-8 text-xs font-mono break-all border transition-all duration-300 ${token ? 'bg-emerald-900/20 border-emerald-500/20 text-emerald-400/80' : 'bg-red-900/10 border-red-500/10 text-red-400/50'}`}>
                    {token ? `Token: ${token}` : "No token detected"}
                </div>

                {/* --- STATE: VERIFIED --- */}
                {verified && (
                    <div className="flex flex-col items-center animate-pulse-slow">
                        <div className="mb-4 p-3 rounded-full bg-green-500/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold text-white mb-6">
                            Email Verified!
                        </h2>
                        <Link
                            href="/login"
                            className="w-full py-3 px-6 bg-emerald-600 text-white rounded-lg font-semibold shadow-lg hover:bg-emerald-500 hover:shadow-emerald-500/20 hover:scale-[1.02] transition-all duration-300 block"
                        >
                            Login Now
                        </Link>
                    </div>
                )}

                {/* --- STATE: ERROR --- */}
                {error && (
                    <div className="mt-4">
                        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                            <h2 className="text-xl font-semibold text-red-400">
                                Verification Failed
                            </h2>
                            <p className="text-gray-400 mt-2 text-sm">
                                The token may be invalid or expired.
                            </p>
                        </div>
                    </div>
                )}

                {/* --- STATE: LOADING --- */}
                {!verified && !error && token && (
                    <div className="mt-8 flex flex-col items-center gap-3">
                        <svg className="animate-spin h-8 w-8 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="text-gray-300 animate-pulse text-sm">Verifying your email...</p>
                    </div>
                )}
            </div>
        </div>
    );
}