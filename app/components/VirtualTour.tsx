'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function VirtualTour() {
    const [currentRoom, setCurrentRoom] = useState(0)
    const [hotspotInfo, setHotspotInfo] = useState<string | null>(null)

    const rooms = [
        {
            name: 'Main Entrance',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop',
            hotspots: [
                { x: 30, y: 40, label: 'Reception Desk', info: 'Modern marble reception with integrated lighting' },
                { x: 70, y: 60, label: 'Waiting Area', info: 'Comfortable seating with natural light' }
            ]
        },
        {
            name: 'Living Room',
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop',
            hotspots: [
                { x: 50, y: 50, label: 'Fireplace', info: 'Electric fireplace with stone surround' },
                { x: 25, y: 30, label: 'Window', info: 'Floor-to-ceiling windows with city views' }
            ]
        },
        {
            name: 'Kitchen',
            image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1200&h=800&fit=crop',
            hotspots: [
                { x: 40, y: 50, label: 'Island', info: 'Quartz countertop with breakfast bar' },
                { x: 80, y: 40, label: 'Appliances', info: 'Premium stainless steel appliances' }
            ]
        },
        {
            name: 'Master Bedroom',
            image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop',
            hotspots: [
                { x: 60, y: 40, label: 'Bed Area', info: 'King-size bed with custom headboard' },
                { x: 20, y: 60, label: 'Closet', info: 'Walk-in closet with custom shelving' }
            ]
        }
    ]

    return (
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
                <h2 className="text-3xl font-bold mb-2">360° Virtual Tour</h2>
                <p className="text-blue-100">Explore every corner of this stunning property</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 p-6">
                {/* Room Navigation */}
                <div className="space-y-2">
                    <h3 className="font-bold text-lg mb-4">Rooms</h3>
                    {rooms.map((room, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setCurrentRoom(index)
                                setHotspotInfo(null)
                            }}
                            className={`w-full text-left px-4 py-3 rounded-lg transition ${currentRoom === index
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 hover:bg-gray-200'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${currentRoom === index ? 'bg-white' : 'bg-blue-600'
                                    }`} />
                                {room.name}
                            </div>
                        </button>
                    ))}

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-bold text-sm mb-2">Controls</h4>
                        <div className="space-y-1 text-xs text-gray-600">
                            <p>🖱️ Click hotspots to learn more</p>
                            <p>⬅️➡️ Navigate rooms</p>
                            <p>🔍 Zoom with scroll</p>
                        </div>
                    </div>
                </div>

                {/* Main Viewer */}
                <div className="md:col-span-3">
                    <div className="relative rounded-xl overflow-hidden" style={{ height: '500px' }}>
                        <Image
                            src={rooms[currentRoom].image}
                            alt={rooms[currentRoom].name}
                            fill
                            className="object-cover"
                        />

                        {/* Hotspots */}
                        {rooms[currentRoom].hotspots.map((hotspot, index) => (
                            <button
                                key={index}
                                onClick={() => setHotspotInfo(hotspot.info)}
                                className="absolute group"
                                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                            >
                                <div className="relative">
                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg animate-pulse cursor-pointer hover:scale-125 transition">
                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                        </svg>
                                    </div>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition">
                                        {hotspot.label}
                                    </div>
                                </div>
                            </button>
                        ))}

                        {/* Info Panel */}
                        {hotspotInfo && (
                            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-xl">
                                <div className="flex justify-between items-start">
                                    <p className="text-gray-800">{hotspotInfo}</p>
                                    <button
                                        onClick={() => setHotspotInfo(null)}
                                        className="text-gray-500 hover:text-gray-700"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Navigation Arrows */}
                        <button
                            onClick={() => setCurrentRoom((currentRoom - 1 + rooms.length) % rooms.length)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={() => setCurrentRoom((currentRoom + 1) % rooms.length)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Room Label */}
                        <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
                            <p className="font-semibold">{rooms[currentRoom].name}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}