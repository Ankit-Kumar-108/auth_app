import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (request: NextRequest) => {
    try {
        const token = request.cookies.get("token")?.value || '';
        
        // If there is no token, we cannot verify. Throw error immediately.
        if (!token) {
            throw new Error("No token found");
        }

        const decodedToken: any = jwt.verify(token, process.env.TOKEN_SECRET!);
        
        // CRITICAL FIX: Return only the .id, not the whole object
        return decodedToken.id;
        
    } catch (error: any) {
        throw new Error(error.message);
    }
}