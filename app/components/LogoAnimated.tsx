'use client'

import Link from 'next/link'
import { useState } from 'react'

interface LogoAnimatedProps {
    size?: 'sm' | 'md' | 'lg' | 'xl'
    showText?: boolean
}

export default function LogoAnimated({ size = 'md', showText = true }: LogoAnimatedProps) {
    const [isHovered, setIsHovered] = useState(false)

    const sizes = {
        sm: { container: 'w-10 h-10', text: 'text-lg' },
        md: { container: 'w-14 h-14', text: 'text-2xl' },
        lg: { container: 'w-20 h-20', text: 'text-3xl' },
        xl: { container: 'w-28 h-28', text: 'text-5xl' }
    }

    return (
        <Link
            href="/"
            className="flex items-center gap-3 group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Animated Logo Icon */}
            <div className={`${sizes[size].container} relative`}>
                <svg viewBox="0 0 120 120" className="w-full h-full">
                    <defs>
                        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#2563eb" />
                            <stop offset="100%" stopColor="#1d4ed8" />
                        </linearGradient>
                        <linearGradient id="logoGradientHover" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                    </defs>

                    {/* Outer rotating ring */}
                    <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="url(#logoGradient)"
                        strokeWidth="2"
                        strokeDasharray="8 4"
                        className={`transition-all duration-700 ${isHovered ? 'rotate-180' : ''}`}
                        style={{ transformOrigin: '60px 60px' }}
                    />

                    {/* Main geometric shape - Abstract "A" for Architecture */}
                    <g className={`transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`} style={{ transformOrigin: '60px 60px' }}>
                        {/* Left pillar */}
                        <rect
                            x="35"
                            y="40"
                            width="8"
                            height="50"
                            fill="url(#logoGradient)"
                            rx="2"
                        />

                        {/* Right pillar */}
                        <rect
                            x="77"
                            y="40"
                            width="8"
                            height="50"
                            fill="url(#logoGradient)"
                            rx="2"
                        />

                        {/* Top connecting beam - forms peak */}
                        <polygon
                            points="60,25 40,40 80,40"
                            fill={isHovered ? "url(#logoGradientHover)" : "url(#logoGradient)"}
                            className="transition-all duration-300"
                        />

                        {/* Middle cross beam */}
                        <rect
                            x="43"
                            y="60"
                            width="34"
                            height="6"
                            fill="#60a5fa"
                            rx="1"
                        />

                        {/* Foundation line */}
                        <line
                            x1="30"
                            y1="92"
                            x2="90"
                            y2="92"
                            stroke="#1d4ed8"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                    </g>

                    {/* Corner accent dots - representing precision */}
                    <circle cx="20" cy="20" r="2" fill="#60a5fa" className={`transition-all ${isHovered ? 'opacity-100' : 'opacity-40'}`} />
                    <circle cx="100" cy="20" r="2" fill="#60a5fa" className={`transition-all ${isHovered ? 'opacity-100' : 'opacity-40'}`} />
                    <circle cx="20" cy="100" r="2" fill="#60a5fa" className={`transition-all ${isHovered ? 'opacity-100' : 'opacity-40'}`} />
                    <circle cx="100" cy="100" r="2" fill="#60a5fa" className={`transition-all ${isHovered ? 'opacity-100' : 'opacity-40'}`} />
                </svg>
            </div>

            {/* Company Name */}
            {showText && (
                <div className="flex flex-col">
                    <span className={`font-bold ${sizes[size].text} text-gray-900 tracking-tight leading-none group-hover:text-blue-600 transition-colors`}>
                        APTECON
                    </span>
                    <span className="text-xs text-gray-600 tracking-wider group-hover:text-blue-500 transition-colors">
                        SOLUTIONS
                    </span>
                </div>
            )}
        </Link>
    )
}