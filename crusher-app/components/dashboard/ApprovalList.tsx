"use client";

import { useState, useEffect } from "react";
import { Trip, Lorry, Driver, User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

interface ApprovalListProps {
    role: 'MANAGER' | 'OWNER';
}

export function ApprovalList({ role }: ApprovalListProps) {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [lorries, setLorries] = useState<Lorry[]>([]);
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTrips = async () => {
        const res = await fetch("/api/trips");
        const data = await res.json();
        if (data.trips) {
            const pendingStatus = role === 'MANAGER' ? 'PENDING_MANAGER' : 'PENDING_OWNER';
            setTrips(data.trips.filter((t: Trip) => t.status === pendingStatus));
        } else {
            setTrips([]);
        }
    };

    const fetchResources = async () => {
        try {
            const [lRes, dRes] = await Promise.all([
                fetch("/api/resources/lorries"),
                fetch("/api/resources/drivers")
            ]);
            const lData = await lRes.json();
            const dData = await dRes.json();
            if (lData.lorries) setLorries(lData.lorries);
            if (dData.drivers) setDrivers(dData.drivers);
        } catch (e) {
            console.error("Failed to fetch resources");
        }
    };

    useEffect(() => {
        const init = async () => {
            await Promise.all([fetchTrips(), fetchResources()]);
            setLoading(false);
        };
        init();
    }, [role]);

    const handleApprove = async (tripId: string) => {
        try {
            const res = await fetch("/api/trips/approve", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ tripId, action: 'APPROVE' })
            });
            if (res.ok) {
                // Remove from list immediately for better UX
                setTrips(prev => prev.filter(t => t.id !== tripId));
                fetchTrips(); // Refresh to be sure
            }
        } catch (e) {
            console.error("Failed to approve");
        }
    };

    const getLorryNumber = (id: string) => lorries.find(l => l.id === id)?.number || "Unknown";
    const getDriverName = (id: string) => drivers.find(d => d.id === id)?.name || "Unknown";

    if (loading) return <div>Loading approvals...</div>;

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {trips.length === 0 && <p className="text-muted-foreground col-span-full">No pending approvals.</p>}
            {trips.map(trip => (
                <Card key={trip.id}>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-base font-medium">{getLorryNumber(trip.lorryId)}</CardTitle>
                            <Badge variant="outline">{format(new Date(trip.departureTime), 'PP')}</Badge>
                        </div>
                        <CardDescription>
                            Driver: {getDriverName(trip.driverId)}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <div className="grid grid-cols-2 gap-2">
                            <div><span className="font-semibold text-muted-foreground">Route:</span><br />{trip.departurePlace} ➔ {trip.arrivalPlace}</div>
                            <div><span className="font-semibold text-muted-foreground">Load:</span><br />{trip.loadCount} units</div>
                            <div className="col-span-2"><span className="font-semibold text-muted-foreground">Diesel:</span> {trip.dieselLiters}L (₹{trip.dieselCost})</div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" className="border-error hover:bg-error-soft text-error">
                            Reject
                        </Button>
                        <Button size="sm" onClick={() => handleApprove(trip.id)} className="bg-success hover:bg-success/90 text-white">
                            <Check className="mr-2 h-4 w-4" /> Approve
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
