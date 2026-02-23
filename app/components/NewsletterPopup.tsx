'use client'

import { useState, useEffect } from 'react'

export default function NewsletterPopup() {
    const [isVisible, setIsVisible] = useState(false)
    const [email, setEmail] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [message, setMessage] = useState('')

    useEffect(() => {
        const hasSeenPopup = localStorage.getItem('newsletter-popup-seen')
        if (!hasSeenPopup) {
            const timer = setTimeout(() => {
                setIsVisible(true)
            }, 10000) // Show after 10 seconds

            return () => clearTimeout(timer)
        }
    }, [])

    const handleClose = () => {
        setIsVisible(false)
        localStorage.setItem('newsletter-popup-seen', 'true')
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            })

            const data = await response.json()
            setMessage(data.message)

            if (data.success) {
                setTimeout(() => {
                    handleClose()
                }, 2000)
            }
        } catch (error) {
            setMessage('Something went wrong. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (!isVisible) return null

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl transform animate-slideUp">
                <div className="relative">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white text-center">
                        <div className="text-5xl mb-4">📬</div>
                        <h2 className="text-3xl font-bold mb-2">Stay Inspired!</h2>
                        <p className="text-blue-100">Get exclusive architecture insights & design tips</p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="absolute top-4 right-4 text-white hover:text-gray-200 transition"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-8">
                    <div className="mb-6">
                        <h3 className="font-bold text-lg mb-2">You'll Receive:</h3>
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Weekly design inspiration & trends
                            </li>
                            <li className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Exclusive project showcases
                            </li>
                            <li className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Expert tips from our architects
                            </li>
                            <li className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Special offers & early access
                            </li>
                        </ul>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            required
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none mb-4"
                        />

                        {message && (
                            <div className={`mb-4 p-3 rounded-lg text-sm ${message.includes('success') || message.includes('Thank')
                                    ? 'bg-green-50 text-green-700'
                                    : 'bg-red-50 text-red-700'
                                }`}>
                                {message}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-bold transition"
                        >
                            {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                        </button>
                    </form>

                    <p className="text-xs text-gray-500 text-center mt-4">
                        We respect your privacy. Unsubscribe anytime.
                    </p>
                </div>
            </div>
        </div>
    )
}