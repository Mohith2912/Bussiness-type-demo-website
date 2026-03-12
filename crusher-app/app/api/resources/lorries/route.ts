import { NextResponse } from 'next/server';
import { getDb, saveDb } from '@/lib/db';
import { Lorry } from '@/lib/types';
import { cookies } from 'next/headers';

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

export async function GET() {
    const db = getDb();
    return NextResponse.json({ lorries: db.lorries });
}

export async function POST(request: Request) {
    const session = getSession();
    if (!session || session.role !== 'OWNER') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { number } = body;

        if (!number) {
            return NextResponse.json({ error: 'Number is required' }, { status: 400 });
        }

        const db = getDb();
        if (db.lorries.some(l => l.number === number)) {
            return NextResponse.json({ error: 'Lorry number already exists' }, { status: 400 });
        }

        const newLorry: Lorry = {
            id: generateId(),
            number,
            status: 'AVAILABLE'
        };

        db.lorries.push(newLorry);
        saveDb(db);

        return NextResponse.json({ success: true, lorry: newLorry });
    } catch (e) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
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

    const db = getDb();
    const initialLength = db.lorries.length;
    db.lorries = db.lorries.filter(l => l.id !== id);

    if (db.lorries.length === initialLength) {
        return NextResponse.json({ error: 'Lorry not found' }, { status: 404 });
    }

    saveDb(db);
    return NextResponse.json({ success: true });
}
