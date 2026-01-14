'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TeamBackground from '@/components/TeamBackground'
import '@/styles/tec-registration.css'

export default function TECPage() {
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        whatsapp: '',
        email: '',
        startupName: '',
        domain: '',
        stage: '',
        description: ''
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        if (name === 'description' && value.length > 300) return
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('TEC Form Data:', formData)
        setIsSubmitted(true)

        const ADMIN_NUMBER = '918104523789'
        const message = encodeURIComponent(`Hello, I have submitted my startup registration on the TEC website. Please verify my details.\n\nName: ${formData.fullName}\nStartup: ${formData.startupName}\nDomain: ${formData.domain}`)
        const whatsappUrl = `https://wa.me/${ADMIN_NUMBER}?text=${message}`

        setTimeout(() => {
            window.open(whatsappUrl, '_blank')
            setTimeout(() => {
                setIsSubmitted(false)
                setFormData({
                    fullName: '',
                    whatsapp: '',
                    email: '',
                    startupName: '',
                    domain: '',
                    stage: '',
                    description: ''
                })
            }, 500)
        }, 3000)
    }

    return (
        <main className="min-h-screen bg-black text-white relative">
            <Navbar />

            {/* Background elements */}
            <div className="fixed inset-0 z-0">
                <TeamBackground />
            </div>

            <section className="relative z-10 pt-40 pb-32 px-4 flex flex-col items-center justify-center min-h-screen">
                {/* Header Section */}
                <motion.div
                    className="text-center mb-16 max-w-3xl"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest">
                        Founder's Network
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
                        TEC <span className="gradient-text">COMMUNITY</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Join the elite circle of innovators. Connect with fellow founders,
                        access exclusive resources, and scale your vision.
                    </p>
                </motion.div>

                {/* Form Section */}
                <motion.div
                    className="tec-page-container w-full max-w-3xl relative"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Glass Decoration */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-red-500/10 to-purple-600/10 blur-3xl opacity-30 pointer-events-none"></div>

                    <div className="tec-registration-container">
                        <AnimatePresence mode="wait">
                            {!isSubmitted ? (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <div className="tec-form-header">
                                        <motion.div
                                            className="flex items-center gap-3 mb-6"
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.3 }}
                                        >
                                            <div className="h-10 w-1 bg-red-500"></div>
                                            <h2 className="text-2xl font-bold uppercase tracking-tight">Registration Request</h2>
                                        </motion.div>
                                    </div>

                                    <form className="tec-premium-form" onSubmit={handleSubmit}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            {[
                                                { id: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name' },
                                                { id: 'whatsapp', label: 'WhatsApp Number', type: 'tel', placeholder: 'e.g. 91 9876543210' },
                                                { id: 'email', label: 'Email Address', type: 'email', placeholder: 'founder@example.com' },
                                                { id: 'startupName', label: 'Startup Name', type: 'text', placeholder: 'Your startup name' }
                                            ].map((field, index) => (
                                                <motion.div
                                                    key={field.id}
                                                    className="tec-form-group"
                                                    initial={{ opacity: 0, y: 20 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                                                >
                                                    <label htmlFor={field.id}>{field.label}</label>
                                                    <input
                                                        type={field.type}
                                                        id={field.id}
                                                        name={field.id}
                                                        className="premium-input"
                                                        placeholder={field.placeholder}
                                                        value={(formData as any)[field.id]}
                                                        onChange={handleInputChange}
                                                        required
                                                    />
                                                </motion.div>
                                            ))}

                                            <motion.div
                                                className="tec-form-group"
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.8 }}
                                            >
                                                <label htmlFor="domain">Domain / Category</label>
                                                <select
                                                    id="domain"
                                                    name="domain"
                                                    className="premium-input tec-select"
                                                    value={formData.domain}
                                                    onChange={handleInputChange}
                                                    required
                                                >
                                                    <option value="" disabled>Select domain</option>
                                                    <option value="Tech">Tech</option>
                                                    <option value="Fintech">Fintech</option>
                                                    <option value="Health">Health</option>
                                                    <option value="Edtech">Edtech</option>
                                                    <option value="Agri">Agri</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </motion.div>

                                            <motion.div
                                                className="tec-form-group"
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.9 }}
                                            >
                                                <label htmlFor="stage">Current Stage</label>
                                                <select
                                                    id="stage"
                                                    name="stage"
                                                    className="premium-input tec-select"
                                                    value={formData.stage}
                                                    onChange={handleInputChange}
                                                    required
                                                >
                                                    <option value="" disabled>Select stage</option>
                                                    <option value="Idea">Idea</option>
                                                    <option value="Prototype">Prototype</option>
                                                    <option value="MVP">MVP</option>
                                                    <option value="Early Revenue">Early Revenue</option>
                                                </select>
                                            </motion.div>
                                        </div>

                                        <motion.div
                                            className="tec-form-group mt-8"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 1.0 }}
                                        >
                                            <label htmlFor="description">Short Description</label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                className="premium-input tec-textarea"
                                                placeholder="Tell us about your startup vision..."
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                required
                                            ></textarea>
                                            <span className="char-count text-gray-500 mt-2 block text-right font-medium">
                                                {formData.description.length}/300
                                            </span>
                                        </motion.div>

                                        <motion.button
                                            type="submit"
                                            className="premium-submit-btn group"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 1.1 }}
                                        >
                                            <span>Send Join Request</span>
                                            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </motion.button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success"
                                    className="tec-success-state py-20 text-center"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <div className="premium-success-icon">
                                        <svg width="40" height="40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-3xl font-black mb-4">SUBMISSION SUCCESSFUL</h3>
                                    <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto">
                                        Your request is in our pipeline. We're redirecting you to WhatsApp to connect directly with the board.
                                    </p>
                                    <div className="premium-loader-container">
                                        <motion.div
                                            className="premium-loader-bar"
                                            initial={{ width: '0%' }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 3 }}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </section>

            <Footer />
        </main>
    )
}
