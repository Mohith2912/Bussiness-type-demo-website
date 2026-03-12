"use client";

import { useState, useEffect } from "react";
import { Driver } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, User, Trash2, Phone, Search, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function DriverManagement() {
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ name: "", phone: "" });
    const [adding, setAdding] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchDrivers = async () => {
        const res = await fetch("/api/resources/drivers");
        const data = await res.json();
        if (data.drivers) setDrivers(data.drivers);
        setLoading(false);
    };

    useEffect(() => {
        fetchDrivers();
    }, []);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        setAdding(true);
        if (!formData.name || !formData.phone) return;

        await fetch("/api/resources/drivers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });
        setFormData({ name: "", phone: "" });
        setAdding(false);
        fetchDrivers();
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this driver?")) return;
        await fetch(`/api/resources/drivers?id=${id}`, { method: "DELETE" });
        fetchDrivers();
    };

    const filteredDrivers = drivers.filter(d =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.phone.includes(searchQuery)
    );

    const getStatusColor = (status: Driver['status']) => {
        switch (status) {
            case 'AVAILABLE': return 'bg-success text-success-foreground border-success/20';
            case 'ON_TRIP': return 'bg-primary text-primary-foreground border-primary/20';
            case 'LEAVE': return 'bg-destructive text-destructive-foreground border-destructive/20';
            default: return 'bg-secondary text-secondary-foreground';
        }
    };

    const getBorderColor = (status: Driver['status']) => {
        switch (status) {
            case 'AVAILABLE': return 'border-l-success';
            case 'ON_TRIP': return 'border-l-primary';
            case 'LEAVE': return 'border-l-destructive';
            default: return 'border-l-border';
        }
    };

    return (
        <div className="space-y-6">
            <Card className="border-none shadow-none bg-transparent">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Drivers</h2>
                        <p className="text-muted-foreground">Manage and track your fleet drivers status.</p>
                    </div>
                    <form onSubmit={handleAdd} className="flex flex-wrap gap-3 items-end p-4 bg-white dark:bg-slate-900 rounded-xl border shadow-sm">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Name</label>
                            <Input
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                placeholder="E.g. John Doe"
                                className="h-10 w-[180px]"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</label>
                            <Input
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="Phone number"
                                className="h-10 w-[150px]"
                            />
                        </div>
                        <Button type="submit" disabled={adding || !formData.name || !formData.phone} className="h-10 px-4 bg-primary hover:bg-primary/90 transition-all shadow-md active:scale-95">
                            {adding ? "Adding..." : <><Plus className="mr-2 h-4 w-4" /> Add Driver</>}
                        </Button>
                    </form>
                </div>

                <div className="flex items-center gap-3 mb-6 bg-white dark:bg-slate-900 p-2 rounded-lg border shadow-sm">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search drivers by name or phone..."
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
                    {filteredDrivers.map((driver) => (
                        <div
                            key={driver.id}
                            className={`group relative flex flex-col p-5 border rounded-xl bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 border-l-4 ${getBorderColor(driver.status)}`}
                        >
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-slate-400 hover:text-destructive hover:bg-destructive/10 rounded-full"
                                    onClick={() => handleDelete(driver.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-slate-50 dark:bg-slate-800 border group-hover:bg-primary-soft transition-colors text-slate-600 group-hover:text-primary">
                                    <User className="h-6 w-6" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{driver.name}</h3>
                                    <div className="flex items-center text-sm font-medium text-slate-500 gap-1.5">
                                        <Phone className="h-3.5 w-3.5" />
                                        {driver.phone}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center justify-between">
                                <Badge className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(driver.status)}`}>
                                    {driver.status.replace('_', ' ')}
                                </Badge>
                                <div className="text-[10px] font-medium text-slate-400 uppercase tracking-tighter">
                                    ID: {driver.id.slice(0, 8)}
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredDrivers.length === 0 && !loading && (
                        <div className="col-span-full flex flex-col items-center justify-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300">
                            <div className="p-4 rounded-full bg-slate-50 mb-4">
                                <User className="h-8 w-8 text-slate-300" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-600">No drivers found</h3>
                            <p className="text-slate-400 text-sm">Try adjusting your search or add a new driver.</p>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
}

