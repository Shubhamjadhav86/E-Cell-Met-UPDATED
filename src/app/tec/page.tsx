'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '@/components/Footer'
import dynamic from 'next/dynamic'
const TeamBackground = dynamic(() => import('@/components/TeamBackground'), { ssr: false })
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

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [errors, setErrors] = useState<{ [key: string]: string }>({})

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        if (name === 'description' && value.length > 300) return
        setFormData(prev => ({ ...prev, [name]: value }))
        // Clear error when typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {}
        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required"

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!formData.email.trim()) {
            newErrors.email = "Email is required"
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address"
        }

        // WhatsApp validation (10 digits)
        if (!formData.whatsapp.trim()) {
            newErrors.whatsapp = "WhatsApp number is required"
        } else if (formData.whatsapp.replace(/\D/g, '').length < 10) {
            newErrors.whatsapp = "Enter a valid 10-digit number"
        }

        if (!formData.startupName.trim()) newErrors.startupName = "Startup name is required"
        if (!formData.domain) newErrors.domain = "Please select a domain"
        if (!formData.stage) newErrors.stage = "Please select a stage"
        if (!formData.description.trim()) newErrors.description = "Description is required"

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return

        setLoading(true)
        setError('')

        try {
            const apiData = {
                name: formData.fullName,
                email: formData.email,
                whatsappNumber: formData.whatsapp,
                startupName: formData.startupName,
                domain: formData.domain,
                stage: formData.stage,
                message: formData.description
            }

            const response = await fetch('/api/tec-community', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(apiData),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong')
            }

            // Success
            setIsSubmitted(true)
        } catch (err: any) {
            console.error('Submission error:', err)
            setError(err.message || 'Failed to submit. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen bg-black text-white relative">
            {/* Background elements */}
            <div className="fixed inset-0 z-0">
                <TeamBackground />
            </div>

            <section className="relative z-10 pt-10 pb-32 px-4 flex flex-col items-center justify-center min-h-screen">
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

                                        {error && (
                                            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm font-medium">
                                                {error}
                                            </div>
                                        )}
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
                                                    <label htmlFor={field.id}>{field.label} <span className="text-red-500">*</span></label>
                                                    <input
                                                        type={field.type}
                                                        id={field.id}
                                                        name={field.id}
                                                        className={`premium-input ${errors[field.id] ? 'border-red-500/50 focus:border-red-500' : ''}`}
                                                        placeholder={field.placeholder}
                                                        value={(formData as any)[field.id]}
                                                        onChange={handleInputChange}
                                                    />
                                                    {errors[field.id] && <span className="text-red-500 text-xs mt-1">{errors[field.id]}</span>}
                                                </motion.div>
                                            ))}

                                            <motion.div
                                                className="tec-form-group"
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.8 }}
                                            >
                                                <label htmlFor="domain">Domain / Category <span className="text-red-500">*</span></label>
                                                <select
                                                    id="domain"
                                                    name="domain"
                                                    className={`premium-input tec-select ${errors.domain ? 'border-red-500/50 focus:border-red-500' : ''}`}
                                                    value={formData.domain}
                                                    onChange={handleInputChange}
                                                >
                                                    <option value="" disabled>Select domain</option>
                                                    <option value="Tech">Tech</option>
                                                    <option value="Fintech">Fintech</option>
                                                    <option value="Health">Health</option>
                                                    <option value="Edtech">Edtech</option>
                                                    <option value="Agri">Agri</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                                {errors.domain && <span className="text-red-500 text-xs mt-1">{errors.domain}</span>}
                                            </motion.div>

                                            <motion.div
                                                className="tec-form-group"
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.9 }}
                                            >
                                                <label htmlFor="stage">Current Stage <span className="text-red-500">*</span></label>
                                                <select
                                                    id="stage"
                                                    name="stage"
                                                    className={`premium-input tec-select ${errors.stage ? 'border-red-500/50 focus:border-red-500' : ''}`}
                                                    value={formData.stage}
                                                    onChange={handleInputChange}
                                                >
                                                    <option value="" disabled>Select stage</option>
                                                    <option value="Idea">Idea</option>
                                                    <option value="Prototype">Prototype</option>
                                                    <option value="MVP">MVP</option>
                                                    <option value="Early Revenue">Early Revenue</option>
                                                </select>
                                                {errors.stage && <span className="text-red-500 text-xs mt-1">{errors.stage}</span>}
                                            </motion.div>
                                        </div>

                                        <motion.div
                                            className="tec-form-group mt-8"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 1.0 }}
                                        >
                                            <label htmlFor="description">Short Description <span className="text-red-500">*</span></label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                className={`premium-input tec-textarea ${errors.description ? 'border-red-500/50 focus:border-red-500' : ''}`}
                                                placeholder="Tell us about your startup vision..."
                                                value={formData.description}
                                                onChange={handleInputChange}
                                            ></textarea>
                                            <div className="flex justify-between mt-2">
                                                {errors.description && <span className="text-red-500 text-xs">{errors.description}</span>}
                                                <span className="char-count text-gray-500 text-xs font-medium ml-auto">
                                                    {formData.description.length}/300
                                                </span>
                                            </div>
                                        </motion.div>

                                        <motion.button
                                            type="submit"
                                            disabled={loading}
                                            className="premium-submit-btn group disabled:opacity-50 disabled:cursor-not-allowed"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 1.1 }}
                                        >
                                            {loading && (
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                            )}
                                            <span>{loading ? 'Submitting Request...' : 'Send Join Request'}</span>
                                            {!loading && (
                                                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                </svg>
                                            )}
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
                                        Your request has been securely recorded. You can now join our exclusive WhatsApp community.
                                    </p>

                                    <a
                                        href="https://chat.whatsapp.com/EwlJFO9tZGZ2OB8LjmaILq"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-8 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-full transition-colors"
                                    >
                                        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.88 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                        </svg>
                                        <span>Join WhatsApp Community</span>
                                    </a>

                                    <button
                                        onClick={() => {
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
                                        }}
                                        className="block mx-auto mt-6 text-sm text-gray-500 hover:text-white transition-colors"
                                    >
                                        Submit another response
                                    </button>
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
