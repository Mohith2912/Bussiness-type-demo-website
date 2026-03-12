"use client";

import { LorryManagement } from "@/components/dashboard/LorryManagement";
import { DriverManagement } from "@/components/dashboard/DriverManagement";
import { Truck, User as UserIcon } from "lucide-react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { User } from "@/lib/types";
import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function FleetPage() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const fetchMe = async () => {
            try {
                const res = await fetch("/api/auth/me");
                if (res.ok) setUser(await res.json());
            } catch (e) { }
        };
        fetchMe();
    }, []);

    if (!user) return <div className="p-8">Loading...</div>;

    if (user.role !== 'OWNER') {
        return <div className="p-8 text-red-500">Access Denied</div>;
    }

    return (
        <div className="flex flex-col min-h-full">
            <DashboardHeader
                title="Fleet Management"
                breadcrumbs={[{ label: "B-S", href: "/dashboard" }, { label: "Fleet" }]}
                user={user}
            />
            <div className="p-6 md:p-8 space-y-8">
                <Tabs defaultValue="lorries" className="w-full">
                    <div className="flex items-center justify-between mb-8 border-b pb-1">
                        <TabsList className="bg-transparent h-auto p-0 gap-8">
                            <TabsTrigger
                                value="lorries"
                                className="relative h-10 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground transition-none data-[state=active]:border-b-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
                            >
                                <Truck className="h-4 w-4 mr-2" />
                                Lorries
                            </TabsTrigger>
                            <TabsTrigger
                                value="drivers"
                                className="relative h-10 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground transition-none data-[state=active]:border-b-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
                            >
                                <UserIcon className="h-4 w-4 mr-2" />
                                Drivers
                            </TabsTrigger>
                        </TabsList>
                    </div>
                    <TabsContent value="lorries" className="mt-0 outline-none transition-all duration-300 animate-in fade-in slide-in-from-bottom-2">
                        <LorryManagement />
                    </TabsContent>
                    <TabsContent value="drivers" className="mt-0 outline-none transition-all duration-300 animate-in fade-in slide-in-from-bottom-3">
                        <DriverManagement />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
