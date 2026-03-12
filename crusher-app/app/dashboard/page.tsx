import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { OwnerDashboard } from "@/components/dashboard/OwnerDashboard";
import { ManagerDashboard } from "@/components/dashboard/ManagerDashboard";
import { AccountantDashboard } from "@/components/dashboard/AccountantDashboard";

export default function DashboardPage() {
    const sessionCookie = cookies().get("user_session");

    if (!sessionCookie) {
        redirect("/login");
    }

    const session = JSON.parse(sessionCookie.value);
    const db = getDb();
    const user = db.users.find((u) => u.id === session.id);

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="space-y-6">
            {user.role === "OWNER" && <OwnerDashboard user={user} />}
            {user.role === "MANAGER" && <ManagerDashboard user={user} />}
            {user.role === "ACCOUNTANT" && <AccountantDashboard user={user} />}
        </div>
    );
}
