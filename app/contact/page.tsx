'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ApteconContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        projectType: 'Residential Architecture',
        location: '',
        budget: '',
        timeline: '',
        plotSize: '',
        floors: '',
        rooms: '',
        message: '',
        hearAboutUs: '',
        preferredContact: 'email',
        agreement: false
    })

    const [clientPortalData, setClientPortalData] = useState({
        clientName: '',
        clientEmail: '',
        clientPhone: '',
        projectName: '',
        projectID: '',
        feedback: '',
        rating: 5,
        attachments: null as File | null
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitMessage, setSubmitMessage] = useState('')
    const [messageType, setMessageType] = useState<'success' | 'error'>('success')
    const [activeTab, setActiveTab] = useState('contact')
    const [showSuccessAnimation, setShowSuccessAnimation] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const target = e.target
        const value = target.type === 'checkbox' && target instanceof HTMLInputElement ? target.checked : target.value
        setFormData({
            ...formData,
            [target.name]: value
        })
    }

    const handlePortalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setClientPortalData({
            ...clientPortalData,
            [e.target.name]: e.target.value
        })
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setClientPortalData({
                ...clientPortalData,
                attachments: e.target.files[0]
            })
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitMessage('')

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (data.success) {
                setMessageType('success')
                setSubmitMessage('Thank you! Your inquiry has been received. Our team will contact you within 2 hours.')
                setShowSuccessAnimation(true)

                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    company: '',
                    projectType: 'Residential Architecture',
                    location: '',
                    budget: '',
                    timeline: '',
                    plotSize: '',
                    floors: '',
                    rooms: '',
                    message: '',
                    hearAboutUs: '',
                    preferredContact: 'email',
                    agreement: false
                })

                setTimeout(() => {
                    setShowSuccessAnimation(false)
                    setSubmitMessage('')
                }, 6000)
            } else {
                setMessageType('error')
                setSubmitMessage(data.message || 'Something went wrong. Please try again.')
            }
        } catch (error) {
            setMessageType('error')
            setSubmitMessage('Connection error. Please try again or contact us directly.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handlePortalSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const formDataToSend = new FormData()
            Object.entries(clientPortalData).forEach(([key, value]) => {
                if (value !== null) {
                    if (value instanceof File) {
                        formDataToSend.append(key, value)
                    } else {
                        formDataToSend.append(key, String(value))
                    }
                }
            })

            const response = await fetch('/api/client-portal', {
                method: 'POST',
                body: formDataToSend,
            })

            const data = await response.json()

            if (data.success) {
                setMessageType('success')
                setSubmitMessage('Feedback submitted successfully!')
                setShowSuccessAnimation(true)
            }
        } catch (error) {
            setMessageType('error')
            setSubmitMessage('Failed to submit.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleWhatsAppContact = () => {
        const phoneNumber = '254700123456'
        const message = encodeURIComponent(`Hello Aptecon! I'm interested in your services.\n\nName: ${formData.name || '[Your Name]'}\nProject: ${formData.projectType}`)
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
    }

    const handleEmailContact = () => {
        window.location.href = 'mailto:info@apteconsolutions.com?subject=Architectural Inquiry'
    }

    const handlePhoneCall = () => {
        window.location.href = 'tel:+254700123456'
    }

    return (
        <main className="min-h-screen bg-white pt-20">

            {/* Success Modal */}
            {showSuccessAnimation && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center shadow-2xl animate-scaleIn">
                        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                            <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Message Sent!</h3>
                        <p className="text-gray-600 text-lg mb-8">{submitMessage}</p>
                        <button
                            onClick={() => setShowSuccessAnimation(false)}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* HERO SECTION */}
            <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl animate-float"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full filter blur-3xl animate-float-delayed"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 text-center">
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-8 py-3 rounded-full mb-6 animate-slideDown border border-white/30">
                        <span className="font-bold text-lg">✨ Available 24/7 • Free Consultation</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-slideUp drop-shadow-lg">
                        Transform Your Vision<br />Into Reality
                    </h1>
                    <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto animate-slideUp opacity-95 font-medium">
                        Kenya&apos;s Premier Architectural Firm • 500+ Projects • 15+ Years Excellence
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slideUp">
                        <button
                            onClick={handleWhatsAppContact}
                            className="group bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3 hover:shadow-blue-500/50"
                        >
                            <svg className="w-8 h-8 text-green-600 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                            </svg>
                            <span className="text-lg">WhatsApp Us Now</span>
                            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </button>
                        <button
                            onClick={handlePhoneCall}
                            className="group bg-white/10 backdrop-blur-sm border-2 border-white text-white px-10 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3"
                        >
                            <svg className="w-8 h-8 animate-shake" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <span className="text-lg">Call: +254 700 123 456</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* STATS CARDS */}
            <section className="max-w-7xl mx-auto px-4 -mt-20 relative z-10 mb-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { icon: "⚡", label: "2-Hour Response", sublabel: "Guaranteed", color: "from-blue-500 to-blue-600" },
                        { icon: "✅", label: "Free Consultation", sublabel: "No obligation", color: "from-green-500 to-green-600" },
                        { icon: "🏆", label: "500+ Projects", sublabel: "Completed", color: "from-purple-500 to-purple-600" },
                        { icon: "⭐", label: "4.9/5 Rating", sublabel: "Client reviews", color: "from-yellow-500 to-yellow-600" }
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className={`bg-gradient-to-br ${stat.color} text-white rounded-3xl shadow-2xl p-8 text-center transform hover:scale-110 transition-all duration-300 cursor-pointer hover:shadow-xl animate-slideUp`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="text-6xl mb-4 animate-bounce">{stat.icon}</div>
                            <div className="font-black text-xl mb-2">{stat.label}</div>
                            <div className="text-sm font-semibold opacity-90">{stat.sublabel}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* NAVIGATION TABS */}
            <section className="max-w-7xl mx-auto px-4 mb-16">
                <div className="bg-white rounded-3xl shadow-2xl p-4 border-2 border-gray-100">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { id: 'contact', label: 'New Inquiry', icon: '📝', desc: 'Start a project' },
                            { id: 'portal', label: 'Client Portal', icon: '👤', desc: 'Track progress' },
                            { id: 'offices', label: 'Our Offices', icon: '📍', desc: 'Visit us' },
                            { id: 'schedule', label: 'Schedule', icon: '📅', desc: 'Book now' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-8 py-6 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 ${activeTab === tab.id
                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl scale-105'
                                    : 'bg-gray-50 text-gray-800 hover:bg-gray-100 border-2 border-gray-200'
                                    }`}
                            >
                                <div className="text-4xl mb-3">{tab.icon}</div>
                                <div className="text-lg font-black">{tab.label}</div>
                                <div className="text-xs opacity-75 mt-1 font-semibold">{tab.desc}</div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* QUICK CONTACT METHODS */}
            <section className="max-w-7xl mx-auto px-4 mb-16">
                <h2 className="text-5xl font-black text-center mb-4 text-gray-900">Choose Your Contact Method</h2>
                <p className="text-center text-gray-600 text-xl mb-12 font-semibold">
                    Multiple ways to reach us. Pick what works best for you.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {[
                        {
                            method: "WhatsApp",
                            icon: "💬",
                            color: "from-green-500 to-emerald-600",
                            action: handleWhatsAppContact,
                            label: "Chat Now",
                            status: "Instant reply"
                        },
                        {
                            method: "Phone",
                            icon: "📞",
                            color: "from-blue-500 to-blue-600",
                            action: handlePhoneCall,
                            label: "Call Now",
                            status: "Mon-Sat 8-6PM"
                        },
                        {
                            method: "Email",
                            icon: "📧",
                            color: "from-purple-500 to-purple-600",
                            action: handleEmailContact,
                            label: "Send Email",
                            status: "24hr response"
                        },
                        {
                            method: "Video",
                            icon: "📹",
                            color: "from-red-500 to-red-600",
                            action: () => window.open('/meet', '_blank'),
                            label: "Video Call",
                            status: "Virtual tour"
                        },
                        {
                            method: "Live Chat",
                            icon: "💭",
                            color: "from-indigo-500 to-indigo-600",
                            action: () => {
                                const chatButton = document.querySelector('[data-chat-trigger]') as HTMLElement | null
                                if (chatButton) chatButton.click()
                            },
                            label: "Chat AI",
                            status: "24/7 online"
                        },
                        {
                            method: "Schedule",
                            icon: "📅",
                            color: "from-pink-500 to-pink-600",
                            action: () => window.open('https://calendly.com/apteconsolutions', '_blank'),
                            label: "Book Time",
                            status: "Choose slot"
                        }
                    ].map((contact, index) => (
                        <button
                            key={index}
                            onClick={contact.action}
                            className={`group bg-gradient-to-br ${contact.color} text-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-3`}
                        >
                            <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">
                                {contact.icon}
                            </div>
                            <h3 className="font-black text-xl mb-2">{contact.method}</h3>
                            <p className="text-xs opacity-90 mb-4 font-semibold">{contact.status}</p>
                            <span className="bg-white/20 px-5 py-2 rounded-xl text-sm font-bold group-hover:bg-white/30 transition inline-block">
                                {contact.label}
                            </span>
                        </button>
                    ))}
                </div>
            </section>

            {/* CONTACT FORM TAB */}
            {activeTab === 'contact' && (
                <section className="max-w-7xl mx-auto px-4 mb-16">
                    <div className="bg-white rounded-3xl shadow-2xl p-12 border-2 border-gray-100">
                        <div className="mb-12">
                            <h2 className="text-5xl font-black mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Start Your Dream Project
                            </h2>
                            <p className="text-gray-700 text-xl font-semibold">
                                Fill in your details • 2-hour response guaranteed • Free consultation
                            </p>
                        </div>

                        {submitMessage && !showSuccessAnimation && (
                            <div className={`${messageType === 'success' ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'} px-8 py-5 rounded-2xl mb-8 border-2 text-lg font-bold`}>
                                {submitMessage}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* PERSONAL INFO */}
                            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-10 border-2 border-blue-100">
                                <h3 className="text-3xl font-black mb-8 text-gray-900 flex items-center gap-3">
                                    <span className="text-4xl">👤</span>
                                    Personal Information
                                </h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-blue-600 transition-all bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                            placeholder="e.g., John Kamau"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-blue-600 transition-all bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                            placeholder="e.g., john@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-blue-600 transition-all bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                            placeholder="e.g., +254 700 123 456"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Company (Optional)</label>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-blue-600 transition-all bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                            placeholder="e.g., ABC Ltd"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* PROJECT INFO */}
                            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-10 border-2 border-purple-100">
                                <h3 className="text-3xl font-black mb-8 text-gray-900 flex items-center gap-3">
                                    <span className="text-4xl">🏗️</span>
                                    Project Information
                                </h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Project Type *</label>
                                        <select
                                            name="projectType"
                                            value={formData.projectType}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:border-purple-600 transition-all bg-white text-gray-900 text-lg font-bold"
                                        >
                                            <option value="Residential Architecture">🏠 Residential - New Home</option>
                                            <option value="Residential Renovation">🔨 Renovation/Remodel</option>
                                            <option value="Commercial Building">🏢 Commercial Building</option>
                                            <option value="Hospitality">🏨 Hotel/Restaurant</option>
                                            <option value="Other">📋 Other Project</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Location *</label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:border-purple-600 transition-all bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                            placeholder="e.g., Karen, Nairobi"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Budget Range *</label>
                                        <select
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:border-purple-600 transition-all bg-white text-gray-900 text-lg font-bold"
                                        >
                                            <option value="">Select Budget *</option>
                                            <option value="Under 5M">💰 Under KES 5M</option>
                                            <option value="5M-10M">💰💰 KES 5M - 10M</option>
                                            <option value="10M-20M">💎 KES 10M - 20M</option>
                                            <option value="20M+">💎💎 KES 20M+</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-900 font-bold mb-3 text-lg">Timeline *</label>
                                        <select
                                            name="timeline"
                                            value={formData.timeline}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:border-purple-600 transition-all bg-white text-gray-900 text-lg font-bold"
                                        >
                                            <option value="">When to Start? *</option>
                                            <option value="ASAP">🔥 ASAP/Immediately</option>
                                            <option value="1-3 months">📅 1-3 months</option>
                                            <option value="3-6 months">📅 3-6 months</option>
                                            <option value="6-12 months">📅 6-12 months</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* PROJECT DETAILS */}
                            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-10 border-2 border-green-100">
                                <h3 className="text-3xl font-black mb-8 text-gray-900 flex items-center gap-3">
                                    <span className="text-4xl">📝</span>
                                    Tell Us About Your Project
                                </h3>
                                <div>
                                    <label className="block text-gray-900 font-bold mb-3 text-lg">Project Description *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500 focus:border-green-600 transition-all bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                        placeholder="Describe your vision, requirements, design preferences, special features you want..."
                                    />
                                </div>
                            </div>

                            {/* AGREEMENT */}
                            <div className="flex items-start gap-4 bg-yellow-50 border-3 border-yellow-200 rounded-2xl p-6">
                                <input
                                    type="checkbox"
                                    name="agreement"
                                    checked={formData.agreement}
                                    onChange={handleChange}
                                    required
                                    className="mt-2 w-7 h-7 rounded border-gray-400 cursor-pointer"
                                />
                                <label className="text-gray-900 font-bold text-base">
                                    I agree to be contacted by Aptecon Solutions and consent to data processing according to Privacy Policy. *
                                </label>
                            </div>

                            {/* SUBMIT BUTTON */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-7 rounded-3xl text-2xl font-black transition-all transform hover:scale-105 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4 hover:shadow-blue-500/50"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                        </svg>
                                        Sending Message...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                        Send My Inquiry
                                        <svg className="w-8 h-8 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </>
                                )}
                            </button>

                            <p className="text-center text-gray-600 font-semibold text-base">
                                🔒 Your information is secure • We respond within 2 hours during business hours
                            </p>
                        </form>
                    </div>
                </section>
            )}

            {/* CLIENT PORTAL TAB */}
            {activeTab === 'portal' && (
                <section className="max-w-5xl mx-auto px-4 mb-16">
                    <div className="bg-white rounded-3xl shadow-2xl p-12 border-2 border-gray-100">
                        <h2 className="text-5xl font-black mb-6 text-gray-900">Client Portal</h2>
                        <p className="text-gray-700 text-xl font-bold mb-12">Submit feedback or track your project</p>

                        <form onSubmit={handlePortalSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <input
                                    type="text"
                                    name="clientName"
                                    value={clientPortalData.clientName}
                                    onChange={handlePortalChange}
                                    required
                                    className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                    placeholder="Your Name *"
                                />
                                <input
                                    type="email"
                                    name="clientEmail"
                                    value={clientPortalData.clientEmail}
                                    onChange={handlePortalChange}
                                    required
                                    className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                    placeholder="Email *"
                                />
                                <input
                                    type="text"
                                    name="projectName"
                                    value={clientPortalData.projectName}
                                    onChange={handlePortalChange}
                                    required
                                    className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                    placeholder="Project Name *"
                                />
                                <input
                                    type="text"
                                    name="projectID"
                                    value={clientPortalData.projectID}
                                    onChange={handlePortalChange}
                                    className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                    placeholder="Project ID"
                                />
                            </div>

                            <div className="flex gap-3">
                                {[1, 2, 3, 4, 5].map((rating) => (
                                    <button
                                        key={rating}
                                        type="button"
                                        onClick={() => setClientPortalData({ ...clientPortalData, rating })}
                                        className="p-2 hover:scale-125 transition-transform"
                                    >
                                        <svg className={`w-12 h-12 ${clientPortalData.rating >= rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    </button>
                                ))}
                            </div>

                            <textarea
                                name="feedback"
                                value={clientPortalData.feedback}
                                onChange={handlePortalChange}
                                required
                                rows={5}
                                className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500 bg-white text-gray-900 text-lg font-semibold placeholder-gray-500"
                                placeholder="Your feedback or request *"
                            />

                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="w-full px-6 py-5 border-3 border-gray-400 rounded-2xl bg-white text-gray-900 font-semibold"
                                accept=".pdf,.jpg,.jpeg,.png"
                            />

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-10 py-6 rounded-3xl text-2xl font-black transition-all transform hover:scale-105 shadow-2xl"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                            </button>
                        </form>
                    </div>
                </section>
            )}

            {/* OFFICES TAB */}
            {activeTab === 'offices' && (
                <section className="max-w-7xl mx-auto px-4 mb-16">
                    <h2 className="text-5xl font-black text-center mb-12 text-gray-900">Visit Our Offices</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { city: "Nairobi", address: "Ring Road Parklands, Westlands", phone: "+254 700 123 456", email: "nairobi@apteconsolutions.com" },
                            { city: "Mombasa", address: "Links Road, Nyali", phone: "+254 711 234 567", email: "mombasa@apteconsolutions.com" },
                            { city: "Kisumu", address: "Oginga Odinga Road", phone: "+254 722 345 678", email: "kisumu@apteconsolutions.com" }
                        ].map((office, index) => (
                            <div key={index} className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-gray-100 hover:scale-105 transition-transform">
                                <h3 className="text-3xl font-black mb-6 text-gray-900">{office.city}</h3>
                                <p className="text-gray-700 font-bold text-lg mb-4">{office.address}</p>
                                <p className="text-gray-700 font-bold mb-2">{office.phone}</p>
                                <p className="text-gray-700 font-bold mb-6">{office.email}</p>
                                <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black text-center transition-all transform hover:scale-105 text-lg">
                                    Call Now
                                </a>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* SCHEDULE TAB */}
            {activeTab === 'schedule' && (
                <section className="max-w-5xl mx-auto px-4 mb-16">
                    <div className="bg-white rounded-3xl shadow-2xl p-12 text-center border-2 border-gray-100">
                        <div className="text-8xl mb-8">📅</div>
                        <h2 className="text-5xl font-black mb-6 text-gray-900">Schedule Your Visit</h2>
                        <p className="text-gray-700 text-xl font-bold mb-12">Choose the best time for consultation</p>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-blue-50 p-10 rounded-3xl border-2 border-blue-200">
                                <div className="text-6xl mb-4">🏢</div>
                                <h3 className="text-3xl font-black mb-4 text-gray-900">Office Visit</h3>
                                <p className="text-gray-700 font-bold mb-8 text-lg">Meet our team in person</p>
                                <button onClick={() => window.open('https://calendly.com/apteconsolutions', '_blank')} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black transition-all transform hover:scale-105 text-lg">
                                    Book Appointment
                                </button>
                            </div>
                            <div className="bg-green-50 p-10 rounded-3xl border-2 border-green-200">
                                <div className="text-6xl mb-4">📹</div>
                                <h3 className="text-3xl font-black mb-4 text-gray-900">Virtual Meeting</h3>
                                <p className="text-gray-700 font-bold mb-8 text-lg">Meet from anywhere</p>
                                <Link href="/meet" className="block w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-2xl font-black text-center transition-all transform hover:scale-105 text-lg">
                                    Book Video Call
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scaleIn {
                    from { transform: scale(0.8); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                @keyframes slideDown {
                    from { transform: translateY(-30px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                @keyframes slideUp {
                    from { transform: translateY(30px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes float-delayed {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(20px); }
                }
                @keyframes shake {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-5deg); }
                    75% { transform: rotate(5deg); }
                }
                .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
                .animate-scaleIn { animation: scaleIn 0.6s ease-out; }
                .animate-slideDown { animation: slideDown 0.6s ease-out; }
                .animate-slideUp { animation: slideUp 0.6s ease-out; }
                .animate-float { animation: float 3s ease-in-out infinite; }
                .animate-float-delayed { animation: float-delayed 3s ease-in-out infinite; }
                .animate-shake { animation: shake 2s ease-in-out infinite; }
                .border-3 { border-width: 3px; }
            `}</style>
        </main>
    )
}