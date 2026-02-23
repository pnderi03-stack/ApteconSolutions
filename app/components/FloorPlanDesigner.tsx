'use client'

import { useState } from 'react'

export default function FloorPlanDesigner() {
    const [rooms, setRooms] = useState<any[]>([
        { id: 1, name: 'Living Room', x: 50, y: 50, width: 200, height: 150, color: '#3b82f6' },
        { id: 2, name: 'Kitchen', x: 300, y: 50, width: 150, height: 150, color: '#10b981' },
        { id: 3, name: 'Bedroom', x: 50, y: 250, width: 180, height: 140, color: '#8b5cf6' }
    ])

    const [selectedRoom, setSelectedRoom] = useState<number | null>(null)
    const [totalArea, setTotalArea] = useState(0)
    const [scale, setScale] = useState(1)

    const furniture = [
        { id: 'sofa', name: 'Sofa', icon: '🛋️', width: 60, height: 30 },
        { id: 'bed', name: 'Bed', icon: '🛏️', width: 50, height: 40 },
        { id: 'table', name: 'Table', icon: '🪑', width: 40, height: 40 },
        { id: 'desk', name: 'Desk', icon: '🖥️', width: 45, height: 25 }
    ]

    const addRoom = () => {
        const newRoom = {
            id: rooms.length + 1,
            name: `Room ${rooms.length + 1}`,
            x: 100 + (rooms.length * 20),
            y: 100 + (rooms.length * 20),
            width: 150,
            height: 120,
            color: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'][rooms.length % 5]
        }
        setRooms([...rooms, newRoom])
    }

    const deleteRoom = (id: number) => {
        setRooms(rooms.filter(room => room.id !== id))
        setSelectedRoom(null)
    }

    const updateRoom = (id: number, updates: any) => {
        setRooms(rooms.map(room => room.id === id ? { ...room, ...updates } : room))
    }

    const calculateTotalArea = () => {
        const total = rooms.reduce((sum, room) => sum + (room.width * room.height / 100), 0)
        return total.toFixed(2)
    }

    return (
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-7xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Interactive Floor Plan Designer</h2>
                <p className="text-gray-600">Design your perfect space - drag, resize, and customize</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                {/* Tools Panel */}
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-bold mb-4">Room Tools</h3>
                        <button
                            onClick={addRoom}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition mb-3"
                        >
                            + Add Room
                        </button>

                        {selectedRoom && (
                            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                                <h4 className="font-semibold">Selected Room</h4>
                                <input
                                    type="text"
                                    value={rooms.find(r => r.id === selectedRoom)?.name || ''}
                                    onChange={(e) => updateRoom(selectedRoom, { name: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg"
                                    placeholder="Room name"
                                />

                                <div>
                                    <label className="text-sm text-gray-600">Width (m)</label>
                                    <input
                                        type="number"
                                        value={(rooms.find(r => r.id === selectedRoom)?.width || 0) / 10}
                                        onChange={(e) => updateRoom(selectedRoom, { width: Number(e.target.value) * 10 })}
                                        className="w-full px-3 py-2 border rounded-lg"
                                        min="1"
                                        max="50"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm text-gray-600">Height (m)</label>
                                    <input
                                        type="number"
                                        value={(rooms.find(r => r.id === selectedRoom)?.height || 0) / 10}
                                        onChange={(e) => updateRoom(selectedRoom, { height: Number(e.target.value) * 10 })}
                                        className="w-full px-3 py-2 border rounded-lg"
                                        min="1"
                                        max="50"
                                    />
                                </div>

                                <button
                                    onClick={() => deleteRoom(selectedRoom)}
                                    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition"
                                >
                                    Delete Room
                                </button>
                            </div>
                        )}
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4">Furniture</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {furniture.map(item => (
                                <button
                                    key={item.id}
                                    className="bg-gray-100 hover:bg-gray-200 p-3 rounded-lg transition text-center"
                                    title={item.name}
                                >
                                    <span className="text-3xl">{item.icon}</span>
                                    <p className="text-xs mt-1">{item.name}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Total Area</h4>
                        <p className="text-3xl font-bold text-blue-600">{calculateTotalArea()} m²</p>
                        <p className="text-xs text-gray-600 mt-1">{rooms.length} rooms</p>
                    </div>
                </div>

                {/* Canvas */}
                <div className="lg:col-span-3">
                    <div className="bg-gray-50 rounded-xl p-4 mb-4 flex items-center justify-between">
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-white hover:bg-gray-100 rounded-lg transition">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                                </svg>
                            </button>
                            <button className="px-4 py-2 bg-white hover:bg-gray-100 rounded-lg transition">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-600">Zoom</span>
                            <input
                                type="range"
                                min="0.5"
                                max="2"
                                step="0.1"
                                value={scale}
                                onChange={(e) => setScale(Number(e.target.value))}
                                className="w-32"
                            />
                            <span className="text-sm font-semibold">{Math.round(scale * 100)}%</span>
                        </div>
                    </div>

                    <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden" style={{ height: '600px' }}>
                        <svg viewBox="0 0 800 600" className="w-full h-full">
                            {/* Grid */}
                            <defs>
                                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
                                </pattern>
                            </defs>
                            <rect width="800" height="600" fill="url(#grid)" />

                            {/* Rooms */}
                            {rooms.map(room => (
                                <g key={room.id}>
                                    <rect
                                        x={room.x}
                                        y={room.y}
                                        width={room.width}
                                        height={room.height}
                                        fill={room.color}
                                        fillOpacity="0.3"
                                        stroke={selectedRoom === room.id ? '#1d4ed8' : room.color}
                                        strokeWidth={selectedRoom === room.id ? '3' : '2'}
                                        className="cursor-pointer hover:fill-opacity-40 transition"
                                        onClick={() => setSelectedRoom(room.id)}
                                    />
                                    <text
                                        x={room.x + room.width / 2}
                                        y={room.y + room.height / 2}
                                        textAnchor="middle"
                                        fill="#1f2937"
                                        fontSize="14"
                                        fontWeight="bold"
                                        className="pointer-events-none"
                                    >
                                        {room.name}
                                    </text>
                                    <text
                                        x={room.x + room.width / 2}
                                        y={room.y + room.height / 2 + 20}
                                        textAnchor="middle"
                                        fill="#6b7280"
                                        fontSize="11"
                                        className="pointer-events-none"
                                    >
                                        {(room.width / 10).toFixed(1)}m × {(room.height / 10).toFixed(1)}m
                                    </text>
                                </g>
                            ))}
                        </svg>
                    </div>

                    <div className="mt-4 flex gap-3">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                            Save Design
                        </button>
                        <button className="flex-1 bg-gray-100 hover:bg-gray-200 py-3 rounded-lg font-semibold transition">
                            Export PDF
                        </button>
                        <button className="flex-1 bg-gray-100 hover:bg-gray-200 py-3 rounded-lg font-semibold transition">
                            Share Link
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}