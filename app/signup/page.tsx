"use client"
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignUpPage() {
    const router = useRouter()
    const [user, setUser] = React.useState({
        username: "",
        email: "",
        password: ""
    })

    const [buttonDisabled, setButtonDisabled] = React.useState(false)
    const [loading, setloading] = React.useState(false)

    const onSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setloading(true)
            const response = await axios.post("/api/users/signup", user)
            console.log("Sign Up success", response.data)
            toast.success("SignUp done now Verify Your E-mail! | Redirecting")

            setTimeout(() => {
                router.push("/verifyemail")
            }, 1000);

        } catch (error: any) {
            console.log("Sign Up failed!", error.message)
            toast.error(error.response?.data?.message || "Sign Up Failed")
        } finally {
            setloading(false)
            
        }
    }


    useEffect(() => {
        if (user.email.length > 0 && user.password.length > 0 && user.username.length > 0) {
            setButtonDisabled(false)
        } else {
            setButtonDisabled(true)
        }

    }, [user])


    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-green-950 via-black to-emerald-950">
            {/* Background Decorative Blobs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            {/* Card Container */}
            <div className="relative w-full max-w-md p-8 m-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10">

                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600 mb-2">
                        {loading ? "Processing" : "Sign Up"}
                    </h1>
                    <p className="text-gray-400 text-sm">Join us and start your journey today</p>
                </div>


                {/* Form */}
                <form onSubmit={onSignup} className="space-y-6">
                    {/* Username */}
                    <div className="group">
                        <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1 group-focus-within:text-green-400 transition-colors">Username</label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            value={user.username}
                            onChange={(e) => {
                                setUser({ ...user, username: e.target.value })
                            }}
                            placeholder="Enter Username"
                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 text-white placeholder-gray-500 transition-all duration-200"
                        />
                    </div>

                    {/* Email */}
                    <div className="group">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1 group-focus-within:text-green-400 transition-colors">Email Address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={user.email}
                            onChange={(e) => {
                                setUser({ ...user, email: e.target.value })
                            }}
                            placeholder="john@example.com"
                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 text-white placeholder-gray-500 transition-all duration-200"
                        />
                    </div>

                    {/* Password */}
                    <div className="group">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1 group-focus-within:text-green-400 transition-colors">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={user.password}
                            onChange={(e) => {
                                setUser({ ...user, password: e.target.value })
                            }}
                            placeholder="Enter Password"
                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 text-white placeholder-gray-500 transition-all duration-200"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={buttonDisabled || loading}
                        className={`w-full py-3.5 rounded-lg font-semibold text-lg shadow-lg transition-all duration-300 transform 
                            ${buttonDisabled || loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.02]'}
                        `}
                    > 
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </span>
                        ) : (
                           buttonDisabled ? "Enter Details" : "Submit"
                        )}
                    </button>
                </form>

                {/* Footer Link */}
                <div className="mt-8 text-center text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link href="/login" className="text-green-400 hover:text-green-300 font-medium hover:underline transition-all">
                        Log in here
                    </Link>
                </div>
            </div>
        </div>
    );
}