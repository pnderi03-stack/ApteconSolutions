'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function ProgressBar() {
    const [progress, setProgress] = useState(0)
    const [isVisible, setIsVisible] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        setIsVisible(true)
        setProgress(30)

        const timer1 = setTimeout(() => setProgress(60), 100)
        const timer2 = setTimeout(() => setProgress(100), 300)
        const timer3 = setTimeout(() => setIsVisible(false), 600)

        return () => {
            clearTimeout(timer1)
            clearTimeout(timer2)
            clearTimeout(timer3)
        }
    }, [pathname])

    if (!isVisible) return null

    return (
        <div className="fixed top-0 left-0 right-0 z-[9999] h-1 bg-blue-200">
            <div
                className="h-full bg-blue-600 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    )
}