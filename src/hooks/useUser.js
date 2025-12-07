"use client";

import { useState, useEffect } from "react";

export default function useUser() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        try {
            const stored = localStorage.getItem("user");
            if (stored) {
                setUser(JSON.parse(stored));
            }
        } catch (error) {
            console.error("Error parsing user from localStorage", error);
        }
    }, []);

    return { user, setUser };
}
