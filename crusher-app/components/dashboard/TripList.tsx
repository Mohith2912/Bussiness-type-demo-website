"use client";

import { useState, useEffect } from "react";
import { Trip, Lorry, Driver, User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"; // Need badge component
import { format } from "date-fns";
import Link from "next/link";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TripList() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [lorries, setLorries] = useState<Lorry[]>([]);
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const [tripsRes, lorriesRes, driversRes] = await Promise.all([
                fetch("/api/trips"),
                fetch("/api/resources/lorries"),
                fetch("/api/resources/drivers")
            ]);

            const tripsData = await tripsRes.json();
            const lorriesData = await lorriesRes.json();
            const driversData = await driversRes.json();

            if (tripsData.trips) setTrips(tripsData.trips);
            if (lorriesData.lorries) setLorries(lorriesData.lorries);
            if (driversData.drivers) setDrivers(driversData.drivers);
            setLoading(false);
        };
        fetchData();
    }, []);

    const getLorryNumber = (id: string) => lorries.find(l => l.id === id)?.number || "Unknown";
    const getDriverName = (id: string) => drivers.find(d => d.id === id)?.name || "Unknown";

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'APPROVED': return 'bg-success text-white';
            case 'PENDING_OWNER': return 'bg-info text-white';
            case 'PENDING_MANAGER': return 'bg-warning text-white';
            default: return 'bg-muted';
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-4">
            {trips.length === 0 && <p className="text-muted-foreground">No trips recorded.</p>}
            {trips.map(trip => (
                <Card key={trip.id}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-base font-medium">
                            {format(new Date(trip.departureTime), 'PPP')} - {getLorryNumber(trip.lorryId)}
                        </CardTitle>
                        <div className={`px-2 py-1 rounded text-xs text-white ${getStatusColor(trip.status)}`}>
                            {trip.status.replace('_', ' ')}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4 text-sm mt-3">
                            <div>
                                <span className="font-semibold block text-xs text-muted-foreground">Driver</span>
                                {getDriverName(trip.driverId)}
                            </div>
                            <div>
                                <span className="font-semibold block text-xs text-muted-foreground">Route</span>
                                {trip.departurePlace} ➔ {trip.arrivalPlace}
                            </div>
                            <div>
                                <span className="font-semibold block text-xs text-muted-foreground">Material</span>
                                {trip.material ? trip.material.replace(/_/g, ' ') : 'N/A'}
                            </div>
                            <div>
                                <span className="font-semibold block text-xs text-muted-foreground">Load</span>
                                {trip.loadCount} units
                            </div>
                            <div>
                                <span className="font-semibold block text-xs text-muted-foreground">Diesel Cost</span>
                                ₹{trip.dieselCost.toFixed(2)} ({trip.dieselLiters} L)
                            </div>
                        </div>
                        <div className="mt-4 flex justify-end">
                            {trip.status === 'APPROVED' && (
                                <Link href={`/dashboard/receipt/${trip.id}`}>
                                    <Button variant="outline" size="sm">
                                        <FileText className="mr-2 h-4 w-4" /> View Receipt
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
