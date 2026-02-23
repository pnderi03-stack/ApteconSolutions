'use client'

import { useState } from 'react'

export default function VideoHero() {
    const [isPlaying, setIsPlaying] = useState(false)

    return (
        <section className="relative h-screen overflow-hidden">
            {!isPlaying ? (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center">
                    <div className="text-center text-white z-10 px-4">
                        <h1 className="text-6xl md:text-7xl font-bold mb-6">Building Tomorrow's Legacy</h1>
                        <p className="text-2xl mb-8 text-blue-100">Experience 25 years of architectural excellence</p>
                        <button
                            onClick={() => setIsPlaying(true)}
                            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg transition transform hover:scale-110 flex items-center gap-3 mx-auto"
                        >
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            Watch Our Story
                        </button>
                    </div>
                </div>
            ) : (
                <div className="absolute inset-0">
                    <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )}
        </section>
    )
}