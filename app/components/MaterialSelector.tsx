'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function MaterialSelector() {
    const [selectedCategory, setSelectedCategory] = useState('flooring')
    const [selectedMaterial, setSelectedMaterial] = useState<any>(null)
    const [favorites, setFavorites] = useState<string[]>([])
    const [filterEco, setFilterEco] = useState(false)

    const materials: any = {
        flooring: [
            { id: '1', name: 'Oak Hardwood', price: 85, image: 'https://images.unsplash.com/photo-1615874694520-474822394e73?w=400&h=300&fit=crop', eco: true, durability: 9, desc: 'Classic natural oak with rich grain patterns' },
            { id: '2', name: 'Porcelain Tile', price: 65, image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=400&h=300&fit=crop', eco: false, durability: 10, desc: 'Durable ceramic tiles, water resistant' },
            { id: '3', name: 'Bamboo', price: 75, image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop', eco: true, durability: 8, desc: 'Sustainable bamboo, modern look' },
            { id: '4', name: 'Luxury Vinyl', price: 45, image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&h=300&fit=crop', eco: false, durability: 7, desc: 'Cost-effective, easy maintenance' }
        ],
        walls: [
            { id: '5', name: 'Textured Paint', price: 35, image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop', eco: true, durability: 6, desc: 'Low VOC eco-friendly paint' },
            { id: '6', name: 'Wood Paneling', price: 120, image: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=400&h=300&fit=crop', eco: true, durability: 9, desc: 'Warm wooden accent walls' },
            { id: '7', name: 'Wallpaper Premium', price: 55, image: 'https://images.unsplash.com/photo-1618221195710-dd6b0d049a12?w=400&h=300&fit=crop', eco: false, durability: 5, desc: 'Designer patterns, easy to clean' },
            { id: '8', name: 'Stone Veneer', price: 95, image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=400&h=300&fit=crop', eco: true, durability: 10, desc: 'Natural stone appearance' }
        ],
        countertops: [
            { id: '9', name: 'Granite', price: 150, image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&h=300&fit=crop', eco: true, durability: 10, desc: 'Natural stone, heat resistant' },
            { id: '10', name: 'Quartz', price: 135, image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop', eco: false, durability: 9, desc: 'Engineered stone, low maintenance' },
            { id: '11', name: 'Marble', price: 180, image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=300&fit=crop', eco: true, durability: 7, desc: 'Luxury natural marble' },
            { id: '12', name: 'Butcher Block', price: 85, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop', eco: true, durability: 6, desc: 'Warm wood surface' }
        ],
        roofing: [
            { id: '13', name: 'Metal Roofing', price: 110, image: 'https://images.unsplash.com/photo-1632642522150-c0e05a7a46ca?w=400&h=300&fit=crop', eco: true, durability: 10, desc: 'Long-lasting, recyclable' },
            { id: '14', name: 'Solar Tiles', price: 250, image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop', eco: true, durability: 9, desc: 'Energy generating roof' },
            { id: '15', name: 'Clay Tiles', price: 95, image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=400&h=300&fit=crop', eco: true, durability: 10, desc: 'Traditional terracotta' },
            { id: '16', name: 'Asphalt Shingles', price: 65, image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&h=300&fit=crop', eco: false, durability: 7, desc: 'Cost-effective standard' }
        ]
    }

    const categories = [
        { id: 'flooring', name: 'Flooring', icon: '🪵' },
        { id: 'walls', name: 'Wall Finishes', icon: '🎨' },
        { id: 'countertops', name: 'Countertops', icon: '🪨' },
        { id: 'roofing', name: 'Roofing', icon: '🏠' }
    ]

    const filteredMaterials = filterEco
        ? materials[selectedCategory].filter((m: any) => m.eco)
        : materials[selectedCategory]

    const toggleFavorite = (id: string) => {
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        )
    }

    return (
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-7xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Material Library</h2>
                <p className="text-gray-600">Explore and select premium materials for your project</p>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition ${selectedCategory === cat.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 hover:bg-gray-200'
                            }`}
                    >
                        <span className="mr-2">{cat.icon}</span>
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Filters */}
            <div className="flex items-center justify-between mb-6">
                <label className="flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={filterEco}
                        onChange={(e) => setFilterEco(e.target.checked)}
                        className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-600"
                    />
                    <span className="ml-3 font-semibold text-gray-700">
                        🌿 Eco-Friendly Only
                    </span>
                </label>
                <div className="text-sm text-gray-600">
                    {filteredMaterials.length} materials available
                </div>
            </div>

            {/* Materials Grid */}
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                {filteredMaterials.map((material: any) => (
                    <div
                        key={material.id}
                        className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-600 transition cursor-pointer group"
                        onClick={() => setSelectedMaterial(material)}
                    >
                        <div className="relative h-48">
                            <Image
                                src={material.image}
                                alt={material.name}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {material.eco && (
                                <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                                    ECO
                                </div>
                            )}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    toggleFavorite(material.id)
                                }}
                                className="absolute top-2 right-2 bg-white/90 p-2 rounded-full hover:bg-white transition"
                            >
                                <svg
                                    className={`w-5 h-5 ${favorites.includes(material.id) ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold mb-1">{material.name}</h3>
                            <p className="text-sm text-gray-600 mb-2">{material.desc}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-lg font-bold text-blue-600">${material.price}/sqm</span>
                                <div className="flex items-center gap-1">
                                    {[...Array(10)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={`w-1.5 h-3 rounded ${i < material.durability ? 'bg-blue-600' : 'bg-gray-200'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Material Details Modal */}
            {selectedMaterial && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedMaterial(null)}>
                    <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="grid md:grid-cols-2">
                            <div className="relative h-96 md:h-full">
                                <Image
                                    src={selectedMaterial.image}
                                    alt={selectedMaterial.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-8">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-3xl font-bold mb-2">{selectedMaterial.name}</h3>
                                        <p className="text-gray-600">{selectedMaterial.desc}</p>
                                    </div>
                                    <button onClick={() => setSelectedMaterial(null)} className="text-gray-400 hover:text-gray-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Price per square meter</p>
                                        <p className="text-4xl font-bold text-blue-600">${selectedMaterial.price}</p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-600 mb-2">Durability Rating</p>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 bg-gray-200 h-3 rounded-full overflow-hidden">
                                                <div className="bg-blue-600 h-full rounded-full" style={{ width: `${selectedMaterial.durability * 10}%` }}></div>
                                            </div>
                                            <span className="font-bold">{selectedMaterial.durability}/10</span>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        {selectedMaterial.eco && (
                                            <div className="flex-1 bg-green-50 p-3 rounded-lg text-center">
                                                <p className="text-2xl mb-1">🌿</p>
                                                <p className="text-xs font-semibold text-green-700">Eco-Friendly</p>
                                            </div>
                                        )}
                                        <div className="flex-1 bg-blue-50 p-3 rounded-lg text-center">
                                            <p className="text-2xl mb-1">⚡</p>
                                            <p className="text-xs font-semibold text-blue-700">Quick Install</p>
                                        </div>
                                        <div className="flex-1 bg-purple-50 p-3 rounded-lg text-center">
                                            <p className="text-2xl mb-1">💎</p>
                                            <p className="text-xs font-semibold text-purple-700">Premium Quality</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                                            Add to Project
                                        </button>
                                        <button className="w-full bg-gray-100 hover:bg-gray-200 py-3 rounded-lg font-semibold transition">
                                            Request Sample
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}