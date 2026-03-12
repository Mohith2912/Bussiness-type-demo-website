"use client";

import { useState, useEffect } from "react";
import { Lorry } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Truck, Trash2, Search, Filter, Hash } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function LorryManagement() {
    const [lorries, setLorries] = useState<Lorry[]>([]);
    const [loading, setLoading] = useState(true);
    const [number, setNumber] = useState("");
    const [adding, setAdding] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchLorries = async () => {
        const res = await fetch("/api/resources/lorries");
        const data = await res.json();
        if (data.lorries) setLorries(data.lorries);
        setLoading(false);
    };

    useEffect(() => {
        fetchLorries();
    }, []);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        setAdding(true);
        if (!number) return;

        await fetch("/api/resources/lorries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ number })
        });
        setNumber("");
        setAdding(false);
        fetchLorries();
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this vehicle?")) return;
        await fetch(`/api/resources/lorries?id=${id}`, { method: "DELETE" });
        fetchLorries();
    };

    const filteredLorries = lorries.filter(l =>
        l.number.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getStatusColor = (status: Lorry['status']) => {
        switch (status) {
            case 'AVAILABLE': return 'bg-success text-success-foreground border-success/20';
            case 'ON_TRIP': return 'bg-primary text-primary-foreground border-primary/20';
            case 'MAINTENANCE': return 'bg-warning text-warning-foreground border-warning/20';
            default: return 'bg-secondary text-secondary-foreground';
        }
    };

    const getBorderColor = (status: Lorry['status']) => {
        switch (status) {
            case 'AVAILABLE': return 'border-l-success';
            case 'ON_TRIP': return 'border-l-primary';
            case 'MAINTENANCE': return 'border-l-warning';
            default: return 'border-l-border';
        }
    };

    return (
        <div className="space-y-6">
            <Card className="border-none shadow-none bg-transparent">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Lorry Fleet</h2>
                        <p className="text-muted-foreground">Manage and monitor your vehicle fleet status.</p>
                    </div>
                    <form onSubmit={handleAdd} className="flex gap-3 items-end p-4 bg-white dark:bg-slate-900 rounded-xl border shadow-sm">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Lorry Number</label>
                            <div className="relative">
                                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input
                                    value={number}
                                    onChange={e => setNumber(e.target.value)}
                                    placeholder="TN-01-AB-1234"
                                    className="h-10 w-[200px] pl-9"
                                />
                            </div>
                        </div>
                        <Button type="submit" disabled={adding || !number} className="h-10 px-4 bg-primary hover:bg-primary/90 transition-all shadow-md active:scale-95">
                            {adding ? "Adding..." : <><Plus className="mr-2 h-4 w-4" /> Add Lorry</>}
                        </Button>
                    </form>
                </div>

                <div className="flex items-center gap-3 mb-6 bg-white dark:bg-slate-900 p-2 rounded-lg border shadow-sm">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search lorries by number..."
                            className="pl-9 border-none bg-transparent focus-visible:ring-0 h-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />
                    <Button variant="ghost" size="sm" className="text-slate-500">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filteredLorries.map((lorry) => (
                        <div
                            key={lorry.id}
                            className={`group relative flex flex-col p-5 border rounded-xl bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 border-l-4 ${getBorderColor(lorry.status)}`}
                        >
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-slate-400 hover:text-destructive hover:bg-destructive/10 rounded-full"
                                    onClick={() => handleDelete(lorry.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border group-hover:bg-primary-soft transition-colors text-slate-600 group-hover:text-primary">
                                    <Truck className="h-6 w-6" />
                                </div>
                                <div className="space-y-0.5">
                                    <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{lorry.number}</h3>
                                    <div className="text-[10px] font-medium text-slate-400 uppercase tracking-tighter">
                                        ID: {lorry.id.slice(0, 8)}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center justify-between">
                                <Badge className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(lorry.status)}`}>
                                    {lorry.status.replace('_', ' ')}
                                </Badge>
                                <div className="flex -space-x-1.5">
                                    {/* Placeholder for small visual indicators like "On Trip" or "Recent Service" */}
                                    <div className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-900 bg-slate-100 flex items-center justify-center text-[8px] font-bold text-slate-400">
                                        V1
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredLorries.length === 0 && !loading && (
                        <div className="col-span-full flex flex-col items-center justify-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300">
                            <div className="p-4 rounded-full bg-slate-50 mb-4">
                                <Truck className="h-8 w-8 text-slate-300" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-600">No vehicles found</h3>
                            <p className="text-slate-400 text-sm">Try adjusting your search or add a new lorry.</p>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
}

