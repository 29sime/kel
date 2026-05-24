"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await fetch("http://localhost:8000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok && data.token) {
                // Shared authentication storage for both ports
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                // Force full browser navigation between ports
                if (data.user && data.user.role === "admin") {
                    window.location.replace("http://localhost:3001/");
                } else {
                    router.push("/");
                }
            } else {
                setError(data.message || "Invalid credentials.");
            }
        } catch (err) {
            setError("Cannot connect to backend server.");
        } finally {
            setLoading(false);
        }
    };

    // ... (rest of your return JSX for the login form)
}