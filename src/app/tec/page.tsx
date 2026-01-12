'use client'

import React from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TECPage() {
    return (
        <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
            <Navbar />

            <section className="flex-grow flex flex-col items-center justify-center px-4 pt-32 pb-32 relative overflow-hidden">
                {/* Background Gradients - Restored Blur with Red/Primary Color */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="max-w-3xl mx-auto text-center z-10">
                    <h1 className="text-5xl md:text-7xl font-bold mb-8">
                        Coming <span className="text-primary">Soon</span>
                    </h1>

                    <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed mb-12">
                        <p>
                            The Entrepreneurship Community (TEC) is an initiative by E-Cell MET
                            designed to bring together innovators, founders, and aspiring
                            entrepreneurs.
                        </p>
                        <p>
                            TEC will focus on collaboration, peer learning, discussions, startup
                            exposure, and real-world entrepreneurial experiences.
                        </p>
                        <p className="font-medium text-white">
                            We are building something impactful. Stay tuned.
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="btn btn-white shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                    >
                        Back to Home
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    )
}
