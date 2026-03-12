import { NextResponse } from 'next/server';
import { db, getDb, saveDb } from '@/lib/db';
import { User } from '@/lib/types';

// Simple ID generator if uuid not available
const generateId = () => Math.random().toString(36).substring(2, 15);

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { username, password, name, role } = body;

        if (!username || !password || !name) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const currentDb = getDb();
        const existingUser = currentDb.users.find(u => u.username === username);

        if (existingUser) {
            return NextResponse.json({ error: 'Username already taken' }, { status: 409 });
        }

        // Only allow OWNER registration via this public route.
        // Managers and Accountants are added by Owner.
        // However, for first setup, we might allow it. 
        // The requirements say "registration is for the owner".
        if (role && role !== 'OWNER') {
            return NextResponse.json({ error: 'Only Owners can register manually.' }, { status: 403 });
        }

        const newUser: User = {
            id: generateId(),
            username,
            password, // Plain text for prototype
            name,
            role: 'OWNER'
        };

        currentDb.users.push(newUser);
        saveDb(currentDb);

        return NextResponse.json({ success: true, user: { id: newUser.id, username: newUser.username, role: newUser.role, name: newUser.name } });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
