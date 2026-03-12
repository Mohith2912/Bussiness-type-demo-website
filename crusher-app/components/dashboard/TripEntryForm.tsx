"use client";

import { useState, useEffect } from "react";
import { Lorry, Driver } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Initializing Select component (Need to create/install it first really, but I'll use native select for speed first)
// Actually, native select is fine for MVP.

export function TripEntryForm({ onSuccess }: { onSuccess: () => void }) {
    const [lorries, setLorries] = useState<Lorry[]>([]);
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Form State
    const [lorryId, setLorryId] = useState("");
    const [driverId, setDriverId] = useState("");
    const [material, setMaterial] = useState("");
    const [departureTime, setDepartureTime] = useState("");
    const [departurePlace, setDeparturePlace] = useState("");
    const [arrivalPlace, setArrivalPlace] = useState("");
    const [loadCount, setLoadCount] = useState("");
    const [dieselLiters, setDieselLiters] = useState("");

    // Derived state for other drivers
    const [availableDrivers, setAvailableDrivers] = useState<Driver[]>([]);

    useEffect(() => {
        const fetchResources = async () => {
            const [lRes, dRes] = await Promise.all([
                fetch("/api/resources/lorries"),
                fetch("/api/resources/drivers")
            ]);
            const lData = await lRes.json();
            const dData = await dRes.json();

            if (lData.lorries) setLorries(lData.lorries);
            if (dData.drivers) {
                setDrivers(dData.drivers);
                setAvailableDrivers(dData.drivers.filter((d: Driver) => d.status === 'AVAILABLE'));
            }
        };
        fetchResources();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/trips", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    lorryId,
                    driverId,
                    material,
                    departureTime,
                    departurePlace,
                    arrivalPlace,
                    loadCount,
                    dieselLiters
                })
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess("Trip recorded successfully!");
                // Reset form
                setLorryId("");
                setDriverId("");
                setMaterial("");
                setDeparturePlace("");
                setArrivalPlace("");
                setLoadCount("");
                setDieselLiters("");
                onSuccess();
            } else {
                setError(data.error || "Failed to record trip");
            }
        } catch (e) {
            setError("Error recording trip");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>New Trip Entry</CardTitle>
                <CardDescription>Record a new trip for a lorry.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {success && <div className="p-3 text-sm text-success bg-success-soft rounded-md">{success}</div>}
                    {error && <div className="p-3 text-sm text-error bg-error-soft rounded-md">{error}</div>}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="lorry">Lorry</Label>
                            <Select value={lorryId} onValueChange={setLorryId} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Lorry" />
                                </SelectTrigger>
                                <SelectContent>
                                    {lorries.map(l => (
                                        <SelectItem key={l.id} value={l.id} disabled={l.status !== 'AVAILABLE'}>
                                            {l.number} {l.status !== 'AVAILABLE' ? `(${l.status})` : ''}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="driver">Driver</Label>
                            <Select value={driverId} onValueChange={setDriverId} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Driver" />
                                </SelectTrigger>
                                <SelectContent>
                                    {drivers.map(d => (
                                        <SelectItem key={d.id} value={d.id} disabled={d.status !== 'AVAILABLE'}>
                                            {d.name} {d.status !== 'AVAILABLE' ? `(${d.status})` : ''}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="material">Material Type</Label>
                            <Select value={material} onValueChange={setMaterial} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Material" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="M_SAND">M-Sand</SelectItem>
                                    <SelectItem value="P_SAND">P-Sand</SelectItem>
                                    <SelectItem value="DUST">Dust</SelectItem>
                                    <SelectItem value="CHIPS_20MM">Chips 20mm (Jalli)</SelectItem>
                                    <SelectItem value="CHIPS_40MM">Chips 40mm (Jalli)</SelectItem>
                                    <SelectItem value="GRAVEL">Gravel</SelectItem>
                                    <SelectItem value="BOULDERS">Boulders</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="departureTime">Departure Time</Label>
                            <Input
                                id="departureTime"
                                type="datetime-local"
                                value={departureTime}
                                onChange={e => setDepartureTime(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="loadCount">Load Count (Units)</Label>
                            <Input
                                id="loadCount"
                                type="number"
                                value={loadCount}
                                onChange={e => setLoadCount(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="departurePlace">Departure Place</Label>
                            <Input
                                id="departurePlace"
                                value={departurePlace}
                                onChange={e => setDeparturePlace(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="arrivalPlace">Arrival Place</Label>
                            <Input
                                id="arrivalPlace"
                                value={arrivalPlace}
                                onChange={e => setArrivalPlace(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="diesel">Diesel (Liters)</Label>
                            <Input
                                id="diesel"
                                type="number"
                                step="0.1"
                                value={dieselLiters}
                                onChange={e => setDieselLiters(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Diesel Bill</Label>
                            <Input type="file" disabled placeholder="Upload PDF (Not implemented yet)" />
                            <p className="text-[10px] text-muted-foreground">PDF upload not permitted in filesystem-only mode.</p>
                        </div>
                    </div>

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Recording Trip..." : "Submit Trip Entry"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
