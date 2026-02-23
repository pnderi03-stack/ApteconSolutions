'use client'

import { useState, useRef, useEffect } from 'react'

export default function Building3DViewer() {
    const [rotation, setRotation] = useState({ x: 20, y: 45 })
    const [isDragging, setIsDragging] = useState(false)
    const [selectedFloor, setSelectedFloor] = useState(0)
    const containerRef = useRef<HTMLDivElement>(null)
    const lastPos = useRef({ x: 0, y: 0 })

    const floors = [
        { name: 'Ground Floor', color: '#3b82f6', height: 80 },
        { name: 'First Floor', color: '#2563eb', height: 70 },
        { name: 'Second Floor', color: '#1d4ed8', height: 70 },
        { name: 'Roof', color: '#1e40af', height: 30 }
    ]

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true)
        lastPos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return

        const deltaX = e.clientX - lastPos.current.x
        const deltaY = e.clientY - lastPos.current.y

        setRotation(prev => ({
            x: Math.max(-45, Math.min(45, prev.x - deltaY * 0.5)),
            y: (prev.y + deltaX * 0.5) % 360
        }))

        lastPos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseUp = () => {
        setIsDragging(false)
    }

    return (
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-2 text-center">Interactive 3D Building Viewer</h2>
            <p className="text-gray-600 text-center mb-8">Drag to rotate • Click floors to explore</p>

            <div className="grid md:grid-cols-3 gap-8">
                {/* 3D Viewer */}
                <div className="md:col-span-2">
                    <div
                        ref={containerRef}
                        className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 cursor-move select-none relative overflow-hidden"
                        style={{ height: '500px' }}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                    >
                        {/* 3D Building SVG */}
                        <svg viewBox="0 0 400 400" className="w-full h-full">
                            <defs>
                                <filter id="shadow">
                                    <feDropShadow dx="0" dy="10" stdDeviation="5" floodOpacity="0.3" />
                                </filter>
                                <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#3b82f6" />
                                    <stop offset="100%" stopColor="#1d4ed8" />
                                </linearGradient>
                            </defs>

                            <g transform={`translate(200, 200) rotateX(${rotation.x}) rotateY(${rotation.y})`}>
                                {/* Base/Foundation */}
                                <ellipse cx="0" cy="180" rx="120" ry="20" fill="#9ca3af" opacity="0.3" />

                                {/* Building Structure */}
                                {floors.map((floor, index) => {
                                    const yPos = 150 - (index * 60)
                                    const isSelected = selectedFloor === index

                                    return (
                                        <g key={index} onClick={() => setSelectedFloor(index)} className="cursor-pointer">
                                            {/* Floor */}
                                            <rect
                                                x="-80"
                                                y={yPos}
                                                width="160"
                                                height={floor.height}
                                                fill={floor.color}
                                                stroke={isSelected ? '#fbbf24' : '#1e293b'}
                                                strokeWidth={isSelected ? '3' : '1'}
                                                filter="url(#shadow)"
                                                className="transition-all hover:brightness-110"
                                                opacity={isSelected ? 1 : 0.9}
                                            />

                                            {/* Windows */}
                                            {[...Array(4)].map((_, windowIndex) => (
                                                <rect
                                                    key={windowIndex}
                                                    x={-60 + (windowIndex * 35)}
                                                    y={yPos + 15}
                                                    width="20"
                                                    height="25"
                                                    fill="#60a5fa"
                                                    opacity="0.6"
                                                />
                                            ))}

                                            {/* Floor Label */}
                                            {isSelected && (
                                                <text
                                                    x="0"
                                                    y={yPos + 40}
                                                    textAnchor="middle"
                                                    fill="white"
                                                    fontSize="12"
                                                    fontWeight="bold"
                                                >
                                                    {floor.name}
                                                </text>
                                            )}
                                        </g>
                                    )
                                })}
                            </g>
                        </svg>

                        {/* Controls Hint */}
                        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-gray-600">
                            🖱️ Drag to rotate
                        </div>
                    </div>
                </div>

                {/* Floor Details */}
                <div className="space-y-4">
                    <h3 className="text-xl font-bold mb-4">Floor Details</h3>

                    {floors.map((floor, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedFloor(index)}
                            className={`w-full text-left p-4 rounded-xl transition ${selectedFloor === index
                                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                                    : 'bg-gray-50 hover:bg-gray-100'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-4 h-4 rounded"
                                    style={{ backgroundColor: floor.color }}
                                />
                                <div className="flex-1">
                                    <p className="font-semibold">{floor.name}</p>
                                    <p className={`text-sm ${selectedFloor === index ? 'text-blue-100' : 'text-gray-500'}`}>
                                        Height: {floor.height}px
                                    </p>
                                </div>
                                {selectedFloor === index && (
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                )}
                            </div>
                        </button>
                    ))}

                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl mt-6">
                        <h4 className="font-bold mb-2">Selected Floor Info</h4>
                        <p className="text-sm text-gray-700">
                            {selectedFloor === 0 && "Main entrance, lobby, and reception area"}
                            {selectedFloor === 1 && "Office spaces and meeting rooms"}
                            {selectedFloor === 2 && "Executive offices and boardroom"}
                            {selectedFloor === 3 && "Rooftop terrace and mechanical systems"}
                        </p>
                    </div>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                        View Full Plans
                    </button>
                </div>
            </div>
        </div>
    )
}