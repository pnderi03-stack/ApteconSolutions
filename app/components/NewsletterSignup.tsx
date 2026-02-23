'use client'

import { useState } from 'react'

export default function NewsletterSignup() {
    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [interests, setInterests] = useState<string[]>([])
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [message, setMessage] = useState('')

    const interestOptions = [
        { id: 'residential', label: 'Residential Projects', icon: '🏠' },
        { id: 'commercial', label: 'Commercial Buildings', icon: '🏢' },
        { id: 'sustainable', label: 'Sustainable Architecture', icon: '🌿' },
        { id: 'interior', label: 'Interior Design', icon: '🛋️' },
        { id: 'tips', label: 'Design Tips', icon: '💡' },
        { id: 'news', label: 'Industry News', icon: '📰' }
    ]

    const toggleInterest = (id: string) => {
        setInterests(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, name, interests })
            })

            if (response.ok) {
                setStatus('success')
                setMessage('🎉 Successfully subscribed! Check your email for confirmation.')
                setEmail('')
                setName('')
                setInterests([])
            } else {
                setStatus('error')
                setMessage('Something went wrong. Please try again.')
            }
        } catch (error) {
            setStatus('error')
            setMessage('Connection error. Please try again later.')
        }

        setTimeout(() => {
            setStatus('idle')
            setMessage('')
        }, 5000)
    }

    return (
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 py-20">
            <div className="max-w-6xl mx-auto px-4">
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Info */}
                        <div className="text-white">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                Stay Inspired 📬
                            </h2>
                            <p className="text-xl text-blue-100 mb-6">
                                Join 10,000+ architecture enthusiasts receiving exclusive content, project updates, and design insights.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start gap-3">
                                    <div className="bg-white/20 p-2 rounded-lg mt-1">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Weekly Project Showcases</h3>
                                        <p className="text-blue-100">Behind-the-scenes look at our latest designs</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="bg-white/20 p-2 rounded-lg mt-1">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Expert Design Tips</h3>
                                        <p className="text-blue-100">Professional advice from our architects</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="bg-white/20 p-2 rounded-lg mt-1">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Exclusive Resources</h3>
                                        <p className="text-blue-100">Free guides, checklists, and tools</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="bg-white/20 p-2 rounded-lg mt-1">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Early Access</h3>
                                        <p className="text-blue-100">Be first to know about new services</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 text-sm text-blue-100">
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl">👥</span>
                                    <span>10,000+ subscribers</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl">⭐</span>
                                    <span>4.9/5 rating</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Form */}
                        <div className="bg-white rounded-2xl p-8 shadow-2xl">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="John Doe"
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="john@example.com"
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-3">
                                        Your Interests (optional)
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {interestOptions.map(option => (
                                            <button
                                                key={option.id}
                                                type="button"
                                                onClick={() => toggleInterest(option.id)}
                                                className={`p-3 rounded-lg border-2 transition text-left ${interests.includes(option.id)
                                                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                    }`}
                                            >
                                                <span className="text-xl mr-2">{option.icon}</span>
                                                <span className="text-sm font-medium">{option.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {message && (
                                    <div className={`p-4 rounded-lg ${status === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                                        }`}>
                                        {message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Subscribing...
                                        </>
                                    ) : (
                                        <>
                                            Subscribe Now
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </>
                                    )}
                                </button>

                                <p className="text-xs text-gray-500 text-center">
                                    By subscribing, you agree to our Privacy Policy and consent to receive updates from us. Unsubscribe anytime.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}