'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Props {
    beforeImage: string
    afterImage: string
    label?: string
}

export default function BeforeAfterSlider({ beforeImage, afterImage, label }: Props) {
    const [sliderPosition, setSliderPosition] = useState(50)

    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100))
        setSliderPosition(percent)
    }

    return (
        <div className="relative w-full aspect-video overflow-hidden rounded-xl cursor-col-resize group" onMouseMove={handleMove}>
            {/* Before Image */}
            <div className="absolute inset-0">
                <Image src={beforeImage} alt="Before" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Before
                </div>
            </div>

            {/* After Image */}
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
                <Image src={afterImage} alt="After" fill className="object-cover" />
                <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    After
                </div>
            </div>

            {/* Slider */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize z-10"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                    </svg>
                </div>
            </div>

            {label && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                    {label}
                </div>
            )}
        </div>
    )
}