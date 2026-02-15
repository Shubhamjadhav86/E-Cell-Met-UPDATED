"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, CheckCircle, XCircle, Clock, Loader2, Inbox, Trash2 } from "lucide-react";

interface Column {
    key: string;
    label: string;
}

interface AdminTableProps {
    data: any[];
    columns: Column[];
    onView: (item: any) => void;
    onApprove?: (item: any) => void;
    onReject?: (item: any) => void;
    title: string;
    loading?: boolean;
}

const AdminTable: React.FC<AdminTableProps> = ({ data, columns, onView, onApprove, onReject, title, loading = false }) => {
    const getStatusColor = (status: string) => {
        if (!status) return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
        switch (status.toLowerCase()) {
            case "approved":
                return "text-green-400 bg-green-400/10 border-green-400/20";
            case "rejected":
                return "text-red-400 bg-red-400/10 border-red-400/20";
            default:
                return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
        }
    };

    const getStatusIcon = (status: string) => {
        if (!status) return <Clock size={14} />;
        switch (status.toLowerCase()) {
            case "approved":
                return <CheckCircle size={14} />;
            case "rejected":
                return <XCircle size={14} />;
            default:
                return <Clock size={14} />;
        }
    };

    return (
        <div className="w-full">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white tracking-wide">{title}</h2>
                <div className="text-sm text-gray-500">
                    {data.length} Total Records
                </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                            {columns.map((col) => (
                                <th key={col.key} className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    {col.label}
                                </th>
                            ))}
                            <th className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {loading ? (
                            // Skeleton Loading Rows
                            <>
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <tr key={i} className="animate-pulse">
                                        {columns.map((col, index) => (
                                            <td key={index} className="p-4">
                                                <div className="h-4 bg-white/5 rounded w-3/4"></div>
                                            </td>
                                        ))}
                                        <td className="p-4 text-right">
                                            <div className="h-8 w-8 bg-white/5 rounded-lg ml-auto"></div>
                                        </td>
                                    </tr>
                                ))}
                            </>
                        ) : data.length > 0 ? (
                            data.map((item, idx) => (
                                <motion.tr
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="group hover:bg-white/[0.04] transition-colors"
                                >
                                    {columns.map((col) => (
                                        <td key={col.key} className="p-4 text-sm text-gray-300">
                                            {col.key === "status" ? (
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(item[col.key])}`}>
                                                    {getStatusIcon(item[col.key])}
                                                    {item[col.key] ? item[col.key].charAt(0).toUpperCase() + item[col.key].slice(1) : "Pending"}
                                                </span>
                                            ) : (
                                                <span className={col.key === "name" || col.key === "startupName" ? "font-medium text-white" : ""}>
                                                    {item[col.key] || "-"}
                                                </span>
                                            )}
                                        </td>
                                    ))}
                                    <td className="p-4 text-right flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => onView(item)}
                                            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all active:scale-95 border border-transparent hover:border-white/10"
                                            title="View Details"
                                        >
                                            <Eye size={18} />
                                        </button>

                                        {(onApprove && onReject) && (
                                            <>
                                                {/* Show Approve only if NOT approved (allow re-approving rejected/pending) */}
                                                {item.status !== 'approved' && (
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); onApprove(item); }}
                                                        className="p-2 rounded-lg text-green-500/70 hover:text-green-400 hover:bg-green-500/10 transition-all active:scale-95 border border-transparent hover:border-green-500/20"
                                                        title="Approve"
                                                    >
                                                        <CheckCircle size={18} />
                                                    </button>
                                                )}

                                                {/* Show Reject/Delete if NOT approved (so pending or rejected) */}
                                                {item.status !== 'approved' && (
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); onReject(item); }}
                                                        className={`p-2 rounded-lg transition-all active:scale-95 border border-transparent ${item.status === 'rejected'
                                                            ? "text-red-500 hover:text-red-400 hover:bg-red-500/20 border-red-500/20"
                                                            : "text-red-500/70 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20"
                                                            }`}
                                                        title={item.status === 'rejected' ? "Delete Permanently" : "Reject"}
                                                    >
                                                        {item.status === 'rejected' ? <Trash2 size={18} /> : <XCircle size={18} />}
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </td>
                                </motion.tr>
                            ))
                        ) : (
                            // Empty State
                            <tr>
                                <td colSpan={columns.length + 1} className="p-12 text-center text-gray-500">
                                    <div className="flex flex-col items-center justify-center gap-3">
                                        <div className="p-3 bg-white/5 rounded-full">
                                            <Inbox size={24} className="text-gray-600" />
                                        </div>
                                        <p>No records found</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
                {loading ? (
                    // Skeleton Mobile Cards
                    <>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-4 rounded-xl border border-white/5 bg-[#0F0F0F] animate-pulse">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="space-y-2">
                                        <div className="h-5 w-32 bg-white/10 rounded"></div>
                                        <div className="h-3 w-24 bg-white/10 rounded"></div>
                                    </div>
                                    <div className="h-8 w-8 bg-white/10 rounded"></div>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <div className="h-6 w-20 bg-white/10 rounded-full"></div>
                                    <div className="h-3 w-16 bg-white/10 rounded"></div>
                                </div>
                            </div>
                        ))}
                    </>
                ) : data.length > 0 ? (
                    data.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="p-4 rounded-xl border border-white/5 bg-white/[0.02] active:bg-white/[0.05] transition-colors"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="text-white font-medium text-base mb-1">
                                        {item.name || item.startupName || "Unknown"}
                                    </h3>
                                    <div className="text-xs text-gray-500">
                                        {item.email || item.domain || "No details"}
                                    </div>
                                </div>
                                <button
                                    onClick={() => onView(item)}
                                    className="p-2 rounded-lg text-gray-400 bg-white/5 border border-white/10"
                                >
                                    <Eye size={18} />
                                </button>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                                    {getStatusIcon(item.status)}
                                    <span className="uppercase tracking-wide text-[10px]">{item.status || "Pending"}</span>
                                </span>
                                <span className="text-[10px] text-gray-600 font-mono">
                                    {new Date(item.createdAt || Date.now()).toLocaleDateString()}
                                </span>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div className="p-8 text-center text-gray-500 italic border border-white/5 rounded-xl">
                        No records found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminTable;
