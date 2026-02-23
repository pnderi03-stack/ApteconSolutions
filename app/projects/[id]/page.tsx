'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, use } from 'react'

const projects = [
    {
        id: 1,
        title: "Modern Villa Residence",
        category: "Residential",
        location: "Nairobi, Kenya",
        year: "2024",
        client: "Private Client",
        area: "450 sqm",
        budget: "$500,000",
        duration: "12 months",
        description: "A stunning modern villa that seamlessly blends contemporary design with sustainable living. This luxury residence features open-plan living spaces, floor-to-ceiling windows, and extensive use of natural materials.",
        challenge: "The main challenge was to create a modern aesthetic while ensuring the home remained comfortable in Nairobi's climate and incorporated sustainable features without compromising on luxury.",
        solution: "We designed extensive overhangs for natural shading, incorporated passive cooling strategies, installed solar panels integrated into the roof design, and used locally-sourced materials to reduce environmental impact.",
        features: [
            "Solar panel integration with battery storage",
            "Rainwater harvesting system",
            "Natural ventilation throughout",
            "Smart home automation",
            "Infinity pool with water recycling",
            "Native landscaping requiring minimal irrigation",
            "Energy-efficient LED lighting",
            "High-performance insulation"
        ],
        images: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop"
        ],
        testimonial: {
            text: "Aptecon Solutions transformed our vision into reality. The attention to detail and commitment to sustainability exceeded our expectations. We now have a home that's not only beautiful but also kind to the environment.",
            author: "John & Mary Kamau",
            role: "Homeowners"
        }
    },
    {
        id: 2,
        title: "Corporate Headquarters",
        category: "Commercial",
        location: "Mombasa, Kenya",
        year: "2023",
        client: "Tech Innovations Ltd",
        area: "2,500 sqm",
        budget: "$2.5M",
        duration: "18 months",
        description: "A state-of-the-art office complex designed to foster innovation and collaboration. The building features modern workspaces, breakout areas, and amenities that support employee wellbeing and productivity.",
        challenge: "Creating a workspace that would attract and retain top talent while managing costs and meeting aggressive sustainability targets in a coastal environment.",
        solution: "We implemented a flexible floor plan allowing for future adaptability, used corrosion-resistant materials suitable for the coastal climate, maximized natural light to reduce energy costs, and created diverse work zones from quiet focus areas to collaborative spaces.",
        features: [
            "LEED Gold certification",
            "Open-plan collaborative workspaces",
            "Rooftop garden and breakout area",
            "Advanced HVAC with air quality monitoring",
            "Electric vehicle charging stations",
            "Bicycle storage and showers",
            "On-site gym and wellness center",
            "Flexible meeting rooms with latest technology"
        ],
        images: [
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=1200&h=800&fit=crop"
        ],
        testimonial: {
            text: "Our new headquarters has become a powerful tool for recruitment. Candidates are impressed before they even walk in the door. The design perfectly balances aesthetics with functionality.",
            author: "Sarah Chen",
            role: "CEO, Tech Innovations Ltd"
        }
    },
    {
        id: 3,
        title: "Eco-Friendly Home",
        category: "Residential",
        location: "Kisumu, Kenya",
        year: "2024",
        client: "Private Client",
        area: "320 sqm",
        budget: "$350,000",
        duration: "10 months",
        description: "An exemplary eco-friendly residence showcasing how sustainable design can be both beautiful and practical. This home achieves near-zero energy consumption through passive design and renewable energy.",
        challenge: "Achieving aggressive sustainability goals while staying within budget and creating a comfortable, modern living space.",
        solution: "Strategic orientation for maximum natural ventilation, extensive use of local and recycled materials, integration of renewable energy systems, and implementation of water conservation strategies.",
        features: [
            "Net-zero energy design",
            "Greywater recycling system",
            "Composting toilets",
            "Living green roof",
            "Passive solar heating",
            "Natural clay plaster walls",
            "Recycled timber flooring",
            "Organic vegetable garden"
        ],
        images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop"
        ],
        testimonial: {
            text: "Living in this home has changed our lifestyle completely. Our energy bills are virtually zero, and we feel good knowing we're minimizing our environmental impact without sacrificing comfort.",
            author: "Dr. James Otieno",
            role: "Homeowner"
        }
    }
]

