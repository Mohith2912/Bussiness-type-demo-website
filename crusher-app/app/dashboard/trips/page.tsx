"use client";

import { TripEntryForm } from "@/components/dashboard/TripEntryForm";
import { TripList } from "@/components/dashboard/TripList";
import { DashboardHeader } from "@/components/DashboardHeader";
import { User } from "@/lib/types";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function TripsPage() {
    const [user, setUser] = useState<User | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        const fetchMe = async () => {
            try {
                const res = await fetch("/api/auth/me");
                if (res.ok) setUser(await res.json());
            } catch (e) { }
        };
        fetchMe();
    }, []);

    const handleSuccess = () => {
        setShowForm(false);
        setRefreshKey(prev => prev + 1);
    };

    if (!user) return <div className="p-8">Loading...</div>;

    return (
        <div className="flex flex-col min-h-full">
            <DashboardHeader
                title="Trips & Work Log"
                breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Trips" }]}
                user={user}
            />
            <div className="p-6 md:p-8 space-y-6">
                <div className="flex justify-end">
                    {user.role === 'ACCOUNTANT' && (
                        <Button onClick={() => setShowForm(!showForm)} className={showForm ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"}>
                            {showForm ? "Cancel Entry" : <><Plus className="mr-2 h-4 w-4" /> New Trip Entry</>}
                        </Button>
                    )}
                </div>

                {showForm && (
                    <div className="bg-slate-50 p-6 rounded-xl border animate-in fade-in slide-in-from-top-4">
                        <TripEntryForm onSuccess={handleSuccess} />
                    </div>
                )}

                <TripList key={refreshKey} />
            </div>
        </div>
    );
}
