"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ChevronRight, AlertCircle, CheckCircle2 } from "lucide-react";

interface AdminLoginProps {
    onLogin: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(false);

        // Simulated delay for "cinematic" feel
        setTimeout(() => {
            // Hardcoded password for demo as requested
            if (password === "ecelladmin2026") {
                setSuccess(true);
                setTimeout(() => {
                    onLogin();
                }, 1500); // Wait for success animation
            } else {
                setError(true);
                setLoading(false);
            }
        }, 800);
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#050505] overflow-hidden">
            {/* Background Animated Gradient */}
            <div className="absolute inset-0 z-0 opacity-30">
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] animate-[spin_60s_linear_infinite] opacity-20 bg-[conic-gradient(from_0deg,transparent_0deg,#FF1744_100deg,transparent_200deg,#FF5722_300deg,transparent_360deg)] filter blur-[100px]" />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 z-0 bg-[url('/grid.svg')] opacity-10" />

            <AnimatePresence>
                {!success ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 w-full max-w-md p-1"
                    >
                        {/* Glassmorphic Card */}
                        <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                            {/* Neon Glow Border Effect */}
                            <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${error ? "opacity-100" : "opacity-0"}`}>
                                <div className="absolute inset-0 rounded-2xl border border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.3)_inset]" />
                            </div>
                            <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${!error && !success ? "opacity-100" : "opacity-0"}`}>
                                <div className="absolute inset-0 rounded-2xl border border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.1)_inset]" />
                            </div>

                            <div className="p-8 md:p-10">
                                <div className="flex flex-col items-center mb-8 text-center">
                                    <motion.div
                                        initial={{ y: -20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="mb-4 p-3 rounded-full bg-white/5 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                                    >
                                        <Lock className="w-6 h-6 text-white/80" />
                                    </motion.div>

                                    <motion.h1
                                        initial={{ y: -10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-white to-red-400 font-sans tracking-tight mb-2"
                                    >
                                        Authorized Access
                                    </motion.h1>

                                    <motion.p
                                        initial={{ y: -5, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className="text-sm text-gray-400 tracking-wide uppercase"
                                    >
                                        E-Cell Admin Panel • Management
                                    </motion.p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="relative group">
                                        <motion.div
                                            animate={error ? { x: [-5, 5, -5, 5, 0] } : {}}
                                            transition={{ duration: 0.4 }}
                                        >
                                            <input
                                                type="password"
                                                value={password}
                                                onChange={(e) => {
                                                    setPassword(e.target.value);
                                                    if (error) setError(false);
                                                }}
                                                placeholder="Enter Access Key"
                                                className={`w-full bg-black/40 border ${error ? "border-red-500/50 text-red-200" : "border-white/10 text-white focus:border-red-500/50"} rounded-xl px-4 py-4 outline-none placeholder-gray-600 transition-all duration-300 focus:shadow-[0_0_20px_rgba(239,68,68,0.2)]`}
                                            />
                                        </motion.div>

                                        <AnimatePresence>
                                            {error && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    className="absolute right-4 top-4 text-red-500"
                                                >
                                                    <AlertCircle size={20} />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {error && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-red-400 text-xs text-center font-medium tracking-wide"
                                        >
                                            ACCESS DENIED • INVALID CREDENTIALS
                                        </motion.p>
                                    )}

                                    <motion.button
                                        whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(239, 68, 68, 0.4)" }}
                                        whileTap={{ scale: 0.98 }}
                                        disabled={loading}
                                        className={`w-full relative group overflow-hidden rounded-xl p-4 font-semibold tracking-wide transition-all duration-300
                      ${loading ? "bg-gray-800 cursor-wait" : "bg-gradient-to-r from-red-600 via-orange-600 to-red-600 bg-[length:200%_auto] animate-gradient"}
                      text-white shadow-lg border border-white/10`}
                                        style={{ backgroundSize: "200% auto" }}
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            {loading ? "Authenticating..." : "Unlock Dashboard"}
                                            {!loading && <ChevronRight size={16} />}
                                        </span>

                                        {/* Glow Effect */}
                                        <div className="absolute inset-0 rounded-xl bg-white/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </motion.button>
                                </form>

                                <div className="mt-8 text-center">
                                    <p className="text-[10px] text-gray-600 uppercase tracking-widest">
                                        Secured by E-Cell Tech
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center z-20"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 10 }}
                            className="bg-green-500/20 p-6 rounded-full border border-green-500/50 shadow-[0_0_50px_rgba(34,197,94,0.4)] mb-6"
                        >
                            <CheckCircle2 className="w-12 h-12 text-green-400" />
                        </motion.div>
                        <h2 className="text-2xl font-bold text-white tracking-widest uppercase">Access Granted</h2>
                        <p className="text-gray-400 mt-2 text-sm">Loading System Resources...</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminLogin;
