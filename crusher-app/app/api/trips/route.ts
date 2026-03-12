import { NextResponse } from 'next/server';
import { getDb, saveDb } from '@/lib/db';
import { Trip, TripStatus } from '@/lib/types';
import { cookies } from 'next/headers';

const generateId = () => Math.random().toString(36).substring(2, 15);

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
    return NextResponse.json({ trips: db.trips });
}

export async function POST(request: Request) {
    const session = getSession();
    if (!session || session.role !== 'ACCOUNTANT') {
        return NextResponse.json({ error: 'Unauthorized. Only Accountants can create trips.' }, { status: 403 });
    }

    try {
        const body = await request.json();
        const { lorryId, driverId, material, departureTime, departurePlace, arrivalPlace, loadCount, dieselLiters } = body;

        if (!lorryId || !driverId || !material || !departureTime || !departurePlace || !arrivalPlace || !loadCount || !dieselLiters) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const db = getDb();

        // Calculate Diesel Cost (Mock Rate)
        const dieselRate = 95.5; // This could be fetched from an external API or setting
        const dieselCost = parseFloat(dieselLiters) * dieselRate;

        // Check availability
        const lorry = db.lorries.find(l => l.id === lorryId);
        if (lorry && lorry.status !== 'AVAILABLE') {
            // For now, let's just warn or block? Requirement says "if any driver already assigned... other drivers showed"
            // Implementation: The frontend should filter. API will enforce.
            return NextResponse.json({ error: 'Lorry is currently not available' }, { status: 409 });
        }

        const driver = db.drivers.find(d => d.id === driverId);
        if (driver && driver.status !== 'AVAILABLE') {
            return NextResponse.json({ error: 'Driver is currently not available' }, { status: 409 });
        }

        const newTrip: Trip = {
            id: generateId(),
            lorryId,
            driverId,
            material,
            departureTime,
            departurePlace,
            arrivalPlace,
            loadCount: parseInt(loadCount),
            dieselLiters: parseFloat(dieselLiters),
            dieselCost,
            status: 'PENDING_MANAGER',
            createDate: new Date().toISOString(),
            createdBy: session.id
        };

        // Update statuses
        if (lorry) lorry.status = 'ON_TRIP';
        if (driver) driver.status = 'ON_TRIP';

        db.trips.push(newTrip);
        saveDb(db);

        return NextResponse.json({ success: true, trip: newTrip });
    } catch (e) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
