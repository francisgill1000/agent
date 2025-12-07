"use client";

import { LogOut, User } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import axiosInstance from "@/lib/axios";
import useUser from "@/hooks/useUser";

export default function Header() {
    const pathname = usePathname();
    const router = useRouter();
    const { user } = useUser();

    // Hide header on auth routes
    if (
        pathname?.startsWith("/login") ||
        pathname?.startsWith("/signup") ||
        pathname?.startsWith("/forgot-password")
    ) {
        return null;
    }

    // Logout function
    const handleLogout = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) return router.push("/login");

            await axiosInstance.post(`logout`);

            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.dispatchEvent(new Event("authChange"));

            router.push("/login");
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <div className="bg-primary p-4 flex items-center justify-between">
            {/* User Info */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full text-black bg-brand-400 flex items-center justify-center">
                    <User className="w-6 h-6 text-black" />
                </div>
                <div>
                    <p className="font-bold text-lg">{user?.name || "Agent"}</p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                        AG-{user?.user_code || "Agent"}
                    </p>
                </div>
            </div>

            {/* Logout Button */}
            <LogOut onClick={handleLogout} className="text-brand-400"/>
        </div>
    );
}
