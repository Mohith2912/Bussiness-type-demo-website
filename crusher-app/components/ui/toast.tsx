"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export type ToastVariant = "success" | "error" | "info";

interface ToastProps {
    message: string;
    variant?: ToastVariant;
    duration?: number;
    onClose: () => void;
}

export function Toast({ message, variant = "success", duration = 3000, onClose }: ToastProps) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onClose, 300); // Wait for fade-out
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const variants = {
        success: "bg-success-soft border-success text-success",
        error: "bg-error-soft border-error text-error",
        info: "bg-info-soft border-info text-info",
    };

    const icons = {
        success: <CheckCircle2 className="h-5 w-5 text-success" />,
        error: <AlertCircle className="h-5 w-5 text-error" />,
        info: <AlertCircle className="h-5 w-5 text-info" />,
    };

    return (
        <div className={cn(
            "fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg transition-all duration-300 transform",
            variants[variant],
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        )}>
            {icons[variant]}
            <p className="text-sm font-medium">{message}</p>
            <button
                onClick={() => { setIsVisible(false); setTimeout(onClose, 300); }}
                className="ml-2 hover:opacity-70"
                aria-label="Close toast"
            >
                <X className="h-4 w-4" />
            </button>
        </div>
    );
}

// Simple internal context/state logic for multiple toasts could be added but for now we use it per-page.
