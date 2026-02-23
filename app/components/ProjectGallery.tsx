'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ProjectGallery() {
    const [activeFilter, setActiveFilter] = useState('all')
    const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('grid')
    const [selectedProject, setSelectedProject] = useState<any>(null)

    const projects = [
        {
            id: 1,
            title: 'Modern Villa Residence',
            category: 'residential',
            location: 'Karen, Nairobi',
            year: 2025,
            area: '450 sqm',
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
            description: 'Contemporary luxury villa with sustainable features',
            images: [
                'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop'
            ],
            features: ['Solar Panels', 'Rainwater Harvesting', 'Smart Home', 'Green Roof']
        },
        {
            id: 2,
            title: 'Corporate Headquarters',
            category: 'commercial',
            location: 'Westlands, Nairobi',
            year: 2024,
            area: '2800 sqm',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
            description: 'LEED Gold certified office building',
            images: [
                'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop'
            ],
            features: ['LEED Gold', 'Energy Efficient', 'Rooftop Garden', 'EV Charging']
        },
        {
            id: 3,
            title: 'Eco-Friendly Home',
            category: 'sustainable',
            location: 'Runda, Nairobi',
            year: 2025,
            area: '320 sqm',
            image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
            description: 'Net-zero energy sustainable residence',
            images: [
                'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop'
            ],
            features: ['Net-Zero Energy', 'Recycled Materials', 'Passive Cooling', 'Vertical Garden']
        },
        {
            id: 4,
            title: 'Boutique Hotel',
            category: 'hospitality',
            location: 'Diani Beach',
            year: 2024,
            area: '1500 sqm',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
            description: 'Luxury beachfront hotel with 20 rooms',
            images: [
                'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop'
            ],
            features: ['Ocean View', 'Infinity Pool', 'Spa & Wellness', 'Eco-Tourism']
        },
        {
            id: 5,
            title: 'Mixed-Use Development',
            category: 'commercial',
            location: 'Kilimani, Nairobi',
            year: 2025,
            area: '5000 sqm',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
            description: 'Retail, offices and residential apartments',
            images: [
                'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=800&h=600&fit=crop'
            ],
            features: ['Mixed-Use', 'Public Plaza', 'Underground Parking', 'Transit-Oriented']
        },
        {
            id: 6,
            title: 'Contemporary Townhouse',
            category: 'residential',
            location: 'Lavington, Nairobi',
            year: 2024,
            area: '280 sqm',
            image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&h=600&fit=crop',
            description: 'Modern townhouse with minimalist design',
            images: [
                'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop',
                'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800&h=600&fit=crop'
            ],
            features: ['Minimalist Design', 'Open Floor Plan', 'Courtyard', 'Smart Lighting']
        }
    ]

    const filters = [
        { id: 'all', label: 'All Projects', count: projects.length },
        { id: 'residential', label: 'Residential', count: projects.filter(p => p.category === 'residential').length },
        { id: 'commercial', label: 'Commercial', count: projects.filter(p => p.category === 'commercial').length },
        { id: 'sustainable', label: 'Sustainable', count: projects.filter(p => p.category === 'sustainable').length },
        { id: 'hospitality', label: 'Hospitality', count: projects.filter(p => p.category === 'hospitality').length }
    ]

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter)

    return (
        <div className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Our Portfolio</h2>
                    <p className="text-xl text-gray-600">Explore our award-winning architectural projects</p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex flex-wrap gap-2">
                        {filters.map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`px-6 py-3 rounded-lg font-semibold transition ${activeFilter === filter.id
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white hover:bg-gray-100'
                                    }`}
                            >
                                {filter.label} ({filter.count})
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-3 rounded-lg transition ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'
                                }`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                        </button>
                        <button
                            onClick={() => setViewMode('masonry')}
                            className={`p-3 rounded-lg transition ${viewMode === 'masonry' ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'
                                }`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer group"
                            onClick={() => setSelectedProject(project)}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="relative h-64 overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-white text-sm">Click to view details →</p>
                                    </div>
                                </div>
                                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {project.year}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 mb-3">{project.description}</p>
                                <div className="flex items-center text-sm text-gray-500 mb-4">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {project.location} • {project.area}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {project.features.slice(0, 3).map((feature, i) => (
                                        <span key={i} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Project Detail Modal */}
                {selectedProject && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setSelectedProject(null)}>
                        <div className="bg-white rounded-2xl max-w-6xl w-full my-8" onClick={(e) => e.stopPropagation()}>
                            <div className="relative">
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>

                                {/* Image Gallery */}
                                <div className="grid md:grid-cols-3 gap-2 p-2">
                                    {selectedProject.images.map((img: string, i: number) => (
                                        <div key={i} className="relative h-64">
                                            <Image src={img} alt={`${selectedProject.title} ${i + 1}`} fill className="object-cover rounded-lg" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <h2 className="text-4xl font-bold mb-2">{selectedProject.title}</h2>
                                        <div className="flex items-center gap-4 text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                </svg>
                                                {selectedProject.location}
                                            </span>
                                            <span>•</span>
                                            <span>{selectedProject.year}</span>
                                            <span>•</span>
                                            <span>{selectedProject.area}</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-lg text-gray-700 mb-6">{selectedProject.description}</p>

                                <div className="mb-6">
                                    <h3 className="text-xl font-bold mb-3">Key Features</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {selectedProject.features.map((feature: string, i: number) => (
                                            <span key={i} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                                        Request Similar Design
                                    </button>
                                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 py-3 rounded-lg font-semibold transition">
                                        Download Brochure
                                    </button>
                                    <button className="px-6 bg-gray-100 hover:bg-gray-200 rounded-lg transition">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}