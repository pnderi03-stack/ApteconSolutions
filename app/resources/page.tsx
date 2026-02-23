'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Resources() {
    const [activeCategory, setActiveCategory] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')

    const resources = [
        {
            id: 1,
            title: 'Complete Guide to Sustainable Building in Kenya',
            description: 'Comprehensive 50-page guide covering green building practices, LEED certification, and eco-friendly materials.',
            category: 'guides',
            type: 'PDF',
            size: '8.5 MB',
            pages: 50,
            image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=300&fit=crop',
            downloads: 2847,
            featured: true
        },
        {
            id: 2,
            title: 'Architectural Standards & Building Codes 2026',
            description: 'Updated building codes, regulations, and architectural standards for Kenya.',
            category: 'standards',
            type: 'PDF',
            size: '12.3 MB',
            pages: 120,
            image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop',
            downloads: 1923,
            featured: true
        },
        {
            id: 3,
            title: 'Home Design Checklist',
            description: 'Essential checklist for planning your dream home - from concept to completion.',
            category: 'checklists',
            type: 'PDF',
            size: '2.1 MB',
            pages: 15,
            image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
            downloads: 5621,
            featured: false
        },
        {
            id: 4,
            title: 'Budget Planning Template for Construction',
            description: 'Excel template for detailed construction budget planning and tracking.',
            category: 'templates',
            type: 'XLSX',
            size: '0.8 MB',
            pages: null,
            image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
            downloads: 3456,
            featured: false
        },
        {
            id: 5,
            title: 'Modern Kitchen Design Trends 2026',
            description: 'Visual guide to contemporary kitchen designs with material recommendations.',
            category: 'inspiration',
            type: 'PDF',
            size: '15.7 MB',
            pages: 40,
            image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&h=300&fit=crop',
            downloads: 4123,
            featured: true
        },
        {
            id: 6,
            title: 'Smart Home Integration Guide',
            description: 'Complete guide to home automation, IoT devices, and smart building systems.',
            category: 'guides',
            type: 'PDF',
            size: '6.2 MB',
            pages: 35,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
            downloads: 2834,
            featured: false
        },
        {
            id: 7,
            title: 'Project Timeline Template',
            description: 'Gantt chart template for construction project management.',
            category: 'templates',
            type: 'XLSX',
            size: '1.2 MB',
            pages: null,
            image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=300&fit=crop',
            downloads: 2156,
            featured: false
        },
        {
            id: 8,
            title: 'Material Selection Guide',
            description: 'Compare flooring, roofing, and finishing materials with pros and cons.',
            category: 'guides',
            type: 'PDF',
            size: '10.4 MB',
            pages: 60,
            image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=400&h=300&fit=crop',
            downloads: 3721,
            featured: false
        },
        {
            id: 9,
            title: 'Site Analysis Checklist',
            description: 'Professional checklist for evaluating construction sites.',
            category: 'checklists',
            type: 'PDF',
            size: '1.8 MB',
            pages: 10,
            image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop',
            downloads: 1876,
            featured: false
        },
        {
            id: 10,
            title: 'Aptecon Portfolio 2026',
            description: 'Complete showcase of our recent projects with case studies.',
            category: 'portfolio',
            type: 'PDF',
            size: '45.2 MB',
            pages: 80,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop',
            downloads: 6234,
            featured: true
        }
    ]

    const categories = [
        { id: 'all', label: 'All Resources', icon: '📚' },
        { id: 'guides', label: 'Guides', icon: '📖' },
        { id: 'templates', label: 'Templates', icon: '📊' },
        { id: 'checklists', label: 'Checklists', icon: '✅' },
        { id: 'standards', label: 'Standards', icon: '📋' },
        { id: 'inspiration', label: 'Inspiration', icon: '💡' },
        { id: 'portfolio', label: 'Portfolio', icon: '🏆' }
    ]

    const filteredResources = resources.filter(resource => {
        const matchesCategory = activeCategory === 'all' || resource.category === activeCategory
        const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resource.description.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesCategory && matchesSearch
    })

    const handleDownload = (resource: any) => {
        // Simulate download
        alert(`Downloading: ${resource.title}\nSize: ${resource.size}\nFormat: ${resource.type}`)
    }

    return (
        <main className="min-h-screen pt-24 pb-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4">Resources & Downloads</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Free guides, templates, and resources to help you plan and execute your perfect project
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-8">
                    <div className="relative">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search resources..."
                            className="w-full px-6 py-4 pl-14 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                        <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`px-6 py-3 rounded-full font-semibold transition flex items-center gap-2 ${activeCategory === category.id
                                    ? 'bg-blue-600 text-white shadow-lg'
                                    : 'bg-white hover:bg-gray-100 text-gray-700'
                                }`}
                        >
                            <span className="text-xl">{category.icon}</span>
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Featured Resources */}
                {activeCategory === 'all' && (
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold mb-6">Featured Resources</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {resources.filter(r => r.featured).slice(0, 2).map(resource => (
                                <div key={resource.id} className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl overflow-hidden shadow-2xl">
                                    <div className="grid md:grid-cols-2">
                                        <div className="relative h-64 md:h-auto">
                                            <Image src={resource.image} alt={resource.title} fill className="object-cover" />
                                        </div>
                                        <div className="p-8 flex flex-col justify-center">
                                            <div className="inline-block bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold mb-4 w-fit">
                                                ⭐ FEATURED
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3">{resource.title}</h3>
                                            <p className="text-blue-100 mb-4">{resource.description}</p>
                                            <div className="flex items-center gap-4 text-sm mb-6">
                                                <span className="flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                                    </svg>
                                                    {resource.type}
                                                </span>
                                                <span>{resource.size}</span>
                                                {resource.pages && <span>{resource.pages} pages</span>}
                                            </div>
                                            <button
                                                onClick={() => handleDownload(resource)}
                                                className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-bold transition w-full"
                                            >
                                                Download Free
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* All Resources Grid */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-3xl font-bold">
                            {activeCategory === 'all' ? 'All Resources' : categories.find(c => c.id === activeCategory)?.label}
                        </h2>
                        <p className="text-gray-600">{filteredResources.length} resources found</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredResources.map(resource => (
                            <div key={resource.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={resource.image}
                                        alt={resource.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {resource.featured && (
                                        <div className="absolute top-4 right-4 bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-xs font-bold">
                                            ⭐ Featured
                                        </div>
                                    )}
                                    <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                                        {resource.type}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition">
                                        {resource.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{resource.description}</p>

                                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                                        <span className="flex items-center gap-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                            {resource.downloads.toLocaleString()} downloads
                                        </span>
                                        <span>•</span>
                                        <span>{resource.size}</span>
                                        {resource.pages && (
                                            <>
                                                <span>•</span>
                                                <span>{resource.pages} pages</span>
                                            </>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => handleDownload(resource)}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                        Download Free
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-12 mt-16 text-center">
                    <h2 className="text-4xl font-bold mb-4">Need Custom Resources?</h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        We can create custom guides, templates, and materials specific to your project needs
                    </p>
                    <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition">
                        Request Custom Resource
                    </button>
                </div>
            </div>
        </main>
    )
}