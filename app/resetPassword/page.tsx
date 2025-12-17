"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
    const router = useRouter();
    const [token, setToken] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const onSubmit = async () => {
        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            // ✅ FIX 1: Ensure API path is lowercase to match your folder
            await axios.post("/api/users/resetPassword", { token, password });
            
            toast.success("Password reset successfully! Redirecting to login...");
            router.push("/login");
            
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Error resetting password");
        } finally {
            setLoading(false);
        }
    };

    // ✅ FIX 2: Use URLSearchParams to automatically decode the token
    useEffect(() => {
        // This handles the conversion of %24 back to $ automatically
        const urlParams = new URLSearchParams(window.location.search);
        const urlToken = urlParams.get("token");
        
        if (urlToken) {
            setToken(urlToken);
            console.log("Token decoded successfully:", urlToken); // Should start with $2b...
        } else {
            console.log("No token found");
        }
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-green-950 via-black to-emerald-950">
             {/* Background Blobs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            <div className="relative w-full max-w-md p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-10 flex flex-col items-center">
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600 mb-6">
                    Reset Password
                </h1>

                <div className="w-full space-y-4">
                    <input 
                        type="password" 
                        placeholder="New Password"
                        className="w-full p-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <input 
                        type="password" 
                        placeholder="Confirm New Password"
                        className="w-full p-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />

                    <button
                        onClick={onSubmit}
                        disabled={loading || !token || !password}
                        className="w-full py-3 px-4 bg-linear-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 disabled:opacity-50"
                    >
                        {loading ? "Resetting..." : "Submit New Password"}
                    </button>
                </div>
            </div>
        </div>
    );
}