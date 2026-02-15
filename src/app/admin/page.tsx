"use client";

import React, { useState, useEffect } from "react";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { AnimatePresence, motion } from "framer-motion";

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    // Check for existing session on mount
    // Check for existing session on mount
    useEffect(() => {
        try {
            const session = sessionStorage.getItem("admin_session");
            if (session === "true") {
                setIsAuthenticated(true);
            }
        } catch (e) {
            // Access denied, ignore
        }
        setLoading(false);
    }, []);

    const handleLogin = () => {
        try {
            sessionStorage.setItem("admin_session", "true");
        } catch (e) {
            // Access denied
        }
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        try {
            sessionStorage.removeItem("admin_session");
        } catch (e) {
            // Access denied
        }
        setIsAuthenticated(false);
    };

    if (loading) return null; // Or a minimal loader

    return (
        <div className="min-h-screen w-full relative overflow-hidden bg-[#050505] pt-24">
            <AnimatePresence mode="wait">
                {!isAuthenticated ? (
                    <motion.div
                        key="login"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0 z-50"
                    >
                        <AdminLogin onLogin={handleLogin} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="dashboard"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                        className="h-full w-full"
                    >
                        <AdminDashboard onLogout={handleLogout} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
