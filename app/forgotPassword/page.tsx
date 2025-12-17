"use client";
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const onSubmit = async () => {
        try {
            setLoading(true);
            await axios.post("/api/users/forgotPassword", { email });
            toast.success("Email sent! Check your inbox.");
        } catch (error: any) {
            toast.error(error.response.data.error || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-green-950 via-black to-emerald-950">
             {/* Background Blobs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            <div className="relative w-full max-w-md p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-10 flex flex-col items-center">
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600 mb-2">
                    Forgot Password
                </h1>
                <p className="text-gray-400 text-sm mb-8">Enter your email to receive a reset link</p>

                <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full p-3 mb-4 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    onClick={onSubmit}
                    disabled={loading || !email}
                    className="w-full py-3 px-4 bg-linear-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 disabled:opacity-50"
                >
                    {loading ? "Sending..." : "Send Email"}
                </button>
            </div>
        </div>
    );
}