import { NextResponse } from 'next/server';
import { getDb, saveDb } from '@/lib/db';
import { User } from '@/lib/types';
import { cookies } from 'next/headers';

// Simple ID Generator since we don't have UUID
const generateId = () => Math.random().toString(36).substring(2, 9);

function getSession() {
    const sessionCookie = cookies().get('user_session');
    if (!sessionCookie) return null;
    try {
        return JSON.parse(sessionCookie.value);
    } catch {
        return null;
    }
}

export async function POST(request: Request) {
    const session = getSession();
    // Only Owner can create users
    // Actually, registration (Owner) is via a different route (auth/register).
    // This route is for Owner adding managers/accountants.
    if (!session || session.role !== 'OWNER') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { name, username, password, role } = body;

        if (!name || !username || !password || !role) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const db = getDb();

        if (db.users.some(u => u.username === username)) {
            return NextResponse.json({ error: 'Username already exists' }, { status: 400 });
        }

        const newUser: User = {
            id: generateId(),
            name,
            username,
            password,
            role
        };

        db.users.push(newUser);
        saveDb(db);

        return NextResponse.json({ success: true, user: { id: newUser.id, name: newUser.name, username: newUser.username, role: newUser.role } });
    } catch (e) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    const session = getSession();
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Allow users to see list (for easier collaboration maybe? or just owner)
    // Let's restrict to Owner for full list, others maybe see limited?
    // For now, let's allow all authenticated to see users (like a directory)
    // Or just Owner.

    if (session.role !== 'OWNER') {
        // Maybe just return self?
        // return NextResponse.json({ users: [session] });
        // For simplicity, let's allow Owner only for full 'management' list
    }

    const db = getDb();
    // Return users without passwords
    const safeUsers = db.users.map(({ password, ...u }) => u);

    return NextResponse.json({ users: safeUsers });
}

export async function DELETE(request: Request) {
    const session = getSession();
    if (!session || session.role !== 'OWNER') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
    }

    if (id === session.id) {
        return NextResponse.json({ error: 'Cannot delete yourself' }, { status: 400 });
    }

    const db = getDb();
    const initialLength = db.users.length;
    db.users = db.users.filter(u => u.id !== id);

    if (db.users.length === initialLength) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    saveDb(db);
    return NextResponse.json({ success: true });
}
