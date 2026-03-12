"use client";

import { useEffect, useState } from "react";
import { Trip, Lorry, Driver } from "@/lib/types";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export default function ReceiptPage({ params }: { params: { id: string } }) {
    const [trip, setTrip] = useState<Trip | null>(null);
    const [lorry, setLorry] = useState<Lorry | null>(null);
    const [driver, setDriver] = useState<Driver | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const tRes = await fetch("/api/trips");
            const tData = await tRes.json();
            const foundTrip = tData.trips?.find((t: Trip) => t.id === params.id);

            if (foundTrip) {
                setTrip(foundTrip);

                const [lRes, dRes] = await Promise.all([
                    fetch("/api/resources/lorries"),
                    fetch("/api/resources/drivers")
                ]);
                const lData = await lRes.json();
                const dData = await dRes.json();

                setLorry(lData.lorries?.find((l: Lorry) => l.id === foundTrip.lorryId));
                setDriver(dData.drivers?.find((d: Driver) => d.id === foundTrip.driverId));
            }
            setLoading(false);
        };
        fetchData();
    }, [params.id]);

    if (loading) return <div>Loading receipt...</div>;
    if (!trip) return <div>Trip not found</div>;

    return (
        <div className="min-h-screen bg-white text-black p-8">
            {/* Print Button - Hidden when printing */}
            <div className="max-w-3xl mx-auto mb-8 print:hidden flex justify-end">
                <Button onClick={() => window.print()}>
                    <Printer className="mr-2 h-4 w-4" /> Print Receipt
                </Button>
            </div>

            {/* Receipt Container */}
            <div className="max-w-3xl mx-auto border border-gray-300 p-8 shadow-sm print:border-none print:shadow-none">
                {/* Header */}
                <div className="text-center border-b pb-6 mb-6">
                    <h1 className="text-3xl font-bold uppercase tracking-wide">Business Name</h1>
                    <p className="text-sm text-gray-500 mt-1">Industrial Area, City</p>
                    <p className="text-sm text-gray-500">Phone: +91 98765 43210 | Email: office@b-s.com</p>
                </div>

                {/* Receipt Title & ID */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">Trip Receipt</h2>
                        <p className="text-sm text-gray-500">Status: <span className="uppercase font-medium text-black">{trip.status.replace('_', ' ')}</span></p>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-bold">#{trip.id.substring(0, 8).toUpperCase()}</p>
                        <p className="text-sm text-gray-500">Date: {format(new Date(trip.createDate), 'PPP')}</p>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-x-12 gap-y-6 mb-8">
                    <div>
                        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Vehicle Details</h3>
                        <p className="font-medium text-lg">{lorry?.number || 'N/A'}</p>
                        <p className="text-sm text-gray-600">Driver: {driver?.name || 'N/A'}</p>
                        <p className="text-sm text-gray-600">Phone: {driver?.phone || 'N/A'}</p>
                    </div>
                    <div className="text-right">
                        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Route Details</h3>
                        <p className="font-medium">{trip.departurePlace} ➔</p>
                        <p className="font-medium">{trip.arrivalPlace}</p>
                        <p className="text-sm text-gray-600">Dep: {format(new Date(trip.departureTime), 'PP p')}</p>
                    </div>
                </div>

                {/* Table for Load/Cost */}
                <table className="w-full mb-8">
                    <thead>
                        <tr className="border-b-2 border-black">
                            <th className="text-left py-2 font-bold">Description</th>
                            <th className="text-right py-2 font-bold">Quantity</th>
                            <th className="text-right py-2 font-bold">Rate</th>
                            <th className="text-right py-2 font-bold">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-gray-100">
                            <td className="py-3">Material Load ({trip.material?.replace(/_/g, ' ') || 'N/A'})</td>
                            <td className="text-right py-3">{trip.loadCount} Units</td>
                            <td className="text-right py-3">-</td>
                            <td className="text-right py-3">-</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                            <td className="py-3">Diesel Consumption</td>
                            <td className="text-right py-3">{trip.dieselLiters} L</td>
                            <td className="text-right py-3">Variable</td>
                            <td className="text-right py-3">₹{trip.dieselCost.toFixed(2)}</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={3} className="text-right py-4 font-bold">Total Expense (Diesel)</td>
                            <td className="text-right py-4 font-bold text-lg">₹{trip.dieselCost.toFixed(2)}</td>
                        </tr>
                    </tfoot>
                </table>

                {/* Footer/Signatures */}
                <div className="grid grid-cols-2 gap-8 mt-16 pt-8 border-t">
                    <div className="text-center">
                        <div className="h-16"></div>
                        <p className="text-sm font-medium border-t inline-block px-8 pt-2">Authorized Signatory</p>
                    </div>
                    <div className="text-center">
                        <div className="h-16"></div>
                        <p className="text-sm font-medium border-t inline-block px-8 pt-2">Driver Signature</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
