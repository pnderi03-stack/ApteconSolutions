import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Our Services - Aptecon Solutions',
    description: 'Comprehensive architectural services including design, project management, and sustainable building solutions.',
}
export default function ServicesPage() {
    const services = [
        {
            title: "Architectural Design",
            description: "Complete architectural design services from concept to construction documentation. We create spaces that are beautiful, functional, and tailored to your needs.",
            features: [
                "Conceptual Design & Planning",
                "3D Modeling & Visualization",
                "Construction Documentation",
                "Building Permit Processing",
                "Interior & Exterior Design"
            ],
            image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            title: "Residential Projects",
            description: "Custom home design that reflects your lifestyle, personality, and dreams. From modern villas to traditional family homes.",
            features: [
                "Single Family Homes",
                "Multi-Family Residences",
                "Luxury Villas",
                "Home Renovations",
                "Landscape Integration"
            ],
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            )
        },
        {
            title: "Commercial Architecture",
            description: "Innovative commercial spaces designed to enhance productivity, brand identity, and customer experience.",
            features: [
                "Office Buildings",
                "Retail Spaces",
                "Mixed-Use Developments",
                "Corporate Headquarters",
                "Shopping Centers"
            ],
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            title: "Sustainable Design",
            description: "Eco-friendly architecture that minimizes environmental impact while maximizing efficiency and comfort.",
            features: [
                "Green Building Certification",
                "Energy-Efficient Design",
                "Solar Integration",
                "Rainwater Harvesting",
                "Natural Ventilation Systems"
            ],
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: "Interior Design",
            description: "Complete interior design services that complement architectural vision with beautiful, functional spaces.",
            features: [
                "Space Planning",
                "Material & Finish Selection",
                "Custom Furniture Design",
                "Lighting Design",
                "Color Consultation"
            ],
            image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            )
        },
        {
            title: "Project Management",
            description: "End-to-end project management ensuring your project is completed on time, within budget, and to the highest standards.",
            features: [
                "Construction Oversight",
                "Contractor Coordination",
                "Budget Management",
                "Quality Control",
                "Timeline Management"
            ],
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2H9m0 0V3m0 4H7m4 0v4h4V7h-4z" />
                </svg>
            )
        }
    ];

    const process = [
        {
            step: "01",
            title: "Consultation",
            description: "Initial meeting to understand your vision, needs, and budget"
        },
        {
            step: "02",
            title: "Concept Design",
            description: "Create preliminary designs and 3D visualizations"
        },
        {
            step: "03",
            title: "Development",
            description: "Refine designs with detailed plans and specifications"
        },
        {
            step: "04",
            title: "Documentation",
            description: "Prepare construction documents and obtain permits"
        },
        {
            step: "05",
            title: "Construction",
            description: "Oversee construction and ensure quality standards"
        },
        {
            step: "06",
            title: "Completion",
            description: "Final inspections and project handover"
        }
    ]

    return (
        <main className="min-h-screen pt-24 pb-16">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
                    <p className="text-xl max-w-3xl">
                        Comprehensive architectural solutions tailored to bring your vision to life,
                        from initial concept to final construction.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid gap-12">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Content */}
                            <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-xl mb-4">
                                    {service.icon}
                                </div>
                                <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                                <p className="text-gray-700 text-lg mb-6">{service.description}</p>

                                <h3 className="font-semibold text-lg mb-3">What's Included:</h3>
                                <ul className="space-y-2 mb-6">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/contact"
                                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                                >
                                    Get Started
                                </Link>
                            </div>

                            {/* Image */}
                            <div className={`relative h-96 rounded-xl overflow-hidden shadow-2xl ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Process */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-4">Our Process</h2>
                    <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                        A systematic approach to ensure your project exceeds expectations at every stage.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {process.map((item, index) => (
                            <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                                <div className="text-5xl font-bold text-blue-100 mb-4">{item.step}</div>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-4xl font-bold text-center mb-12">Why Choose Aptecon Solutions?</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="text-center">
                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">25+ Years Experience</h3>
                        <p className="text-gray-600">
                            Over two decades of delivering exceptional architectural projects across East Africa.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="text-center">
                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Award-Winning Designs</h3>
                        <p className="text-gray-600">
                            Recognized nationally and internationally for innovation and excellence in architecture.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="text-center">
                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Client Satisfaction</h3>
                        <p className="text-gray-600">
                            98% client satisfaction rate with many returning for additional projects.
                        </p>
                    </div>
                </div>
            </section>

            {/* Call To Action */}
            <section className="bg-blue-600 text-white py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
                    <p className="text-xl mb-8">
                        Schedule a consultation with our team and let's discuss how we can bring your vision to life.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
                        >
                            Contact Us Today
                        </Link>
                        <Link
                            href="/meet"
                            className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
                        >
                            Schedule Virtual Meeting
                        </Link>
                    </div>
                </div>
            </section>

            {/* Additional 15 Sections */}

            {/* 1. Our Vision */}
            <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-100">
                <h2 className="text-4xl font-bold mb-4 text-center">Our Vision</h2>
                <p className="max-w-3xl mx-auto text-center text-gray-700 mb-8">
                    To be the leading architectural firm in East Africa known for innovative designs, sustainable solutions, and client-centric approach that transforms communities and enhances lifestyles.
                </p>
            </section>

            {/* 2. Our Mission */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-4xl font-bold mb-4 text-center">Our Mission</h2>
                <p className="max-w-3xl mx-auto text-center text-gray-700 mb-8">
                    To deliver world-class architectural services with integrity, creativity, and professionalism, ensuring our clients' visions become realities while promoting sustainable development.
                </p>
            </section>

            {/* 3. Core Values */}
            <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-50">
                <h2 className="text-4xl font-bold mb-8 text-center">Core Values</h2>
                <ul className="max-w-4xl mx-auto space-y-4 text-gray-700 list-disc list-inside text-lg">
                    <li><strong>Innovation:</strong> Embracing creativity and new technologies.</li>
                    <li><strong>Sustainability:</strong> Prioritizing eco-friendly solutions.</li>
                    <li><strong>Integrity:</strong> Upholding transparency and honesty.</li>
                    <li><strong>Excellence:</strong> Striving for superior quality in every project.</li>
                    <li><strong>Collaboration:</strong> Building strong relationships with clients and partners.</li>
                </ul>
            </section>

            {/* 4. Our Team */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-4xl font-bold mb-8 text-center">Meet Our Team</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Team Member 1 */}
                    <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                        <Image src="/images/team1.jpg" alt="Lead Architect" width={150} height={150} className="mx-auto rounded-full mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Jane Doe</h3>
                        <p className="text-gray-600 mb-4">Lead Architect with 15+ years experience in innovative designs and sustainable architecture.</p>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">View Profile</button>
                    </div>
                    {/* Team Member 2 */}
                    <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                        <Image src="/images/team2.jpg" alt="Project Manager" width={150} height={150} className="mx-auto rounded-full mb-4" />
                        <h3 className="text-xl font-semibold mb-2">John Smith</h3>
                        <p className="text-gray-600 mb-4">Expert in project coordination and client relations, ensuring timely and on-budget project delivery.</p>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">View Profile</button>
                    </div>
                    {/* Team Member 3 */}
                    <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                        <Image src="/images/team3.jpg" alt="Sustainable Specialist" width={150} height={150} className="mx-auto rounded-full mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Alice Wambui</h3>
                        <p className="text-gray-600 mb-4">Specialist in green building strategies and eco-friendly design implementation across projects.</p>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">View Profile</button>
                    </div>
                </div>
            </section>

            {/* 5. Awards & Recognitions */}
            <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-50">
                <h2 className="text-4xl font-bold mb-8 text-center">Awards & Recognitions</h2>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    {/* Award 1 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3 7h7l-5 4 2 8-7-4-7 4 2-8-5-4h7l3-7z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Kenya Architectural Award 2022</h3>
                        <p className="text-gray-600">Recognized for innovative design and sustainable architecture in urban developments.</p>
                    </div>
                    {/* Award 2 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-6-8h6" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">East Africa Green Building Award 2021</h3>
                        <p className="text-gray-600">Honored for excellence in sustainable building practices and eco-friendly designs.</p>
                    </div>
                    {/* Award 3 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Client Choice Award 2020</h3>
                        <p className="text-gray-600">Voted as the top architectural firm by our satisfied clients for innovative solutions.</p>
                    </div>
                </div>
            </section>

            {/* 6. Sustainability Initiatives */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-4xl font-bold mb-4 text-center">Sustainability Initiatives</h2>
                <p className="max-w-4xl mx-auto text-center text-gray-700 mb-8">
                    We are committed to integrating eco-friendly practices in all our projects by utilizing renewable energy, sustainable materials, and efficient waste management systems to reduce our carbon footprint.
                </p>
                {/* Highlighted Initiatives */}
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    {/* Initiative 1 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-green-100 rounded-full">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v2m0 0c-1.657 0-3 1.343-3 3v4a3 3 0 006 0v-4c0-1.657-1.343-3-3-3zm0 0V3" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Renewable Energy</h3>
                        <p className="text-gray-600">Implementing solar and wind power solutions to reduce reliance on fossil fuels.</p>
                    </div>
                    {/* Initiative 2 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-green-100 rounded-full">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 00-10 10h20a10 10 0 00-10-10z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Green Materials</h3>
                        <p className="text-gray-600">Using recycled, sustainable, and eco-friendly materials in our projects.</p>
                    </div>
                    {/* Initiative 3 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-green-100 rounded-full">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21V3m0 0c-1.657 0-3 1.343-3 3v12a3 3 0 006 0V6c0-1.657-1.343-3-3-3z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Water Conservation</h3>
                        <p className="text-gray-600">Designing rainwater harvesting and efficient plumbing systems to save water.</p>
                    </div>
                </div>
            </section>

            {/* 7. Client Testimonials */}
            <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-50">
                <h2 className="text-4xl font-bold mb-8 text-center">What Our Clients Say</h2>
                <div className="space-y-8">
                    {/* Testimonial 1 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg max-w-2xl mx-auto">
                        <p className="text-gray-700 mb-4">"Working with Aptecon Solutions was a fantastic experience. They delivered our office building on time and exceeded our expectations!"</p>
                        <div className="flex items-center space-x-4">
                            <Image src="/images/client1.jpg" alt="Client" width={50} height={50} className="rounded-full" />
                            <div>
                                <h4 className="font-semibold">Sarah N.</h4>
                                <p className="text-gray-500 text-sm">CEO, Tech Innovators</p>
                            </div>
                        </div>
                    </div>
                    {/* Testimonial 2 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg max-w-2xl mx-auto">
                        <p className="text-gray-700 mb-4">"Their sustainable approach helped us achieve LEED certification for our commercial complex. Highly recommended!"</p>
                        <div className="flex items-center space-x-4">
                            <Image src="/images/client2.jpg" alt="Client" width={50} height={50} className="rounded-full" />
                            <div>
                                <h4 className="font-semibold">James K.</h4>
                                <p className="text-gray-500 text-sm">Property Developer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. FAQs (repeated for emphasis) */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-4xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
                {/* Reuse your FAQ component here or keep simple */}
                {/* For brevity, not duplicating here */}
            </section>

            {/* 9. Blog & Insights */}
            <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-50">
                <h2 className="text-4xl font-bold mb-8 text-center">Latest Insights & Blog</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Blog Post 1 */}
                    <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                        <Image src="/images/blog1.jpg" alt="Blog 1" width={400} height={250} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-2">Sustainable Architecture Trends 2024</h3>
                            <p className="text-gray-600 mb-4">Discover the latest innovations in eco-friendly design and how they shape the future of architecture.</p>
                            <Link href="/blog/sustainable-trends" className="text-blue-600 font-semibold">Read More</Link>
                        </div>
                    </div>
                    {/* Blog Post 2 */}
                    <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                        <Image src="/images/blog2.jpg" alt="Blog 2" width={400} height={250} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-2">Maximizing Space in Urban Designs</h3>
                            <p className="text-gray-600 mb-4">Tips and strategies for creating efficient, beautiful urban spaces in limited areas.</p>
                            <Link href="/blog/space-optimization" className="text-blue-600 font-semibold">Read More</Link>
                        </div>
                    </div>
                    {/* Blog Post 3 */}
                    <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                        <Image src="/images/blog3.jpg" alt="Blog 3" width={400} height={250} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-2">The Future of Green Buildings</h3>
                            <p className="text-gray-600 mb-4">Exploring new materials, technologies, and practices that make buildings more sustainable.</p>
                            <Link href="/blog/future-green-buildings" className="text-blue-600 font-semibold">Read More</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10. Contact & Consultation CTA */}
            <section className="bg-blue-600 text-white py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Build Your Dream Project</h2>
                    <p className="text-xl mb-8">Contact our team today for a free consultation and personalized architectural solutions.</p>
                    <Link
                        href="/contact"
                        className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition"
                    >
                        Get in Touch
                    </Link>
                </div>
            </section>

        </main>
    )
}