"use client";

import { User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList, Timer, Plus, Receipt } from "lucide-react";
import { TripList } from "./TripList";

export function AccountantDashboard({ user }: { user: User }) {
    return (
        <div className="flex flex-col gap-10 font-outfit">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black tracking-tighter text-white uppercase">Accounting</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Financial Precision</p>
                </div>
                <div className="flex items-center gap-4">
                    <Button className="bg-slate-900/80 border border-slate-800 hover:bg-slate-800 text-slate-300 font-black rounded-2xl py-6 px-6 transition-all backdrop-blur-md flex items-center gap-2">
                        <Receipt className="w-4 h-4" /> RECEIPT
                    </Button>
                    <Button className="bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl py-6 px-8 transition-all shadow-xl shadow-indigo-600/20 flex items-center gap-2">
                        <Plus className="w-5 h-5" /> NEW ENTRY
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Recorded Today</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-white mb-1">08</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-indigo-400 text-xs font-black">Logged</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">Entries</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-2/3 bg-indigo-600" />
                    </div>
                </Card>

                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Pending Approval</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-amber-500 mb-1">03</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-amber-400 text-xs font-black">Waiting</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">Manager</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-1/3 bg-amber-500" />
                    </div>
                </Card>
            </div>

            <Card className="bg-slate-900/20 border-slate-800/50 backdrop-blur-sm rounded-[2.5rem] overflow-hidden border-2">
                <CardHeader className="p-10 pb-0">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">Recent Logs</h3>
                    <p className="text-slate-500 font-bold font-sans text-sm">Real-time synchronization of financial records</p>
                </CardHeader>
                <CardContent className="p-10">
                    <TripList />
                </CardContent>
            </Card>
        </div>
    );
}