export default function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
    const [selectedImage, setSelectedImage] = useState(0)

    // Unwrap params using React.use()
    const resolvedParams = use(params)
    const project = projects.find(p => p.id === parseInt(resolvedParams.id))

    if (!project) {
        return (
            <main className="min-h-screen pt-24 pb-16 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                    <p className="text-gray-600 mb-8">The project you're looking for doesn't exist.</p>
                    <Link href="/projects" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
                        Back to Projects
                    </Link>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen pt-24 pb-16">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <nav className="mb-6 text-sm">
                        <Link href="/" className="hover:underline">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/projects" className="hover:underline">Projects</Link>
                        <span className="mx-2">/</span>
                        <span>{project.title}</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
                    <div className="flex flex-wrap gap-4 text-lg">
                        <span className="bg-white/20 px-4 py-2 rounded-full">{project.category}</span>
                        <span className="bg-white/20 px-4 py-2 rounded-full">{project.location}</span>
                        <span className="bg-white/20 px-4 py-2 rounded-full">{project.year}</span>
                    </div>
                </div>
            </section>

            {/* Main Image Gallery */}
            <section className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-4">
                    <div className="relative h-[500px] rounded-xl overflow-hidden">
                        <Image
                            src={project.images[selectedImage]}
                            alt={`${project.title} - Image ${selectedImage + 1}`}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-4">
                    {project.images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={`relative h-24 rounded-lg overflow-hidden ${selectedImage === index ? 'ring-4 ring-blue-600' : ''
                                }`}
                        >
                            <Image
                                src={image}
                                alt={`${project.title} thumbnail ${index + 1}`}
                                fill
                                className="object-cover hover:scale-110 transition-transform"
                            />
                        </button>
                    ))}
                </div>
            </section>

            {/* Project Details */}
            <section className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-8">
                        {/* Overview */}
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
                            <p className="text-gray-700 text-lg leading-relaxed">{project.description}</p>
                        </div>

                        {/* Challenge */}
                        <div>
                            <h3 className="text-2xl font-bold mb-3">The Challenge</h3>
                            <p className="text-gray-700 leading-relaxed">{project.challenge}</p>
                        </div>

                        {/* Solution */}
                        <div>
                            <h3 className="text-2xl font-bold mb-3">Our Solution</h3>
                            <p className="text-gray-700 leading-relaxed">{project.solution}</p>
                        </div>

                        {/* Features */}
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Key Features</h3>
                            <div className="grid md:grid-cols-2 gap-3">
                                {project.features.map((feature, index) => (
                                    <div key={index} className="flex items-start">
                                        <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span className="text-gray-700">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Testimonial */}
                        {project.testimonial && (
                            <div className="bg-blue-50 p-8 rounded-xl">
                                <svg className="w-12 h-12 text-blue-600 mb-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                                <p className="text-gray-700 text-lg mb-4 italic">"{project.testimonial.text}"</p>
                                <div>
                                    <p className="font-bold text-gray-900">{project.testimonial.author}</p>
                                    <p className="text-gray-600">{project.testimonial.role}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Project Info Card */}
                        <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24">
                            <h3 className="text-xl font-bold mb-4">Project Information</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">Client</p>
                                    <p className="font-semibold">{project.client}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">Location</p>
                                    <p className="font-semibold">{project.location}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">Year Completed</p>
                                    <p className="font-semibold">{project.year}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">Total Area</p>
                                    <p className="font-semibold">{project.area}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">Budget</p>
                                    <p className="font-semibold">{project.budget}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">Duration</p>
                                    <p className="font-semibold">{project.duration}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">Category</p>
                                    <p className="font-semibold">{project.category}</p>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <Link
                                    href="/contact"
                                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-center font-semibold transition"
                                >
                                    Start Your Project
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* More Projects CTA */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">Explore More Projects</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Discover how we've helped other clients bring their architectural visions to life.
                    </p>
                    <Link
                        href="/projects"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
                    >
                        View All Projects
                    </Link>
                </div>
            </section>
        </main>
    )
}