"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Loader2 } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            console.log("Submitting login for:", data.username);
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await res.json();
            console.log("Login API response:", result);

            if (res.ok) {
                console.log("Login successful, redirecting to /dashboard");
                router.push("/dashboard");
                // Force a hard refresh if needed
                window.location.href = "/dashboard";
            } else {
                setError(result.error || "Invalid username or password");
            }
        } catch (e) {
            console.error("Login error:", e);
            setError("An error occurred during login");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex flex-col justify-center items-center bg-slate-900 text-white p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 to-slate-900 z-0" />
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1599818451336-6e47b3518926?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale" />

                <div className="relative z-10 max-w-md text-center space-y-6">
                    <h1 className="text-4xl font-bold tracking-tight">B-S</h1>
                    <p className="text-lg text-slate-300">
                        The ultimate business solution platform. Streamline your industrial operations, track logistics, and maximize efficiency.
                    </p>
                </div>

                <div className="absolute bottom-8 text-xs text-slate-500 z-10">
                    &copy; 2026 B-S Inc. All rights reserved.
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex items-center justify-center p-8 bg-slate-50 dark:bg-slate-950">
                <Card className="w-full max-w-md border-0 shadow-none bg-transparent">
                    <CardHeader className="space-y-1 text-center">
                        <CardTitle className="text-3xl font-bold tracking-tighter">Welcome back</CardTitle>
                        <CardDescription>Enter your credentials to access your dashboard</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md flex items-center gap-2">
                                    <AlertCircle className="h-4 w-4" />
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <Label htmlFor="username">Username</Label>
                                <Input id="username" name="username" placeholder="Enter your username" required className="h-11" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" type="password" placeholder="Enter your password" required className="h-11" />
                            </div>
                            <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Logging in...</> : "Sign In"}
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4 text-center text-sm text-muted-foreground">
                        <div>
                            Don't have an account?{" "}
                            <Link href="/register" className="underline hover:text-primary underline-offset-4">
                                Register as Owner
                            </Link>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
