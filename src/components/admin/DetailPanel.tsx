"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Ban, ExternalLink } from "lucide-react";

interface DetailPanelProps {
    isOpen: boolean;
    onClose: () => void;
    data: any;
    type: "TEC" | "STARTUP";
    onApprove: () => void;
    onReject: () => void;
}

const CollapsibleText = ({ text }: { text: string }) => {
    const [isExpanded, setIsExpanded] = React.useState(false);

    if (!text) return <div className="text-gray-500 italic">N/A</div>;

    const shouldCollapse = text.length > 150;

    return (
        <div className="text-white bg-white/5 border border-white/10 rounded-lg p-3 text-sm leading-relaxed relative">
            <p className={`whitespace-pre-wrap ${!isExpanded && shouldCollapse ? 'line-clamp-3' : ''}`}>
                {text}
            </p>
            {shouldCollapse && (
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2 text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                    {isExpanded ? "View Less" : "View More"}
                </button>
            )}
        </div>
    );
};

const CollapsibleImages = ({ images }: { images: string[] }) => {
    const [isExpanded, setIsExpanded] = React.useState(false);

    const visibleImages = isExpanded ? images : images.slice(0, 2);
    const hasMore = images.length > 2;

    return (
        <div className="mb-6">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                Images
            </label>
            <div className="grid grid-cols-2 gap-2">
                {visibleImages.map((img: string, idx: number) => (
                    <a key={idx} href={img} target="_blank" rel="noopener noreferrer" className="block relative aspect-video rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-colors group">
                        <img src={img} alt={`Startup Image ${idx + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ExternalLink size={16} className="text-white" />
                        </div>
                    </a>
                ))}
            </div>
            {hasMore && (
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2 text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                    {isExpanded ? "View Less" : `View ${images.length - 2} More`}
                </button>
            )}
        </div>
    );
};

const DetailPanel: React.FC<DetailPanelProps> = ({ isOpen, onClose, data, type, onApprove, onReject }) => {
    if (!data) return null;

    const renderField = (label: string, value: string | undefined, isLink = false) => (
        <div className="mb-6">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                {label}
            </label>
            {isLink && value ? (
                <a
                    href={value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 hover:underline transition-colors"
                >
                    {value} <ExternalLink size={14} />
                </a>
            ) : (
                <div className="text-white bg-white/5 border border-white/10 rounded-lg p-3 text-sm leading-relaxed">
                    {value || "N/A"}
                </div>
            )}
        </div>
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />

                    {/* Panel */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#0A0A0A] border-l border-white/10 shadow-2xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#0A0A0A]">
                            <div>
                                <h3 className="text-xl font-bold text-white">Application Details</h3>
                                <span className="text-xs text-red-500 font-medium tracking-wide border border-red-500/20 px-2 py-0.5 rounded-full bg-red-500/10">
                                    {type}
                                </span>
                                <span className="text-xs text-gray-500 ml-2">ID: {data._id || "Unknown"}</span>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                            {type === "TEC" && (
                                <>
                                    {renderField("Full Name", data.name)}
                                    {renderField("Email", data.email)}
                                    {renderField("Phone (WhatsApp)", data.whatsappNumber)}
                                    {renderField("Startup Name", data.startupName)}
                                    {renderField("Domain / Role", data.domain)}
                                    {renderField("Stage", data.stage)}
                                    {renderField("Motivation / Message", data.message)}
                                </>
                            )}

                            {type === "STARTUP" && (
                                <>
                                    {renderField("Startup Name", data.startupName)}
                                    {renderField("Founder Name", data.name)}
                                    {renderField("Email", data.email)}
                                    {renderField("Contact Number", data.phone)}
                                    {renderField("Startup Stage", data.stage)}
                                    {renderField("Domain", data.domain)}
                                    {renderField("Website / Pitch Link", data.website, true)}
                                    <div className="mb-6">
                                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                                            Description
                                        </label>
                                        <CollapsibleText text={data.idea} />
                                    </div>

                                    {data.images && data.images.length > 0 && (
                                        <CollapsibleImages images={data.images} />
                                    )}
                                </>
                            )}
                        </div>

                        {/* Footer / Actions */}
                        <div className="p-6 border-t border-white/10 bg-[#0A0A0A] space-y-3">
                            <div className="flex gap-4">
                                <button
                                    onClick={onApprove}
                                    className="flex-1 flex items-center justify-center gap-2 bg-green-500/10 hover:bg-green-500/20 text-green-500 border border-green-500/20 py-3 rounded-xl font-medium transition-all"
                                >
                                    <Check size={18} /> Approve
                                </button>
                                <button
                                    onClick={onReject}
                                    className="flex-1 flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 py-3 rounded-xl font-medium transition-all"
                                >
                                    <Ban size={18} /> Reject
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default DetailPanel;
