"use client";

import { useState, useEffect } from "react";
import { User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Trash2, MessageCircle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function UserManagement() {
    // List Users Logic
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    // Form Logic
    const [formData, setFormData] = useState({ name: "", username: "", password: "", phone: "", role: "MANAGER" });
    const [creating, setCreating] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchUsers = async () => {
        try {
            const res = await fetch("/api/users");
            const data = await res.json();
            if (data.users) {
                // Filter out the current user (assuming we handle that in backend or just show all but owner can't delete self easily)
                // Actually API returns all.
                setUsers(data.users);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setCreating(true);
        setError("");
        setSuccess("");

        try {
            const res = await fetch("/api/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    username: formData.username,
                    password: formData.password,
                    role: formData.role
                })
            });
            const data = await res.json();

            if (res.ok) {
                setSuccess("User created successfully!");
                fetchUsers();

                // WhatsApp Integration
                // Format: https://wa.me/<number>?text=<message>
                if (formData.phone) {
                    const message = `Hello ${formData.name}, your account for B-S has been created.\nURL: ${window.location.origin}/login\nUsername: ${formData.username}\nPassword: ${formData.password}\nRole: ${formData.role}`;
                    const url = `https://wa.me/${formData.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
                    window.open(url, '_blank');
                }

                setFormData({ name: "", username: "", password: "", phone: "", role: "MANAGER" });
            } else {
                setError(data.error || "Failed to create user");
            }
        } catch (e) {
            setError("Error creating user");
        } finally {
            setCreating(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this user?")) return;

        try {
            // Need to implement DELETE API first (or use existing if supported)
            // Assuming /api/users supports DELETE, but it likely doesn't yet. 
            // I will need to update the API route.
            const res = await fetch(`/api/users?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                fetchUsers();
            } else {
                alert("Failed to delete user");
            }
        } catch (e) {
            console.error("Delete failed", e);
        }
    };

    return (
        <div className="space-y-6">
            <Card className="border-t-4 border-t-emerald-600 shadow-sm">
                <CardHeader>
                    <CardTitle>Invite New User</CardTitle>
                    <CardDescription>Create an account and send credentials via WhatsApp.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="space-y-4">
                        {success && <div className="p-3 text-sm text-success bg-success-soft rounded-md">{success}</div>}
                        {error && <div className="p-3 text-sm text-error bg-error-soft rounded-md flex items-center gap-2"><AlertCircle className="h-4 w-4 text-error" />{error}</div>}

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Alice Smith" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone (for WhatsApp)</Label>
                                <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="919876543210" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="username">Username</Label>
                                <Input id="username" name="username" value={formData.username} onChange={handleChange} required placeholder="alice_manager" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Secret123" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="role">Role</Label>
                                <Select
                                    value={formData.role}
                                    onValueChange={(val) => setFormData({ ...formData, role: val })}
                                    required
                                >
                                    <SelectTrigger id="role">
                                        <SelectValue placeholder="Select Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="MANAGER">Manager</SelectItem>
                                        <SelectItem value="ACCOUNTANT">Accountant</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <Button type="submit" className="w-full" disabled={creating}>
                            {creating ? "Creating..." : <><MessageCircle className="mr-2 h-4 w-4" /> Create & Invite via WhatsApp</>}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Users List</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Username</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(u => (
                                <TableRow key={u.id}>
                                    <TableCell className="font-medium">{u.name}</TableCell>
                                    <TableCell>{u.username}</TableCell>
                                    <TableCell><Badge variant="outline">{u.role}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        {u.role !== 'OWNER' && (
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(u.id)}>
                                                <Trash2 className="h-4 w-4 text-error" />
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                            {users.length === 0 && !loading && (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground">No users found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
