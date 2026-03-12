"use client";

import { UserManagement } from "@/components/dashboard/UserManagement";
import { DashboardHeader } from "@/components/DashboardHeader";
import { User } from "@/lib/types";
import { useEffect, useState } from "react";

export default function UsersPage() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        // Fetch current user or get from session context/prop if we had a provider
        // For now, fetch from a simple endpoint or just parse cookie wrapper if we had one
        // Actually, the layout wraps this. We might need a client-side user context.
        // For urgency, let's fetch /api/auth/me or similar, OR just rely on the component fetching its own data.
        // But DashboardHeader needs user.
        // Let's create a simple hook or just fetch.
        // Since we don't have /api/auth/me, let's parse the cookie if possible or just use a placeholder until we fix context.
        // Wait, the layout has the user. We can pass it down? layouts don't pass props to children easily in Next 13+.
        // Better way: simple fetch for 'me'.
        const fetchMe = async () => {
            // quick hack: read cookie in client? No, httpOnly.
            // We need an endpoint.
            // For now, let's use a dummy user for the header to not block progress, 
            // OR better, create /api/auth/me.
            // I'll create /api/auth/me quickly.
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
                title="Team & Users"
                breadcrumbs={[{ label: "B-S", href: "/dashboard" }, { label: "Users" }]}
                user={user}
            />
            <div className="p-6 md:p-8">
                <UserManagement />
            </div>
        </div>
    );
}
