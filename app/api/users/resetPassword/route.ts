import { connect } from "@/dbconfig/dbconfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";

connect();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json()
        const { token, password } = reqBody

        // 🔴 DEBUG LOGS: Check your terminal when you click Submit
        console.log("-----------------------------------------");
        console.log("1. Token Received from Frontend:", token);
        console.log("2. Current Server Time:", new Date());
        
        // Check if token looks encoded (starts with %24)
        if (token && token.startsWith("%24")) {
            console.log("❌ ERROR: Token is URL Encoded! Frontend needs to decode it.");
        }

        const user = await User.findOne({
            forgotPasswordToken: token, 
            forgotPasswordTokenExpiry: { $gt: Date.now() }
        });

        if (!user) {
            console.log("❌ User not found or token expired.");
            return NextResponse.json({error: "Invalid or expired token"}, {status: 400})
        }
        
        console.log("✅ User found:", user.email);

        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password, salt)

        user.password = hashedPassword;
        user.forgotPasswordToken = undefined;
        user.forgotPasswordTokenExpiry = undefined;
        
        await user.save();

        return NextResponse.json({
            message: "Password reset successfully",
            success: true
        })

    } catch (error: any) {
        return NextResponse.json({error: error.message}, {status: 500})
    }
}