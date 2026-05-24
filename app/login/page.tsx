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

            // Wait for the response data before checking tokens or roles
            const data = await response.json();

            if (response.ok && data.token) {
                // Save credentials to localStorage for shared access
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                // Direct to admin port 3001 or client home
                if (data.user && data.user.role === "admin") {
                    window.location.replace("http://localhost:3001");
                } else {
                    router.push("/");
                }
            } else {
                setError(data.message || "Invalid credentials.");
            }
        } catch (err) {
            console.error("Login connection error:", err);
            setError("Cannot connect to backend server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4 text-black">
            <div className="bg-white p-8 rounded-[25px] shadow-2xl max-w-sm w-full border border-gray-100">
                <h2 className="text-2xl font-black text-center uppercase tracking-wider mb-1">
                    Pamasoul Login
                </h2>
                <p className="text-center text-gray-400 text-xs mb-6">
                    Sign in to access your account
                </p>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold mb-4 text-center border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900"
                            placeholder="example@gmail.com"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            required
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 bg-red-500 hover:bg-gray-800 disabled:bg-gray-400 text-white font-bold rounded-lg uppercase tracking-wider text-xs transition shadow-md mt-2"
                    >
                        {loading ? "Authenticating..." : "Log In"}
                    </button>
                </form>
            </div>
        </div>
    );
}