"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnalyticsChartProps {
    stats: any; // Ignoring real stats for this demo view
}

const AnalyticsChart: React.FC<AnalyticsChartProps> = () => {
    // DEMO DATA - Trading Style
    const data = [
        { label: "Day 1", value: 8 },
        { label: "Day 2", value: 14 },
        { label: "Day 3", value: 11 },
        { label: "Day 4", value: 20 },
        { label: "Day 5", value: 18 },
        { label: "Day 6", value: 26 },
        { label: "Day 7", value: 32 },
    ];

    const maxVal = 40; // Fixed scale for demo
    const chartHeight = 120;
    const chartWidth = 500;

    // Convert to SVG coordinates
    const getCoordinates = (value: number, index: number) => {
        const x = (index / (data.length - 1)) * chartWidth;
        const y = chartHeight - (value / maxVal) * chartHeight;
        return `${x},${y}`;
    };

    const pathD = `M ${data.map((d, i) => getCoordinates(d.value, i)).join(" L ")}`;

    return (
        <div className="w-full h-full flex flex-col justify-between pt-2">

            {/* HEADER WITH DEMO TAG */}
            <div className="flex items-center justify-between px-1 mb-2">
                <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Application Activity</h3>
                    <p className="text-[10px] text-gray-500 font-mono tracking-tight">DEMO ANALYTICS PREVIEW</p>
                </div>

                {/* Trading-style Stat Panel */}
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <span className="text-[9px] text-gray-500 uppercase block">Last Price</span>
                        <span className="text-lg font-mono font-bold text-blue-400">32</span>
                    </div>
                    <div className="text-right hidden md:block">
                        <span className="text-[9px] text-gray-500 uppercase block">24h Vol</span>
                        <span className="text-xs font-mono text-white">+18.4%</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-1 gap-6">

                {/* CHART AREA */}
                <div className="relative flex-1 h-32 overflow-hidden">
                    {/* Subtle Grid */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                        <div className="w-full h-px bg-white border-dashed"></div>
                        <div className="w-full h-px bg-white border-dashed"></div>
                        <div className="w-full h-px bg-white border-dashed"></div>
                    </div>

                    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none" className="w-full h-full overflow-visible">

                        {/* Gradient Defs */}
                        <defs>
                            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.5" />
                                <stop offset="100%" stopColor="#60a5fa" stopOpacity="1" />
                            </linearGradient>
                        </defs>

                        {/* Glowing Line */}
                        <motion.path
                            d={pathD}
                            fill="none"
                            stroke="url(#lineGradient)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            filter="drop-shadow(0 0 4px rgba(96,165,250,0.5))"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                        />

                        {/* Data Points (Dots) */}
                        {data.map((d, i) => {
                            const [cx, cy] = getCoordinates(d.value, i).split(",");
                            return (
                                <motion.circle
                                    key={i}
                                    cx={cx}
                                    cy={cy}
                                    r="3"
                                    fill="#000"
                                    stroke="#60a5fa"
                                    strokeWidth="2"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 1.5 + (i * 0.1) }}
                                    className="hover:scale-150 transition-transform cursor-crosshair"
                                />
                            );
                        })}
                    </svg>

                    {/* Hover Line (Static implementation) */}
                    <div className="absolute top-0 bottom-0 left-[83%] w-px bg-blue-500/30"></div>
                </div>

                {/* SIDE INFO PANEL (DEMO STATS) */}
                <div className="hidden md:flex flex-col justify-center space-y-3 w-32 border-l border-white/5 pl-6">
                    <div>
                        <span className="text-[9px] text-gray-500 uppercase block">Daily Avg</span>
                        <span className="text-sm font-mono text-white">18.4</span>
                    </div>
                    <div>
                        <span className="text-[9px] text-gray-500 uppercase block">Peak Day</span>
                        <span className="text-sm font-mono text-white">Day 7</span>
                    </div>
                    <div>
                        <span className="text-[9px] text-gray-500 uppercase block">Low</span>
                        <span className="text-sm font-mono text-gray-400">Day 1</span>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default AnalyticsChart;
