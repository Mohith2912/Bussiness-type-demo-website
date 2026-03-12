"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    Users,
    Truck,
    FileText,
    LogOut,
    Settings,
    Menu,
    FileCheck,
    CreditCard,
    Zap
} from "lucide-react";
import { User } from "@/lib/types";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface SidebarProps {
    user: User;
}

export function Sidebar({ user }: SidebarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login");
        router.refresh();
    };

    const navItems = [
        {
            label: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard,
            roles: ['OWNER', 'MANAGER', 'ACCOUNTANT']
        },
        {
            label: "Team",
            href: "/dashboard/users",
            icon: Users,
            roles: ['OWNER']
        },
        {
            label: "Fleet",
            href: "/dashboard/fleet",
            icon: Truck,
            roles: ['OWNER']
        },
        {
            label: "Approvals",
            href: "/dashboard/approvals",
            icon: FileCheck,
            roles: ['OWNER', 'MANAGER']
        },
        {
            label: "Accounts",
            href: "/dashboard/trips",
            icon: FileText,
            roles: ['ACCOUNTANT', 'OWNER']
        },
        {
            label: "Subscription",
            href: "/dashboard/subscription",
            icon: CreditCard,
            roles: ['OWNER', 'MANAGER']
        }
    ];

    const filteredNavs = navItems.filter(item => item.roles.includes(user.role));

    return (
        <>
            <div className={cn("hidden md:flex flex-col h-screen fixed left-0 top-0 w-72 bg-slate-950/80 backdrop-blur-3xl border-r border-slate-800/50 shadow-2xl z-40 font-outfit")}>
                {/* Logo Section */}
                <div className="p-8 flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-lg shadow-indigo-600/20">
                        B
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black tracking-tighter text-white">S SOLUTION</span>
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest leading-none">Intelligence</span>
                    </div>
                </div>

                {/* Navigation Section */}
                <div className="flex-1 px-4 py-2 overflow-y-auto custom-scrollbar">
                    <div className="space-y-2">
                        {filteredNavs.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link key={item.href} href={item.href}>
                                    <div
                                        className={cn(
                                            "group flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 cursor-pointer mb-2",
                                            isActive
                                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                                                : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                                        )}
                                    >
                                        <item.icon className={cn("w-5 h-5 transition-transform duration-300 group-hover:scale-110", isActive ? "text-white" : "text-slate-500 group-hover:text-indigo-400")} />
                                        <span className="font-bold text-sm tracking-wide">{item.label}</span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* User Profile Section */}
                <div className="p-6 border-t border-slate-800/50 bg-slate-900/30 backdrop-blur-md relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                    <div className="flex items-center gap-4 mb-6 relative z-10">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 p-0.5 shadow-lg">
                            <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-lg font-black text-white">
                                {user.name.charAt(0)}
                            </div>
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-sm font-black text-white truncate">{user.name}</span>
                            <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{user.role}</span>
                                {(user.role === 'OWNER' || user.role === 'MANAGER') && (
                                    <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                                        <Zap className="w-2 h-2 text-indigo-400 fill-indigo-400" />
                                        <span className="text-[8px] font-black text-indigo-400 uppercase">Pro</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        className="w-full justify-start text-xs font-black text-slate-500 hover:text-rose-400 hover:bg-rose-500/5 rounded-xl border border-slate-800/50 py-6 transition-all relative z-10"
                        onClick={handleLogout}
                    >
                        <LogOut className="mr-3 h-4 w-4" />
                        TERMINATE SESSION
                    </Button>
                </div>
            </div>

            {/* Mobile Header */}
            <div className="md:hidden flex items-center justify-between p-6 bg-slate-950 border-b border-slate-900 sticky top-0 z-50 font-outfit">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-black text-sm text-white">B</div>
                    <span className="font-black tracking-tighter text-white">S</span>
                </div>
                <Button variant="ghost" size="icon" className="text-slate-400" onClick={() => setIsOpen(!isOpen)}>
                    <Menu className="h-7 w-7" />
                </Button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl p-8 flex flex-col font-outfit">
                    <div className="flex justify-between items-center mb-12">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-black text-sm text-white">B</div>
                            <span className="font-black tracking-tighter text-white text-xl">S SOLUTION</span>
                        </div>
                        <Button variant="ghost" size="icon" className="text-slate-400" onClick={() => setIsOpen(false)}>
                            <Menu className="h-8 w-8" />
                        </Button>
                    </div>

                    <div className="space-y-4 flex-1">
                        {filteredNavs.map((item) => (
                            <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                                <div className={cn(
                                    "flex items-center gap-4 p-5 rounded-2xl font-black text-lg transition-all",
                                    pathname === item.href ? "bg-indigo-600 text-white" : "text-slate-400"
                                )}>
                                    <item.icon className="w-6 h-6" />
                                    {item.label}
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-auto border-t border-slate-800 pt-8">
                        <Button
                            variant="destructive"
                            className="w-full h-16 rounded-2xl font-black text-lg"
                            onClick={handleLogout}
                        >
                            <LogOut className="mr-3 h-6 w-6" />
                            Sign Out
                        </Button>
                    </div>
                </div>
            )}
        </>
    );
}
