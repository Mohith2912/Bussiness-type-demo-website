"use client";

import { User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Activity, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ManagerDashboard({ user }: { user: User }) {
    return (
        <div className="flex flex-col gap-10 font-outfit">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black tracking-tighter text-white uppercase">Management</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Operational Intelligence</p>
                </div>
                <div className="flex items-center gap-4">
                    <Button className="bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl py-6 px-8 transition-all shadow-xl shadow-indigo-600/20">
                        REVIEW APPROVALS
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2 relative">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Pending Review</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-white mb-1">05</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-indigo-400 text-xs font-black">Awaiting</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">Validation</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-2/3 bg-indigo-600" />
                    </div>
                </Card>

                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Approved Today</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-emerald-500 mb-1">12</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-emerald-400 text-xs font-black">Processed</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">Successfully</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-full bg-emerald-500" />
                    </div>
                </Card>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-indigo-600/10 border-2 border-indigo-500/30 backdrop-blur-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/30">
                        <Activity className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-white mb-1 leading-tight uppercase tracking-tight">System Status: Active</h3>
                        <p className="text-indigo-300 font-bold font-sans text-sm">Industrial logs are being synchronized in real-time.</p>
                    </div>
                </div>
                <Button className="bg-white text-indigo-950 font-black rounded-2xl py-6 px-10 transition-all shadow-xl shadow-white/10 flex items-center gap-2">
                    GO TO APPROVALS <ArrowUpRight className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
