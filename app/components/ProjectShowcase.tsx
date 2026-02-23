'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Project {
    id: number
    title: string
    category: string
    beforeImage: string
    afterImage: string
    description: string
}

export default function ProjectShowcase() {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [sliderPosition, setSliderPosition] = useState(50)

    const projects: Project[] = [
        {
            id: 1,
            title: "Villa Transformation",
            category: "Residential",
            beforeImage: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&h=800&fit=crop",
            afterImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
            description: "Complete modernization of a 1980s villa into a contemporary masterpiece"
        },
        {
            id: 2,
            title: "Office Renovation",
            category: "Commercial",
            beforeImage: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=800&fit=crop",
            afterImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop",
            description: "Transforming outdated office space into a modern collaborative environment"
        },
        {
            id: 3,
            title: "Eco-Home Upgrade",
            category: "Sustainable",
            beforeImage: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&h=800&fit=crop",
            afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
            description: "Retrofitting with solar panels and sustainable materials"
        }
    ]

    const currentProject = projects[currentSlide]

    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100))
        setSliderPosition(percent)
    }

    return (
        <section className="py-20 bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-white mb-4">Transformation Gallery</h2>
                    <p className="text-xl text-gray-300">See the incredible before & after results</p>
                </div>

                <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                    {/* Image Comparison */}
                    <div
                        className="relative h-[600px] cursor-ew-resize select-none"
                        onMouseMove={handleMove}
                    >
                        {/* Before */}
                        <div className="absolute inset-0">
                            <Image src={currentProject.beforeImage} alt="Before" fill className="object-cover" />
                            <div className="absolute top-6 left-6 bg-black/70 text-white px-4 py-2 rounded-lg font-semibold">
                                Before
                            </div>
                        </div>

                        {/* After */}
                        <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                        >
                            <Image src={currentProject.afterImage} alt="After" fill className="object-cover" />
                            <div className="absolute top-6 right-6 bg-black/70 text-white px-4 py-2 rounded-lg font-semibold">
                                After
                            </div>
                        </div>

                        {/* Slider */}
                        <div
                            className="absolute top-0 bottom-0 w-1 bg-white"
                            style={{ left: `${sliderPosition}%` }}
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-2xl flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-8">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                                    {currentProject.category}
                                </span>
                                <h3 className="text-3xl font-bold mt-2">{currentProject.title}</h3>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setCurrentSlide((currentSlide - 1 + projects.length) % projects.length)}
                                    className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setCurrentSlide((currentSlide + 1) % projects.length)}
                                    className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <p className="text-gray-700 text-lg">{currentProject.description}</p>
                    </div>

                    {/* Thumbnails */}
                    <div className="px-8 pb-8 flex gap-4">
                        {projects.map((project, index) => (
                            <button
                                key={project.id}
                                onClick={() => setCurrentSlide(index)}
                                className={`relative h-20 flex-1 rounded-lg overflow-hidden ${index === currentSlide ? 'ring-4 ring-blue-600' : 'opacity-50 hover:opacity-100'
                                    } transition`}
                            >
                                <Image src={project.afterImage} alt={project.title} fill className="object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}