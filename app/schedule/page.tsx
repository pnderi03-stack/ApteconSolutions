'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Schedule() {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        consultationType: '',
        preferredDate: '',
        preferredTime: '',
        location: '',
        projectType: '',
        budget: '',
        timeline: '',
        name: '',
        email: '',
        phone: '',
        message: '',
        architect: ''
    })

    const consultationTypes = [
        { id: 'in-person', title: 'In-Person Meeting', description: 'Visit our office for detailed discussion', icon: '🏢', duration: '90 min' },
        { id: 'virtual', title: 'Virtual Meeting', description: 'Connect via video call from anywhere', icon: '💻', duration: '60 min' },
        { id: 'site-visit', title: 'Site Visit', description: 'We visit your property/land', icon: '📍', duration: '120 min' },
        { id: 'phone', title: 'Phone Consultation', description: 'Quick discussion over the phone', icon: '📞', duration: '30 min' }
    ]

    const architects = [
        { id: '1', name: 'James Wahome', role: 'Principal Architect', avatar: 'https://i.pravatar.cc/150?img=12', specialty: 'Luxury Residential & Commercial' },
        { id: '2', name: 'Sarah Wanjiku', role: 'Interior Design Lead', avatar: 'https://i.pravatar.cc/150?img=5', specialty: 'Interior & Space Planning' },
        { id: '3', name: 'David Omondi', role: 'Smart Buildings Expert', avatar: 'https://i.pravatar.cc/150?img=13', specialty: 'Technology & Innovation' },
        { id: '4', name: 'Grace Njeri', role: 'Sustainability Director', avatar: 'https://i.pravatar.cc/150?img=9', specialty: 'Green Building & LEED' },
        { id: '5', name: 'Michael Kamau', role: 'Project Manager', avatar: 'https://i.pravatar.cc/150?img=8', specialty: 'Commercial Projects' }
    ]

    const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM']

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const response = await fetch('/api/schedule-consultation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                alert('Consultation scheduled successfully! Check your email for confirmation.')
                // Reset form
                setFormData({
                    consultationType: '',
                    preferredDate: '',
                    preferredTime: '',
                    location: '',
                    projectType: '',
                    budget: '',
                    timeline: '',
                    name: '',
                    email: '',
                    phone: '',
                    message: '',
                    architect: ''
                })
                setStep(1)
            }
        } catch (error) {
            alert('Something went wrong. Please try again.')
        }
    }

    return (
        <main className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4">Schedule Your Free Consultation</h1>
                    <p className="text-xl text-gray-600">
                        Let's discuss your vision and create something extraordinary together
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="flex items-center justify-center mb-12">
                    {[1, 2, 3, 4].map((num) => (
                        <div key={num} className="flex items-center">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition ${step >= num ? 'bg-blue-600 text-white' : 'bg-white text-gray-400'
                                }`}>
                                {num}
                            </div>
                            {num < 4 && (
                                <div className={`w-24 h-1 ${step > num ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                    <form onSubmit={handleSubmit}>
                        {/* Step 1: Consultation Type */}
                        {step === 1 && (
                            <div className="p-12">
                                <h2 className="text-3xl font-bold mb-8 text-center">Choose Consultation Type</h2>
                                <div className="grid md:grid-cols-2 gap-6 mb-8">
                                    {consultationTypes.map(type => (
                                        <button
                                            key={type.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, consultationType: type.id })}
                                            className={`p-8 rounded-xl border-2 transition text-left ${formData.consultationType === type.id
                                                    ? 'border-blue-600 bg-blue-50'
                                                    : 'border-gray-200 hover:border-blue-300'
                                                }`}
                                        >
                                            <div className="text-5xl mb-4">{type.icon}</div>
                                            <h3 className="text-xl font-bold mb-2">{type.title}</h3>
                                            <p className="text-gray-600 mb-3">{type.description}</p>
                                            <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                                                {type.duration}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    disabled={!formData.consultationType}
                                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-bold text-lg transition"
                                >
                                    Continue
                                </button>
                            </div>
                        )}

                        {/* Step 2: Date & Time */}
                        {step === 2 && (
                            <div className="p-12">
                                <h2 className="text-3xl font-bold mb-8 text-center">Select Date & Time</h2>

                                <div className="mb-8">
                                    <label className="block text-gray-700 font-bold mb-3">Preferred Date</label>
                                    <input
                                        type="date"
                                        value={formData.preferredDate}
                                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full px-6 py-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                        required
                                    />
                                </div>

                                <div className="mb-8">
                                    <label className="block text-gray-700 font-bold mb-3">Preferred Time</label>
                                    <div className="grid grid-cols-4 gap-3">
                                        {timeSlots.map(time => (
                                            <button
                                                key={time}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, preferredTime: time })}
                                                className={`py-3 rounded-lg font-semibold transition ${formData.preferredTime === time
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-100 hover:bg-gray-200'
                                                    }`}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {formData.consultationType === 'in-person' && (
                                    <div className="mb-8">
                                        <label className="block text-gray-700 font-bold mb-3">Office Location</label>
                                        <select
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                            className="w-full px-6 py-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            required
                                        >
                                            <option value="">Select office...</option>
                                            <option value="nairobi">Nairobi - Westlands</option>
                                            <option value="mombasa">Mombasa - Nyali</option>
                                            <option value="kisumu">Kisumu - Milimani</option>
                                        </select>
                                    </div>
                                )}

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="flex-1 bg-gray-200 hover:bg-gray-300 py-4 rounded-lg font-bold transition"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        disabled={!formData.preferredDate || !formData.preferredTime}
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-bold transition"
                                    >
                                        Continue
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Project Details */}
                        {step === 3 && (
                            <div className="p-12">
                                <h2 className="text-3xl font-bold mb-8 text-center">Tell Us About Your Project</h2>

                                <div className="grid md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">Project Type</label>
                                        <select
                                            value={formData.projectType}
                                            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            required
                                        >
                                            <option value="">Select type...</option>
                                            <option value="residential-new">New Residential Home</option>
                                            <option value="residential-renovation">Home Renovation</option>
                                            <option value="commercial">Commercial Building</option>
                                            <option value="hospitality">Hotel/Resort</option>
                                            <option value="institutional">Institutional</option>
                                            <option value="mixed">Mixed-Use Development</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">Budget Range</label>
                                        <select
                                            value={formData.budget}
                                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            required
                                        >
                                            <option value="">Select budget...</option>
                                            <option value="under-5m">Under KES 5M</option>
                                            <option value="5m-10m">KES 5M - 10M</option>
                                            <option value="10m-20m">KES 10M - 20M</option>
                                            <option value="20m-50m">KES 20M - 50M</option>
                                            <option value="over-50m">Over KES 50M</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <label className="block text-gray-700 font-bold mb-2">Timeline</label>
                                    <select
                                        value={formData.timeline}
                                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                        required
                                    >
                                        <option value="">When do you want to start?</option>
                                        <option value="immediate">Immediately (Within 1 month)</option>
                                        <option value="1-3months">1-3 months</option>
                                        <option value="3-6months">3-6 months</option>
                                        <option value="6-12months">6-12 months</option>
                                        <option value="planning">Just planning/researching</option>
                                    </select>
                                </div>

                                <div className="mb-6">
                                    <label className="block text-gray-700 font-bold mb-2">Additional Details</label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={4}
                                        placeholder="Tell us more about your vision, requirements, or any specific questions..."
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    />
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="flex-1 bg-gray-200 hover:bg-gray-300 py-4 rounded-lg font-bold transition"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep(4)}
                                        disabled={!formData.projectType || !formData.budget || !formData.timeline}
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-bold transition"
                                    >
                                        Continue
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Personal Info & Architect Selection */}
                        {step === 4 && (
                            <div className="p-12">
                                <h2 className="text-3xl font-bold mb-8 text-center">Contact Information</h2>

                                <div className="grid md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">Full Name *</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">Email *</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <label className="block text-gray-700 font-bold mb-2">Phone Number *</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="+254 700 000 000"
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                        required
                                    />
                                </div>

                                <div className="mb-8">
                                    <label className="block text-gray-700 font-bold mb-3">Choose Your Architect (Optional)</label>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {architects.map(architect => (
                                            <button
                                                key={architect.id}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, architect: architect.id })}
                                                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition text-left ${formData.architect === architect.id
                                                        ? 'border-blue-600 bg-blue-50'
                                                        : 'border-gray-200 hover:border-blue-300'
                                                    }`}
                                            >
                                                <Image
                                                    src={architect.avatar}
                                                    alt={architect.name}
                                                    width={64}
                                                    height={64}
                                                    className="rounded-full"
                                                />
                                                <div className="flex-1">
                                                    <h4 className="font-bold">{architect.name}</h4>
                                                    <p className="text-sm text-gray-600">{architect.role}</p>
                                                    <p className="text-xs text-blue-600 mt-1">{architect.specialty}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    <p className="text-sm text-gray-500 mt-2">Leave unselected for automatic assignment based on project type</p>
                                </div>

                                <div className="bg-blue-50 p-6 rounded-xl mb-8">
                                    <h3 className="font-bold mb-2">Review Your Booking</h3>
                                    <div className="space-y-2 text-sm">
                                        <p>📅 <strong>Date:</strong> {formData.preferredDate}</p>
                                        <p>⏰ <strong>Time:</strong> {formData.preferredTime}</p>
                                        <p>💼 <strong>Type:</strong> {consultationTypes.find(t => t.id === formData.consultationType)?.title}</p>
                                        <p>🏗️ <strong>Project:</strong> {formData.projectType}</p>
                                        <p>💰 <strong>Budget:</strong> {formData.budget}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        className="flex-1 bg-gray-200 hover:bg-gray-300 py-4 rounded-lg font-bold transition"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold transition"
                                    >
                                        Confirm Booking
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>

                {/* Benefits */}
                <div className="grid md:grid-cols-3 gap-6 mt-12">
                    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                        <div className="text-4xl mb-3">✅</div>
                        <h3 className="font-bold mb-2">Free Consultation</h3>
                        <p className="text-sm text-gray-600">No cost, no obligation - just expert guidance</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                        <div className="text-4xl mb-3">⚡</div>
                        <h3 className="font-bold mb-2">Instant Confirmation</h3>
                        <p className="text-sm text-gray-600">Get calendar invite immediately after booking</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                        <div className="text-4xl mb-3">🎯</div>
                        <h3 className="font-bold mb-2">Expert Advice</h3>
                        <p className="text-sm text-gray-600">Discuss with experienced architects</p>
                    </div>
                </div>
            </div>
        </main>
    )
}