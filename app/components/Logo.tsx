import Link from 'next/link'

interface LogoProps {
    size?: 'sm' | 'md' | 'lg' | 'xl'
    showText?: boolean
    variant?: 'default' | 'white' | 'dark'
}

export default function Logo({ size = 'md', showText = true, variant = 'default' }: LogoProps) {
    const sizes = {
        sm: { container: 'w-8 h-8', text: 'text-lg' },
        md: { container: 'w-12 h-12', text: 'text-2xl' },
        lg: { container: 'w-16 h-16', text: 'text-3xl' },
        xl: { container: 'w-24 h-24', text: 'text-5xl' }
    }

    const colors = {
        default: {
            primary: '#2563eb',
            secondary: '#1d4ed8',
            accent: '#60a5fa',
            text: 'text-gray-900'
        },
        white: {
            primary: '#ffffff',
            secondary: '#f3f4f6',
            accent: '#e5e7eb',
            text: 'text-white'
        },
        dark: {
            primary: '#1f2937',
            secondary: '#111827',
            accent: '#374151',
            text: 'text-gray-900'
        }
    }

    const currentColors = colors[variant]

    return (
        <Link href="/" className="flex items-center gap-3 group">
            {/* Logo Icon - Abstract Architectural Symbol */}
            <div className={`${sizes[size].container} relative flex-shrink-0`}>
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Outer hexagon representing structure and foundation */}
                    <path
                        d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z"
                        fill="none"
                        stroke={currentColors.primary}
                        strokeWidth="3"
                        className="group-hover:scale-105 transition-transform origin-center"
                        style={{ transformOrigin: '50% 50%' }}
                    />

                    {/* Inner triangle representing innovation and upward growth */}
                    <path
                        d="M50 25 L75 65 L25 65 Z"
                        fill={currentColors.primary}
                        className="group-hover:translate-y-[-2px] transition-transform"
                    />

                    {/* Center dot representing precision and focus */}
                    <circle
                        cx="50"
                        cy="55"
                        r="4"
                        fill={currentColors.accent}
                        className="group-hover:scale-125 transition-transform origin-center"
                    />

                    {/* Connecting lines representing collaboration and connection */}
                    <line
                        x1="50"
                        y1="25"
                        x2="50"
                        y2="15"
                        stroke={currentColors.secondary}
                        strokeWidth="2"
                        className="group-hover:opacity-100 opacity-80 transition-opacity"
                    />
                    <line
                        x1="25"
                        y1="65"
                        x2="15"
                        y2="70"
                        stroke={currentColors.secondary}
                        strokeWidth="2"
                        className="group-hover:opacity-100 opacity-80 transition-opacity"
                    />
                    <line
                        x1="75"
                        y1="65"
                        x2="85"
                        y2="70"
                        stroke={currentColors.secondary}
                        strokeWidth="2"
                        className="group-hover:opacity-100 opacity-80 transition-opacity"
                    />
                </svg>
            </div>

            {/* Company Name */}
            {showText && (
                <div className="flex flex-col">
                    <span className={`font-bold ${sizes[size].text} ${currentColors.text} tracking-tight leading-none`}>
                        APTECON
                    </span>
                    <span className={`text-xs ${currentColors.text} opacity-70 tracking-wider`}>
                        SOLUTIONS
                    </span>
                </div>
            )}
        </Link>
    )
}