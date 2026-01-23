'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import '../styles/startup-registration.css'

export default function StartupRegistration() {
  const router = useRouter()
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const fileInputMobileRef = React.useRef<HTMLInputElement>(null)
  const [isSwapped, setIsSwapped] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)

  const [formData, setFormData] = useState({
    startup: '',
    name: '',
    email: '',
    phone: '',
    stage: '',
    domain: '',
    website: '',
    pitch: ''
  })

  React.useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth > 768
      setIsDesktop(desktop)
      if (!desktop) setIsSwapped(false)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    // Normalize ID for mobile (removing -m suffix)
    const fieldName = id.replace('-m', '')
    setFormData(prev => ({ ...prev, [fieldName]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // 1. Upload images if any
    let uploadedImagePaths: string[] = []
    const fileInput = isDesktop ? fileInputRef.current : fileInputMobileRef.current

    if (fileInput && fileInput.files && fileInput.files.length > 0) {
      const uploadFormData = new FormData()
      Array.from(fileInput.files).forEach(file => {
        uploadFormData.append('files', file)
      })

      try {
        const uploadResponse = await fetch('/api/upload/startup-images', {
          method: 'POST',
          body: uploadFormData,
        })
        const uploadData = await uploadResponse.json()
        if (uploadData.success) {
          uploadedImagePaths = uploadData.images
        } else {
          alert(`Image upload failed: ${uploadData.message}`)
          return
        }
      } catch (error) {
        console.error('Error uploading images:', error)
        alert('An error occurred during image upload.')
        return
      }
    }

    // 2. Submit startup data
    const payload = {
      startupName: formData.startup,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      stage: formData.stage,
      domain: formData.domain,
      website: formData.website,
      idea: formData.pitch,
      images: uploadedImagePaths
    }

    try {
      const response = await fetch('/api/startup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (data.success) {
        setIsSubmitted(true)
        // Auto-reset success message after 2 seconds
        setTimeout(() => {
          setIsSubmitted(false)
        }, 2000)

        // Only swap on desktop if not already swapped
        if (isDesktop && !isSwapped) {
          toggleSwap()
        }
      } else {
        alert(`Registration failed: ${data.message || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('An error occurred while submitting the form. Please try again.')
    }
  }

  const toggleSwap = () => setIsSwapped(!isSwapped)

  // Animation variants for the Anti-Gravity Swap
  const panelVariants = {
    initial: {
      x: 0,
      y: 0,
      scale: 1,
      zIndex: 1
    },
    swappedLeft: isDesktop ? {
      x: 'calc(100% + 1.5rem)',
      y: [0, -40, -40, 0],
      scale: [1, 1.05, 1.05, 1],
      zIndex: [1, 10, 10, 1],
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
        times: [0, 0.2, 0.8, 1]
      }
    } : { x: 0, transition: { duration: 0 } },
    swappedRight: isDesktop ? {
      x: 'calc(-100% - 1.5rem)',
      y: [0, -30, -30, 0],
      scale: [1, 1.03, 1.03, 1],
      zIndex: [1, 5, 5, 1],
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
        times: [0, 0.2, 0.8, 1]
      }
    } : { x: 0, transition: { duration: 0 } }
  }

  return (
    <section className="contact-section" id="startup-registration">
      <div className="container mx-auto px-4">
        {isDesktop ? (
          /* DESKTOP PREMIUM SWAP LAYOUT */
          <div className="form-card-wrapper">
            <div className="form-card-split">
              {/* LEFT PANEL - INFO FIELDS */}
              <motion.div
                className="form-panel info-panel"
                initial="initial"
                animate={isSwapped ? "swappedLeft" : "initial"}
                variants={panelVariants}
              >
                <div className="panel-content">
                  <div className="panel-badge">Registration Details</div>
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="startup">Startup Name</label>
                        <input type="text" id="startup" className="input-field" placeholder="Enter name" value={formData.startup} onChange={handleInputChange} required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="name">Founder Name</label>
                        <input type="text" id="name" className="input-field" placeholder="Your name" value={formData.name} onChange={handleInputChange} required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" className="input-field" placeholder="startup@example.com" value={formData.email} onChange={handleInputChange} required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input type="tel" id="phone" className="input-field" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={handleInputChange} required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="stage">Startup Stage</label>
                        <select id="stage" className="input-field" value={formData.stage} onChange={handleInputChange} required>
                          <option value="" disabled>Select stage</option>
                          <option value="ideation">Ideation</option>
                          <option value="mvp">MVP</option>
                          <option value="early_traction">Early Traction</option>
                          <option value="growth">Growth</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="domain">Domain / Industry</label>
                        <select id="domain" className="input-field" value={formData.domain} onChange={handleInputChange} required>
                          <option value="" disabled>Select domain</option>
                          <option value="fintech">Fintech</option>
                          <option value="saas">SaaS / AI</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="website">Website (Optional)</label>
                        <input type="url" id="website" className="input-field" placeholder="URL" value={formData.website} onChange={handleInputChange} />
                      </div>
                      <div className="form-group">
                        <label htmlFor="images">Images (Max 10)</label>
                        <div className="file-upload-wrapper">
                          <input
                            type="file"
                            id="images"
                            className="file-input"
                            multiple
                            accept="image/*"
                            ref={fileInputRef}
                          />
                          <label htmlFor="images" className="file-label">
                            <div className="upload-icon">
                              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                              </svg>
                            </div>
                            <div className="upload-text">
                              <span className="upload-main">Upload Images</span>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="pitch">Description</label>
                      <textarea id="pitch" className="input-field textarea-field" placeholder="Describe your startup..." value={formData.pitch} onChange={handleInputChange} required></textarea>
                    </div>
                  </form>
                </div>
              </motion.div>

              {/* RIGHT PANEL - ACTIONS & HEADER */}
              <motion.div
                className="form-panel action-panel"
                initial="initial"
                animate={isSwapped ? "swappedRight" : "initial"}
                variants={panelVariants}
              >
                <div className="panel-content text-center">
                  <div className="startup-registration-header">
                    <span className="badge-futuristic">E-CELL VENTURES</span>
                    <h2 className="startup-registration-title">
                      Register Your <span className="gradient-text">Startup</span>
                    </h2>
                    <div className="startup-registration-underline"></div>
                    <p className="startup-registration-subtitle">
                      Join Mumbai's most vibrant entrepreneurship ecosystem. Get mentored, funded, and connected.
                    </p>
                  </div>

                  <div className="form-actions-vertical">
                    <AnimatePresence mode="wait">
                      {isSubmitted ? (
                        <motion.div
                          className="success-message"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          <div className="success-icon">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                            </svg>
                          </div>
                          <span className="success-text">Startup Registered Successfully!</span>
                        </motion.div>
                      ) : (
                        <motion.button
                          key="submit-btn"
                          type="submit"
                          className="btn-submit"
                          onClick={handleSubmit}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Register Startup
                          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </motion.button>
                      )}
                    </AnimatePresence>

                    <button type="button" className="btn-secondary" onClick={() => router.push('/view-startups')}>
                      {isSwapped ? "View Form" : "View Startups"}
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          /* MOBILE SIMPLE DOCUMENT FLOW LAYOUT */
          <div className="mobile-startup-container">
            {/* 1. HEADING AT TOP */}
            <div className="mobile-header">
              <span className="badge-futuristic">E-CELL VENTURES</span>
              <h2 className="startup-registration-title">Register Your Startup</h2>
              <p className="startup-registration-subtitle">
                Join Mumbai's most vibrant entrepreneurship ecosystem. Get mentored, funded, and connected.
              </p>
            </div>

            {/* 2. FORM DIRECTLY BELOW */}
            <div className="mobile-form-box">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="startup-m">Startup Name</label>
                  <input type="text" id="startup-m" className="input-field" placeholder="Enter name" value={formData.startup} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="name-m">Founder Name</label>
                  <input type="text" id="name-m" className="input-field" placeholder="Your name" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="email-m">Email Address</label>
                  <input type="email" id="email-m" className="input-field" placeholder="startup@example.com" value={formData.email} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone-m">Phone Number</label>
                  <input type="tel" id="phone-m" className="input-field" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="stage-m">Startup Stage</label>
                  <select id="stage-m" className="input-field" value={formData.stage} onChange={handleInputChange} required>
                    <option value="" disabled>Select stage</option>
                    <option value="ideation">Ideation</option>
                    <option value="mvp">MVP</option>
                    <option value="early_traction">Early Traction</option>
                    <option value="growth">Growth</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="domain-m">Domain / Industry</label>
                  <select id="domain-m" className="input-field" value={formData.domain} onChange={handleInputChange} required>
                    <option value="" disabled>Select domain</option>
                    <option value="fintech">Fintech</option>
                    <option value="saas">SaaS / AI</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="images-m">Images (Max 10)</label>
                  <input
                    type="file"
                    id="images-m"
                    className="input-field"
                    multiple
                    accept="image/*"
                    ref={fileInputMobileRef}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="pitch-m">Description</label>
                  <textarea id="pitch-m" className="input-field textarea-field" placeholder="Describe your startup..." value={formData.pitch} onChange={handleInputChange} required></textarea>
                </div>

                {/* 3. SUCCESS MESSAGE & BUTTONS AT END */}
                <div className="mobile-actions">
                  <AnimatePresence mode="wait">
                    {isSubmitted && (
                      <motion.div
                        className="success-message"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="success-icon">
                          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                          </svg>
                        </div>
                        <span className="success-text">Registered Successfully!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button type="submit" className="btn-submit btn-submit-mobile">
                    Register Startup
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </button>
                  <button type="button" className="btn-secondary btn-view-mobile" onClick={() => router.push('/view-startups')}>
                    View Startups
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
