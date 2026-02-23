'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function CaseStudies() {
    const [selectedFilter, setSelectedFilter] = useState('all')

    const caseStudies = [
        {
            id: 1,
            title: 'Karen Eco-Villa: Net-Zero Energy Living',
            client: 'The Kamau Family',
            category: 'residential',
            location: 'Karen, Nairobi',
            year: 2025,
            duration: '14 months',
            budget: 'KES 28M',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
            challenge: 'Design a luxury family home that produces all its own energy while maintaining aesthetic excellence',
            solution: 'Integrated 15kW solar system, passive cooling, rainwater harvesting, and smart home automation',
            results: [
                '100% energy self-sufficient',
                '40% water consumption reduction',
                'KES 45,000 monthly energy savings',
                'LEED Platinum certification'
            ],
            testimonial: 'Aptecon turned our dream of sustainable luxury into reality. Our home is beautiful and our energy bills are zero!',
            awards: ['Best Sustainable Residential Design 2025', 'LEED Platinum']
        },
        {
            id: 2,
            title: 'Nairobi Corporate Tower: LEED Gold Achievement',
            client: 'TechCorp International',
            category: 'commercial',
            location: 'Westlands, Nairobi',
            year: 2024,
            duration: '28 months',
            budget: 'KES 850M',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
            challenge: 'Create a 20-story modern office building that sets new standards for workplace wellness and sustainability',
            solution: 'Smart HVAC, daylight harvesting, green roof, EV charging, biophilic design elements',
            results: [
                '35% energy savings vs conventional',
                '800+ employees working comfortably',
                '25% increase in employee productivity',
                'LEED Gold certified'
            ],
            testimonial: 'This building has transformed how our employees experience work. The design is both beautiful and incredibly functional.',
            awards: ['Excellence in Commercial Architecture 2024', 'LEED Gold', 'Sustainable Building Award']
        },
        {
            id: 3,
            title: 'Coastal Eco-Resort: Harmony with Nature',
            client: 'Diani Paradise Group',
            category: 'hospitality',
            location: 'Diani Beach',
            year: 2024,
            duration: '22 months',
            budget: 'KES 320M',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
            challenge: 'Build a 50-room luxury resort that minimizes environmental impact while maximizing guest experience',
            solution: '100% solar power, natural ventilation, local materials, ocean-view design, zero-waste systems',
            results: [
                '100% renewable energy powered',
                '5-star guest satisfaction rating',
                '60% operational cost reduction',
                'Zero carbon emissions'
            ],
            testimonial: 'Guests love the eco-conscious design. We are booked solid and winning sustainability awards!',
            awards: ['Best Eco-Tourism Project 2024', 'Sustainable Hospitality Award']
        },
        {
            id: 4,
            title: 'Kisumu Housing: Affordable Sustainable Living',
            client: 'Kenya Housing Corporation',
            category: 'residential',
            location: 'Kisumu',
            year: 2023,
            duration: '18 months',
            budget: 'KES 180M',
            image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
            challenge: 'Deliver 200 affordable homes without compromising quality or sustainability',
            solution: 'Modular construction, local materials, community solar, rainwater systems',
            results: [
                '200 families housed',
                '80% local materials used',
                '30% below market pricing',
                'Community transformed'
            ],
            testimonial: 'Quality housing at prices families can afford. Aptecon made home ownership possible for our community.',
            awards: ['Social Impact Award 2023', 'Affordable Housing Excellence']
        },
        {
            id: 5,
            title: 'Tech Innovation Hub: Collaborative Workspace',
            client: 'Innovation Valley',
            category: 'commercial',
            location: 'Westlands, Nairobi',
            year: 2025,
            duration: '16 months',
            budget: 'KES 95M',
            image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop',
            challenge: 'Design a flexible workspace for 300+ tech workers encouraging collaboration and innovation',
            solution: 'Open floor plans, breakout zones, standing desks, biophilic elements, maker spaces',
            results: [
                '300+ members actively using space',
                '40 startups incubated',
                '95% occupancy rate',
                'Innovation hub of East Africa'
            ],
            testimonial: 'The space inspires creativity daily. Best workspace design in Nairobi!',
            awards: ['Workspace Design of the Year 2025']
        },
        {
            id: 6,
            title: 'Heritage Museum: Preserving Culture',
            client: 'National Museums of Kenya',
            category: 'institutional',
            location: 'Nairobi',
            year: 2024,
            duration: '24 months',
            budget: 'KES 450M',
            image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop',
            challenge: 'Blend contemporary architecture with cultural heritage preservation',
            solution: 'Traditional motifs in modern materials, climate-controlled galleries, accessible design',
            results: [
                '50,000+ annual visitors',
                'Cultural heritage preserved',
                'Educational impact on youth',
                'Tourist attraction boost'
            ],
            testimonial: 'A masterpiece that honors our past while embracing the future.',
            awards: ['Cultural Architecture Award 2024', 'Design Excellence']
        }
    ]

    const filters = [
        { id: 'all', label: 'All Projects' },
        { id: 'residential', label: 'Residential' },
        { id: 'commercial', label: 'Commercial' },
        { id: 'hospitality', label: 'Hospitality' },
        { id: 'institutional', label: 'Institutional' }
    ]

    const filteredStudies = selectedFilter === 'all'
        ? caseStudies
        : caseStudies.filter(study => study.category === selectedFilter)

    return (
        <main className="min-h-screen pt-24 pb-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4">Case Studies</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Real projects, real results. See how we transform challenges into architectural excellence
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {filters.map(filter => (
                        <button
                            key={filter.id}
                            onClick={() => setSelectedFilter(filter.id)}
                            className={`px-6 py-3 rounded-full font-semibold transition ${selectedFilter === filter.id
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white hover:bg-gray-100 text-gray-700'
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Case Studies */}
                <div className="space-y-12">
                    {filteredStudies.map((study, index) => (
                        <div key={study.id} className="bg-white rounded-2xl overflow-hidden shadow-xl">
                            <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                                <div className={`relative h-96 md:h-auto ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                                    <Image src={study.image} alt={study.title} fill className="object-cover" />
                                    <div className="absolute top-6 left-6 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm">
                                        {study.category.toUpperCase()}
                                    </div>
                                </div>

                                <div className="p-8 md:p-12 flex flex-col justify-center">
                                    <div className="mb-6">
                                        <h2 className="text-3xl font-bold mb-3">{study.title}</h2>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                {study.client}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                </svg>
                                                {study.location}
                                            </span>
                                            <span>📅 {study.year}</span>
                                            <span>⏱️ {study.duration}</span>
                                            <span>💰 {study.budget}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-4 mb-6">
                                        <div>
                                            <h3 className="font-bold text-lg mb-2 text-red-600">Challenge</h3>
                                            <p className="text-gray-700">{study.challenge}</p>
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-lg mb-2 text-green-600">Solution</h3>
                                            <p className="text-gray-700">{study.solution}</p>
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-lg mb-2 text-blue-600">Results</h3>
                                            <ul className="space-y-2">
                                                {study.results.map((result, idx) => (
                                                    <li key={idx} className="flex items-start gap-2">
                                                        <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        <span className="text-gray-700">{result}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {study.awards.length > 0 && (
                                        <div className="mb-6">
                                            <h3 className="font-bold text-sm mb-2">Awards & Recognition</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {study.awards.map((award, idx) => (
                                                    <span key={idx} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
                                                        🏆 {award}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-blue-600 mb-6">
                                        <p className="text-gray-700 italic">"{study.testimonial}"</p>
                                        <p className="text-sm text-gray-500 mt-2">— {study.client}</p>
                                    </div>

                                    <div className="flex gap-4">
                                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                                            View Full Case Study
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
                    ))}
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-12 mt-16 text-center">
                    <h2 className="text-4xl font-bold mb-4">Ready to Create Your Success Story?</h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Let's discuss how we can transform your vision into an award-winning reality
                    </p>
                    <Link href="/contact" className="inline-block bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition">
                        Start Your Project
                    </Link>
                </div>
            </div>
        </main>
    )
}