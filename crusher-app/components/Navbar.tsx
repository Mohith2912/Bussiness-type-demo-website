"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut, Bell, Search, Settings } from "lucide-react";
import { useState, useEffect } from "react";

interface UserData {
    name: string;
    role: string;
}

export function Navbar() {
    const router = useRouter();
    const [user, setUser] = useState<UserData | null>(null);

    useEffect(() => {
        fetch("/api/auth/me")
            .then((res) => res.json())
            .then((data) => {
                if (data.user) {
                    setUser(data.user);
                } else {
                    router.push("/login");
                }
            });
    }, [router]);

    return (
        <nav className="sticky top-0 z-30 w-full bg-slate-950/50 backdrop-blur-xl border-b border-slate-800/50 px-8 py-4 font-outfit">
            <div className="flex items-center justify-between max-w-[1600px] mx-auto">
                <div className="flex items-center gap-8">
                    <div className="relative group hidden sm:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search records..."
                            className="bg-slate-900/50 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all w-64 uppercase font-black tracking-widest text-[10px]"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-950" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl">
                            <Settings className="w-5 h-5" />
                        </Button>
                    </div>

                    <div className="h-8 w-[1px] bg-slate-800 mx-2" />

                    {user && (
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col text-right hidden lg:flex">
                                <span className="text-[11px] font-black text-white uppercase tracking-wider">{user.name}</span>
                                <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest leading-none mt-1">{user.role}</span>
                            </div>
                            <div className="h-10 w-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center font-black text-indigo-400">
                                {user.name.charAt(0)}
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                                onClick={async () => {
                                    await fetch("/api/auth/logout", { method: "POST" });
                                    router.push("/login");
                                    router.refresh();
                                }}
                            >
                                <LogOut className="w-5 h-5" />
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
