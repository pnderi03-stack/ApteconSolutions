'use client'

import { useState, useEffect, useRef } from 'react'

interface Stat {
    value: number
    label: string
    suffix?: string
}

interface Props {
    stats: Stat[]
}

export default function StatsCounter({ stats }: Props) {
    const [counts, setCounts] = useState(stats.map(() => 0))
    const [hasAnimated, setHasAnimated] = useState(false)
    const sectionRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    setHasAnimated(true)
                    animateCounters()
                }
            },
            { threshold: 0.5 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [hasAnimated])

    const animateCounters = () => {
        stats.forEach((stat, index) => {
            const duration = 2000
            const steps = 60
            const increment = stat.value / steps
            let current = 0

            const timer = setInterval(() => {
                current += increment
                if (current >= stat.value) {
                    current = stat.value
                    clearInterval(timer)
                }
                setCounts(prev => {
                    const newCounts = [...prev]
                    newCounts[index] = Math.floor(current)
                    return newCounts
                })
            }, duration / steps)
        })
    }

    return (
        <div ref={sectionRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
                <div key={index} className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">
                        {counts[index]}{stat.suffix}
                    </div>
                    <div className="text-blue-100 text-lg">{stat.label}</div>
                </div>
            ))}
        </div>
    )
}