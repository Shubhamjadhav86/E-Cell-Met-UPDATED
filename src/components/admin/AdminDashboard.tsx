"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    LayoutDashboard,
    Files,
    Rocket,
    LogOut,
    Menu,
    Search,
    Bell,
    Users,
    Activity,
    Loader2,
    RefreshCw,
    AlertCircle,
    Home
} from "lucide-react";
import AdminTable from "./AdminTable";
import DetailPanel from "./DetailPanel";
import AnalyticsChart from "./AnalyticsChart";

interface AdminDashboardProps {
    onLogout: () => void;
}

const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tec", label: "TEC Applications", icon: Files },
    { id: "startups", label: "Startup Registrations", icon: Rocket },
];

const QuickStat = ({ icon: Icon, label, value, change, color, onClick }: any) => {
    const colorClasses = {
        blue: "text-blue-500 bg-blue-500/10 border-blue-500/20",
        red: "text-red-500 bg-red-500/10 border-red-500/20",
        yellow: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
        green: "text-green-500 bg-green-500/10 border-green-500/20",
        indigo: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
        orange: "text-orange-500 bg-orange-500/10 border-orange-500/20",
    };

    const Content = () => (
        <div className="w-full h-full flex flex-col justify-between p-6">
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${(colorClasses as any)[color]}`}>
                    <Icon size={24} />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${(colorClasses as any)[color]}`}>
                    {change}
                </span>
            </div>
            <div>
                <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
                <p className="text-sm text-gray-500 font-medium tracking-wide">{label}</p>
            </div>
        </div>
    );

    return (
        <motion.div
            onClick={onClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group h-[180px] perspective-[1000px] cursor-pointer"
        >
            <div className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Face */}
                <div
                    className="absolute inset-0 rounded-2xl border border-white/5 bg-[#0F0F0F] hover:border-white/10 transition-colors"
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                    <Content />
                </div>

                {/* Back Face */}
                <div
                    className="absolute inset-0 rounded-2xl border border-white/5 bg-[#0F0F0F] hover:border-white/10 transition-colors"
                    style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                    }}
                >
                    <Content />
                </div>
            </div>
        </motion.div>
    );
};

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [detailType, setDetailType] = useState<"TEC" | "STARTUP">("TEC");
    const [filterStatus, setFilterStatus] = useState<string | null>(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<any>(null);
    const [deleteType, setDeleteType] = useState<"TEC" | "STARTUP" | null>(null);

    const [tecApplications, setTecApplications] = useState([]);
    const [startupRegistrations, setStartupRegistrations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [statsLoading, setStatsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [stats, setStats] = useState({
        totalApplications: 0,
        pendingReview: 0,
        approved: 0,
        rejected: 0,
        totalVisits: 0,
        tecCount: 0,
        startupCount: 0
    });

    const handleDeleteConfirm = async () => {
        if (!itemToDelete || !deleteType) return;

        try {
            const res = await fetch(`/api/admin/applications?id=${itemToDelete._id}&formType=${deleteType}`, {
                method: "DELETE",
            });

            if (res.ok) {
                // Remove from local state
                if (deleteType === "TEC") {
                    setTecApplications((prev: any) => prev.filter((i: any) => i._id !== itemToDelete._id));
                } else {
                    setStartupRegistrations((prev: any) => prev.filter((i: any) => i._id !== itemToDelete._id));
                }

                // Close panels if the deleted item was selected
                if (selectedItem && selectedItem._id === itemToDelete._id) {
                    setSelectedItem(null);
                }

                setDeleteModalOpen(false);
                setItemToDelete(null);
                setDeleteType(null);
                refreshData();
            } else {
                throw new Error("Failed to delete");
            }
        } catch (error) {
            console.error("Failed to delete application:", error);
            alert("Failed to delete application. Please try again.");
        }
    };

    const confirmDelete = (item: any, type: "TEC" | "STARTUP") => {
        setItemToDelete(item);
        setDeleteType(type);
        setDeleteModalOpen(true);
    };

    const fetchData = async () => {
        setLoading(true);
        setStatsLoading(true);
        setError(null);
        try {
            // First, load stats quickly (typically faster)
            const statsRes = await fetch("/api/admin/dashboard-stats");
            let statsData = {};
            if (statsRes.ok) {
                statsData = await statsRes.json();
            }

            // Then load applications in background
            const [tecData, startupData] = await Promise.all([
                fetch("/api/admin/applications?formType=TEC").then(r => r.ok ? r.json() : []),
                fetch("/api/admin/applications?formType=STARTUP").then(r => r.ok ? r.json() : [])
            ]);

            setTecApplications(tecData);
            setStartupRegistrations(startupData);

            setStats(prev => ({
                ...prev,
                ...statsData,
                tecCount: tecData.length,
                startupCount: startupData.length
            }));
        } catch (error) {
            console.error("Failed to fetch data:", error);
            setError("Unable to load dashboard data. Please check your connection.");
        } finally {
            setLoading(false);
            setStatsLoading(false);
        }
    };

    // Separate fetch for Analytics to not block main dashboard
    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await fetch("/api/visitors");
                if (res.ok) {
                    const data = await res.json();
                    // API returns { visitors: "123" }
                    setStats(prev => ({ ...prev, totalVisits: parseInt(data.visitors) || 0 }));
                }
            } catch (error) {
                console.error("Failed to load analytics:", error);
            }
        };
        fetchAnalytics();
    }, []);

    useEffect(() => {
        fetchData();
    }, []);

    const refreshData = () => {
        fetchData();
    };

    // Responsive: Ensure sidebar is open on desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setSidebarOpen(true);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleView = (item: any, type: "TEC" | "STARTUP") => {
        setDetailType(type);
        setSelectedItem(item);
    };

    const handleFilter = (status: string) => {
        if (filterStatus === status) {
            setFilterStatus(null);
        } else {
            setFilterStatus(status);
        }
    };

    const getFilteredData = (data: any[], type: "TEC" | "STARTUP") => {
        if (!filterStatus || filterStatus === 'all') return data;
        return data.filter(item => {
            if (filterStatus === 'pending') return item.status === 'pending' || !item.status;
            return item.status === filterStatus;
        });
    };

    const handleStatusUpdate = async (status: "approved" | "rejected") => {
        if (!selectedItem || !detailType) return;

        // Two-step rejection logic
        if (status === "rejected") {
            // If already rejected, then confirm delete
            if (selectedItem.status === 'rejected') {
                confirmDelete(selectedItem, detailType);
                return;
            }
            // Otherwise, just proceed to update status to "rejected" (which sends email)
        }

        try {
            const res = await fetch("/api/admin/applications", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: selectedItem._id,
                    formType: detailType,
                    status: status
                })
            });

            if (res.ok) {
                const updatedItem = await res.json();

                // Update local state
                if (detailType === "TEC") {
                    setTecApplications((prev: any) =>
                        prev.map((item: any) => item._id === updatedItem._id ? updatedItem : item)
                    );
                } else {
                    setStartupRegistrations((prev: any) =>
                        prev.map((item: any) => item._id === updatedItem._id ? updatedItem : item)
                    );
                }

                // Update selected item so the modal reflects the new status
                setSelectedItem(updatedItem);

                refreshData();
            }
        } catch (error) {
            console.error("Failed to update status:", error);
            alert("Failed to update status. Please try again.");
        }
    };

    const handleQuickUpdate = async (item: any, type: "TEC" | "STARTUP", status: "approved" | "rejected") => {
        // Two-step rejection logic
        if (status === "rejected") {
            // If already rejected, then confirm delete
            if (item.status === 'rejected') {
                confirmDelete(item, type);
                return;
            }
            // Otherwise, just proceed to update status to "rejected"
        }

        try {
            // Optimistic update
            const updateState = (prev: any) => prev.map((i: any) => i._id === item._id ? { ...i, status } : i);
            if (type === "TEC") setTecApplications(updateState);
            else setStartupRegistrations(updateState);

            const res = await fetch("/api/admin/applications", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: item._id,
                    formType: type,
                    status: status
                })
            });

            if (!res.ok) throw new Error("Failed to update");

            // Refetch to ensure consistency
            refreshData();
        } catch (error) {
            console.error("Failed to update status:", error);
            // Revert on error (could implement more complex revert logic, but refresh handles it)
            refreshData();
            alert("Failed to update status. Please try again.");
        }
    };

    const activeItem = sidebarItems.find(item => item.id === activeTab) || sidebarItems[0];

    return (
        <div className="flex h-screen w-full bg-[#050505] text-white overflow-hidden font-sans">
            {/* Sidebar code remains same... omitted for brevity if unmodified, but replace tool needs context */}
            {/* ... (retaining sidebar code via context match if possible, or I'll just target the render part) */}

            <motion.aside
                initial={false}
                animate={{
                    width: sidebarOpen ? 256 : 80,
                }}
                className={`hidden md:flex flex-col h-full bg-[#0A0A0A] border-r border-white/5 transition-all duration-300 relative z-40`}
            >
                {/* ... Sidebar content ... */}
                <div className="p-6 flex items-center justify-between border-b border-white/5">
                    {sidebarOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="font-bold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 truncate"
                        >
                            E-CELL ADMIN
                        </motion.div>
                    )}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 mx-auto md:mx-0"
                    >
                        <Menu size={20} />
                    </button>
                </div>

                <nav className="flex-1 py-6 space-y-2 px-3 overflow-y-auto custom-scrollbar">
                    {sidebarItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive ? "bg-white/5 text-white" : "text-gray-500 hover:text-gray-200"}`}
                                title={!sidebarOpen ? item.label : ""}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-r-full"
                                    />
                                )}
                                <Icon size={20} className={`${isActive ? "text-red-500" : "group-hover:text-white transition-colors"} flex-shrink-0`} />
                                {sidebarOpen && (
                                    <span className="font-medium tracking-wide whitespace-nowrap">{item.label}</span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/5 space-y-2">
                    <button
                        onClick={() => window.location.href = '/'}
                        className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl text-gray-400 hover:text-white transition-all duration-200 hover:bg-white/5`}
                        title={!sidebarOpen ? "Back to Website" : ""}
                    >
                        <Home size={20} className="flex-shrink-0" />
                        {sidebarOpen && <span className="font-medium whitespace-nowrap">Back to Website</span>}
                    </button>

                    <button
                        onClick={onLogout}
                        className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl text-red-400/80 hover:text-red-400 transition-all duration-200 hover:bg-red-500/10`}
                        title={!sidebarOpen ? "Logout" : ""}
                    >
                        <LogOut size={20} className="flex-shrink-0" />
                        {sidebarOpen && <span className="font-medium whitespace-nowrap">Logout System</span>}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#050505] relative h-screen overflow-hidden">
                {/* ... Header omitted ... */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] pointer-events-none" />

                <motion.header
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#050505] relative z-50 shrink-0"
                >
                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                        <span className="hidden md:flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span>System Online</span>
                        </span>
                        {/* Mobile Menu Omitted for brevity, assuming replace finds match */}
                        <div className="md:hidden relative z-50">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm font-medium"
                            >
                                {activeItem.icon && <activeItem.icon size={16} className="text-red-500" />}
                                <span>{activeItem.label}</span>
                                <Menu size={16} className="text-gray-400 ml-1" />
                            </button>
                            {mobileMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        className="absolute top-full left-0 mt-2 w-56 bg-[#0F0F0F] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 py-1"
                                    >
                                        {sidebarItems.map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => {
                                                    setActiveTab(item.id);
                                                    setMobileMenuOpen(false);
                                                }}
                                                className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left ${activeTab === item.id ? "bg-red-500/10 text-red-500" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                                            >
                                                <item.icon size={16} />
                                                {item.label}
                                            </button>
                                        ))}
                                        {/* Mobile menu extras */}
                                        <button
                                            onClick={() => {
                                                window.location.href = '/';
                                                setMobileMenuOpen(false);
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left text-gray-400 hover:bg-white/5 hover:text-white"
                                        >
                                            <Home size={16} />
                                            Back to Website
                                        </button>
                                        <div className="h-px bg-white/5 my-1" />
                                        <button
                                            onClick={onLogout}
                                            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left text-red-400 hover:bg-red-500/10"
                                        >
                                            <LogOut size={16} />
                                            Logout
                                        </button>
                                    </motion.div>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-3 md:gap-6">
                        <div className="relative hidden md:block">
                            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-black/50 border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-sm text-gray-300 focus:border-red-500/50 outline-none w-64 transition-all"
                            />
                        </div>
                        <button className="md:hidden p-2 text-gray-400">
                            <Search size={20} />
                        </button>
                        <button className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
                            <Bell className="w-5 h-5 text-gray-400" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-black" />
                        </button>
                    </div>
                </motion.header>

                <div className="flex-1 p-8 overflow-y-auto custom-scrollbar relative z-10 scroll-smooth">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="h-full max-w-7xl mx-auto"
                    >
                        {activeTab === "dashboard" && (
                            <div className="space-y-8 pt-2">
                                <motion.div
                                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                                    initial="hidden"
                                    animate="visible"
                                    variants={{
                                        hidden: { opacity: 0 },
                                        visible: {
                                            opacity: 1,
                                            transition: { staggerChildren: 0.1 }
                                        }
                                    }}
                                >
                                    {!statsLoading && (
                                        <>
                                            <QuickStat onClick={() => { }} icon={Activity} label="Total Website Visits" value={stats.totalVisits || "0"} change="Analytics" color="blue" />
                                            <QuickStat onClick={() => handleFilter('all')} icon={Users} label="Total Applications" value={stats.totalApplications} change="All Time" color="blue" />

                                            <QuickStat onClick={() => handleFilter('pending')} icon={Activity} label="Pending Review" value={stats.pendingReview} change="Action Req." color="yellow" />
                                            <QuickStat onClick={() => handleFilter('approved')} icon={Rocket} label="Approved Total" value={stats.approved} change="Accepted" color="green" />

                                            <QuickStat onClick={() => setActiveTab('tec')} icon={Files} label="TEC Applications" value={stats.tecCount || 0} change="TEC Only" color="indigo" />
                                            <QuickStat onClick={() => setActiveTab('startups')} icon={Rocket} label="Startup Registrations" value={stats.startupCount || 0} change="Startups" color="orange" />
                                        </>
                                    )}
                                    {statsLoading && [1, 2, 3, 4, 5, 6].map(i => <div key={i} className="rounded-2xl border border-white/5 bg-[#0F0F0F] p-6 h-[180px] animate-pulse" />)}
                                </motion.div>

                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center justify-between"
                                    >
                                        <div className="flex items-center gap-3 text-red-400">
                                            <AlertCircle size={20} />
                                            <span>{error}</span>
                                        </div>
                                        <button onClick={refreshData} className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                                            <RefreshCw size={16} />
                                            Retry
                                        </button>
                                    </motion.div>
                                )}

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3, duration: 0.5 }}
                                    className="rounded-2xl border border-white/5 bg-white/[0.02] p-8 flex flex-col gap-8 min-h-[400px]"
                                >
                                    {!filterStatus ? (
                                        <div className="flex items-center justify-center h-64 overflow-hidden w-full relative">
                                            {loading ? <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-10"><Loader2 className="w-8 h-8 text-red-500 animate-spin" /></div> : <AnalyticsChart stats={stats} />}
                                        </div>
                                    ) : (
                                        <div className="space-y-8 w-full">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-xl font-bold text-white tracking-wide">
                                                    {filterStatus === 'all' ? 'All Applications' : filterStatus === 'pending' ? 'Pending Applications' : 'Approved Applications'}
                                                </h3>
                                                <button onClick={() => setFilterStatus(null)} className="text-sm text-gray-400 hover:text-white px-3 py-1 bg-white/5 rounded-full hover:bg-white/10 transition-colors">Clear Filter</button>
                                            </div>

                                            {getFilteredData(tecApplications, "TEC").length > 0 && (
                                                <AdminTable
                                                    title={`TEC Applications (${filterStatus})`}
                                                    data={getFilteredData(tecApplications, "TEC")}
                                                    columns={[
                                                        { key: "name", label: "Full Name" },
                                                        { key: "email", label: "Email" },
                                                        { key: "startupName", label: "Startup Name" },
                                                        { key: "domain", label: "Domain" },
                                                        { key: "status", label: "Status" },
                                                    ]}
                                                    loading={loading}
                                                    onView={(item) => handleView(item, "TEC")}
                                                    onApprove={(item) => handleQuickUpdate(item, "TEC", "approved")}
                                                    onReject={(item) => handleQuickUpdate(item, "TEC", "rejected")}
                                                />
                                            )}

                                            {getFilteredData(startupRegistrations, "STARTUP").length > 0 && (
                                                <AdminTable
                                                    title={`Startup Registrations (${filterStatus})`}
                                                    data={getFilteredData(startupRegistrations, "STARTUP")}
                                                    columns={[
                                                        { key: "startupName", label: "Startup Name" },
                                                        { key: "name", label: "Founder" },
                                                        { key: "stage", label: "Stage" },
                                                        { key: "status", label: "Status" },
                                                    ]}
                                                    loading={loading}
                                                    onView={(item) => handleView(item, "STARTUP")}
                                                    onApprove={(item) => handleQuickUpdate(item, "STARTUP", "approved")}
                                                    onReject={(item) => handleQuickUpdate(item, "STARTUP", "rejected")}
                                                />
                                            )}
                                        </div>
                                    )}
                                </motion.div>
                            </div>
                        )}

                        {activeTab === "tec" && (
                            <AdminTable
                                title="TEC Applications"
                                data={tecApplications}
                                columns={[
                                    { key: "name", label: "Full Name" },
                                    { key: "email", label: "Email" },
                                    { key: "startupName", label: "Startup Name" },
                                    { key: "domain", label: "Domain" },
                                    { key: "status", label: "Status" },
                                ]}
                                loading={loading}
                                onView={(item) => handleView(item, "TEC")}
                                onApprove={(item) => handleQuickUpdate(item, "TEC", "approved")}
                                onReject={(item) => handleQuickUpdate(item, "TEC", "rejected")}
                            />
                        )}

                        {activeTab === "startups" && (
                            <AdminTable
                                title="Startup Registrations"
                                data={startupRegistrations}
                                columns={[
                                    { key: "startupName", label: "Startup Name" },
                                    { key: "name", label: "Founder" },
                                    { key: "stage", label: "Stage" },
                                    { key: "status", label: "Status" },
                                ]}
                                loading={loading}
                                onView={(item) => handleView(item, "STARTUP")}
                                onApprove={(item) => handleQuickUpdate(item, "STARTUP", "approved")}
                                onReject={(item) => handleQuickUpdate(item, "STARTUP", "rejected")}
                            />
                        )}
                    </motion.div>
                </div>
            </main>

            <DetailPanel
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                data={selectedItem}
                type={detailType}
                onApprove={() => handleStatusUpdate("approved")}
                onReject={() => handleStatusUpdate("rejected")}
            />

            {/* Delete Confirmation Modal */}
            {deleteModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteModalOpen(false)} />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative bg-[#0F0F0F] border border-red-500/20 rounded-2xl p-8 max-w-sm w-full shadow-2xl"
                    >
                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4 mx-auto border border-red-500/20">
                            <AlertCircle size={24} className="text-red-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white text-center mb-2">Confirm Deletion</h3>
                        <p className="text-gray-400 text-center text-sm mb-6 leading-relaxed">
                            Are you sure you want to permanently delete this application? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteModalOpen(false)}
                                className="flex-1 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteConfirm}
                                className="flex-1 px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-colors shadow-lg shadow-red-500/20"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};
export default AdminDashboard;
