"use client";

import { ApprovalList } from "@/components/dashboard/ApprovalList";
import { DashboardHeader } from "@/components/DashboardHeader";
import { User } from "@/lib/types";
import { useEffect, useState } from "react";

export default function ApprovalsPage() {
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

    if (user.role === 'ACCOUNTANT') {
        return <div className="p-8 text-red-500">Access Denied</div>;
    }

    return (
        <div className="flex flex-col min-h-full">
            <DashboardHeader
                title="Approvals"
                breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Approvals" }]}
                user={user}
            />
            <div className="p-6 md:p-8">
                <p className="mb-4 text-muted-foreground">Review and approve pending trips.</p>
                <ApprovalList role={user.role as 'OWNER' | 'MANAGER'} />
            </div>
        </div>
    );
}
