"use client";

import { User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Truck, Users, Activity, FileCheck, ArrowUpRight, TrendingUp } from "lucide-react";

export function OwnerDashboard({ user }: { user: User }) {
    return (
        <div className="flex flex-col gap-10 font-outfit">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black tracking-tighter text-white uppercase">Overview</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Aesthetics & Intelligence</p>
                </div>
                <div className="flex items-center gap-4">
                    <Button className="bg-slate-900/80 border border-slate-800 hover:bg-slate-800 text-slate-300 font-black rounded-2xl py-6 px-6 transition-all backdrop-blur-md">
                        REPORTS
                    </Button>
                    <Button className="bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl py-6 px-8 transition-all shadow-xl shadow-indigo-600/20">
                        NEW TRIP
                    </Button>
                </div>
            </div>

            {/* Main Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2 relative">
                    <div className="absolute top-0 right-0 p-6">
                        <TrendingUp className="w-5 h-5 text-emerald-500" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Total Revenue</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-white mb-1">₹45,231</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-emerald-500 text-xs font-black">+24%</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">vs last week</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-2/3 bg-indigo-600" />
                    </div>
                </Card>

                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Active Fleet</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-white mb-1">12</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-indigo-400 text-xs font-black">Stable</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">Operations</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-1/2 bg-indigo-400" />
                    </div>
                </Card>

                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Pending Approvals</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-rose-500 mb-1">03</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-rose-400 text-xs font-black">Urgent</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">Attention</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-1/4 bg-rose-600" />
                    </div>
                </Card>

                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all border-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Team Size</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-8">
                        <div className="text-4xl font-black text-white mb-1">08</div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-amber-500 text-xs font-black">Full</span>
                            <span className="text-slate-600 text-[10px] font-bold uppercase">Capacity</span>
                        </div>
                    </CardContent>
                    <div className="h-1.5 w-full bg-slate-950/50">
                        <div className="h-full w-full bg-amber-500" />
                    </div>
                </Card>
            </div>

            {/* Secondary Sections */}
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 p-10 rounded-[2.5rem] bg-slate-900/40 border-2 border-slate-800 backdrop-blur-xl min-h-[400px]">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Recent Analytics</h3>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-indigo-600 shadow-lg shadow-indigo-600/50" />
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active System</span>
                        </div>
                    </div>
                    {/* Placeholder for Chart */}
                    <div className="w-full h-64 bg-slate-950/50 rounded-3xl flex items-center justify-center border border-slate-800/50 border-dashed">
                        <span className="text-slate-600 font-bold uppercase tracking-widest text-[10px]">Real-time Visualization Engine</span>
                    </div>
                </div>

                <div className="p-10 rounded-[2.5rem] bg-indigo-600/10 border-2 border-indigo-500/30 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500" />
                    <div>
                        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-600/20">
                            <Activity className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-2 leading-tight">PLATFORM<br />INTELLIGENCE</h3>
                        <p className="text-indigo-300 font-bold font-sans text-sm leading-relaxed mb-6">
                            Your operations are running at peak efficiency. All AI models are synchronized with real-time logs.
                        </p>
                    </div>
                    <Button className="w-full py-6 rounded-2xl bg-white text-indigo-950 font-black hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                        VIEW CLOUD LOGS <ArrowUpRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
