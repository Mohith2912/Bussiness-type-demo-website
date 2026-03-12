import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
    const sessionCookie = cookies().get("user_session");
    if (!sessionCookie) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const session = JSON.parse(sessionCookie.value);
        const db = getDb();
        const user = db.users.find(u => u.id === session.id);

        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        // Return user without password
        const { password, ...safeUser } = user;
        return NextResponse.json(safeUser);
    } catch (e) {
        return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    }
}
