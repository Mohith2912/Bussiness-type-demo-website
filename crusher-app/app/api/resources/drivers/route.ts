import { NextResponse } from 'next/server';
import { getDb, saveDb } from '@/lib/db';
import { Driver } from '@/lib/types';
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
    return NextResponse.json({ drivers: db.drivers });
}

export async function POST(request: Request) {
    const session = getSession();
    if (!session || session.role !== 'OWNER') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { name, phone } = body;

        if (!name || !phone) {
            return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
        }

        const db = getDb();
        const newDriver: Driver = {
            id: generateId(),
            name,
            phone,
            status: 'AVAILABLE'
        };

        db.drivers.push(newDriver);
        saveDb(db);

        return NextResponse.json({ success: true, driver: newDriver });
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
    db.drivers = db.drivers.filter(d => d.id !== id);
    saveDb(db);
    return NextResponse.json({ success: true });
}
