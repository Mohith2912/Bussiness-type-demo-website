import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const sessionCookie = cookies().get("user_session");

    if (!sessionCookie) {
        redirect("/login");
    }

    let session;
    try {
        session = JSON.parse(sessionCookie.value);
    } catch (e) {
        redirect("/login");
    }

    const db = getDb();
    const user = db.users.find((u) => u.id === session.id);

    if (!user) {
        redirect("/login");
    }

    // SUBSCRIPTION STATUS (Informational only)
    const isSubscribed = user.role === 'OWNER' || user.role === 'MANAGER' ? (user as any).subscription_status === 'ACTIVE' : true;

    const safeUser = { ...user, password: "" };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 flex font-outfit selection:bg-indigo-500/30">
            {/* Sidebar remains fixed on the left */}
            <Sidebar user={safeUser as any} />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col md:ml-72 min-h-screen relative overflow-x-hidden">
                {/* Background Glows for the Dashboard context */}
                <div className="fixed top-0 right-0 w-[50%] h-[50%] bg-indigo-600/10 blur-[150px] rounded-full -z-10 animate-pulse pointer-events-none" />
                <div className="fixed bottom-0 left-72 w-[30%] h-[30%] bg-emerald-600/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

                <Navbar />

                <main className="flex-1 p-6 lg:p-10 max-w-[1600px] mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
