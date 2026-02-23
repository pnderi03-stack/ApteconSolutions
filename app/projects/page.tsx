'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

// Sample project data
const projects = [
    {
        id: 1,
        title: "Modern Villa Residence",
        category: "Residential",
        location: "Nairobi, Kenya",
        year: "2024",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
        description: "Luxury modern villa with sustainable features"
    },
    {
        id: 2,
        title: "Corporate Headquarters",
        category: "Commercial",
        location: "Mombasa, Kenya",
        year: "2023",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
        description: "State-of-the-art office complex"
    },
    {
        id: 3,
        title: "Eco-Friendly Home",
        category: "Residential",
        location: "Kisumu, Kenya",
        year: "2024",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
        description: "Sustainable living at its finest"
    },
    {
        id: 4,
        title: "Shopping Complex",
        category: "Commercial",
        location: "Eldoret, Kenya",
        year: "2023",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
        description: "Modern retail space design"
    },
    {
        id: 5,
        title: "Luxury Apartments",
        category: "Residential",
        location: "Nairobi, Kenya",
        year: "2024",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
        description: "High-rise luxury living"
    },
    {
        id: 6,
        title: "Green Office Park",
        category: "Commercial",
        location: "Nakuru, Kenya",
        year: "2023",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
        description: "Eco-conscious workspace"
    },
    {
        id: 7,
        title: "Beach House",
        category: "Residential",
        location: "Diani, Kenya",
        year: "2024",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
        description: "Coastal contemporary design"
    },
    {
        id: 8,
        title: "Hotel Resort",
        category: "Hospitality",
        location: "Malindi, Kenya",
        year: "2023",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
        description: "5-star resort architecture"
    },
    {
        id: 9,
        title: "Community Center",
        category: "Public",
        location: "Nairobi, Kenya",
        year: "2024",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
        description: "Modern community hub"
    }
]

export default function ProjectsPage() {
    const [selectedCategory, setSelectedCategory] = useState('All')
    const categories = ['All', 'Residential', 'Commercial', 'Hospitality', 'Public']

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(project => project.category === selectedCategory)

    return (
        <main className="min-h-screen pt-24 pb-16">
            {/* Header */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
                    <p className="text-xl max-w-3xl">
                        Explore our portfolio of innovative architectural designs that blend functionality,
                        sustainability, and aesthetic excellence.
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="bg-white shadow-md sticky top-20 z-40">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex flex-wrap gap-4 justify-center">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full font-semibold transition ${selectedCategory === category
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                    <p className="text-center mt-4 text-gray-600">
                        Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                    </p>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                        >
                            {/* Project Image */}
                            <div className="relative h-64 overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {project.category}
                                </div>
                            </div>

                            {/* Project Info */}
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 mb-4">{project.description}</p>

                                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        {project.location}
                                    </span>
                                    <span>{project.year}</span>
                                </div>

                                <Link
                                    href={`/projects/${project.id}`}
                                    className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Have a Project in Mind?</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Let's bring your architectural vision to life. Contact us today for a consultation.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
                    >
                        Start Your Project
                    </Link>
                </div>
            </section>
        </main>
    )
}