"use client";

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LogOut, Settings, User as UserIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface DashboardHeaderProps {
    title: string;
    breadcrumbs: { label: string; href?: string }[];
    user: User;
    actions?: React.ReactNode;
}

export function DashboardHeader({ title, breadcrumbs, user }: DashboardHeaderProps) {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login");
        router.refresh();
    };

    // Theme preview presets
    const presets = {
        indigo: { primary: "241 76% 54%", ring: "241 76% 64%" },
        teal: { primary: "174 72% 35%", ring: "174 72% 50%" },
        orange: { primary: "28 90% 55%", ring: "28 90% 65%" },
    };

    const setPreset = (key: keyof typeof presets) => {
        const p = presets[key];
        if (typeof document !== "undefined") {
            document.documentElement.style.setProperty("--primary", p.primary);
            document.documentElement.style.setProperty("--ring", p.ring);
        }
    };

    const toggleDark = () => {
        if (typeof document !== "undefined") {
            document.documentElement.classList.toggle("dark");
        }
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b bg-slate-900 dark:bg-slate-950 backdrop-blur-md px-6 shadow-lg border-slate-800">
            <div className="flex flex-col gap-1">
                <Breadcrumb>
                    <BreadcrumbList>
                        {breadcrumbs.map((crumb, index) => (
                            <div key={index} className="flex items-center">
                                <BreadcrumbItem>
                                    {crumb.href ? (
                                        <BreadcrumbLink href={crumb.href} className="text-slate-300 hover:text-white">{crumb.label}</BreadcrumbLink>
                                    ) : (
                                        <BreadcrumbPage className="text-slate-400">{crumb.label}</BreadcrumbPage>
                                    )}
                                </BreadcrumbItem>
                                {index < breadcrumbs.length - 1 && <BreadcrumbSeparator className="text-slate-600" />}
                            </div>
                        ))}
                    </BreadcrumbList>
                </Breadcrumb>
                <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
            </div>

            <div className="flex items-center gap-4">
                {/* Actions and theme controls slot */}
                <div className="hidden md:flex items-center gap-3 mr-2">
                    {/* actions slot will be injected by pages */}
                    {/* @ts-ignore */}
                    {/** actions placeholder **/}
                </div>
                <div className="text-right hidden md:block">
                    <p className="text-sm font-semibold text-foreground">{user.name}</p>
                    <p className="text-xs text-foreground/70 capitalize">{user.role.toLowerCase()}</p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                    <select
                        aria-label="Theme preview"
                        onChange={(e) => setPreset(e.target.value as keyof typeof presets)}
                        className="text-sm rounded-md border px-2 py-1 bg-white dark:bg-slate-800"
                    >
                        <option value="indigo">Indigo</option>
                        <option value="teal">Teal</option>
                        <option value="orange">Orange</option>
                    </select>
                    <button onClick={toggleDark} className="text-sm rounded-md px-2 py-1 border bg-white dark:bg-slate-800">Toggle Theme</button>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Avatar className="cursor-pointer hover:opacity-80 transition-opacity ring-1 ring-indigo-50 dark:ring-slate-700">
                            {/* Initials as fallback */}
                                <AvatarFallback className="bg-primary-soft text-primary font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="border border-primary-soft bg-white dark:bg-slate-800">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <UserIcon className="mr-2 h-4 w-4" /> Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Settings className="mr-2 h-4 w-4" /> Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-error focus:text-error" onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4 text-error" /> Sign Out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
