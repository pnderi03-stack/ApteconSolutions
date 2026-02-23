'use client'

import { useEffect, useState } from 'react'

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 2000)

        return () => clearTimeout(timer)
    }, [])

    if (!isLoading) return null

    return (
        <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center">
            <div className="text-center">
                {/* Animated Logo */}
                <div className="mb-8 inline-block">
                    <svg viewBox="0 0 120 120" className="w-32 h-32 animate-pulse">
                        <defs>
                            <linearGradient id="loadingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#2563eb" />
                                <stop offset="100%" stopColor="#1d4ed8" />
                            </linearGradient>
                        </defs>

                        {/* Rotating outer ring */}
                        <circle
                            cx="60"
                            cy="60"
                            r="52"
                            fill="none"
                            stroke="url(#loadingGradient)"
                            strokeWidth="3"
                            strokeDasharray="8 4"
                            className="animate-spin"
                            style={{ transformOrigin: '60px 60px', animationDuration: '3s' }}
                        />

                        {/* Main logo shape */}
                        <g className="animate-pulse">
                            <rect x="35" y="40" width="8" height="50" fill="url(#loadingGradient)" rx="2" />
                            <rect x="77" y="40" width="8" height="50" fill="url(#loadingGradient)" rx="2" />
                            <polygon points="60,25 40,40 80,40" fill="url(#loadingGradient)" />
                            <rect x="43" y="60" width="34" height="6" fill="#60a5fa" rx="1" />
                            <line x1="30" y1="92" x2="90" y2="92" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
                        </g>
                    </svg>
                </div>

                {/* Loading Text */}
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-gray-900">APTECON</h2>
                    <p className="text-sm text-gray-600 tracking-wider">SOLUTIONS</p>
                </div>

                {/* Loading Bar */}
                <div className="mt-8 w-64 mx-auto">
                    <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full animate-loading-bar"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}