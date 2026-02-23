'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function TestimonialsCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)

    const testimonials = [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'Homeowner',
            image: 'https://i.pravatar.cc/150?img=1',
            rating: 5,
            text: 'Aptecon Solutions transformed our vision into reality. The attention to detail and commitment to sustainability exceeded our expectations. Our eco-friendly home is not just beautiful, but also saves us 40% on energy costs!',
            project: 'Eco-Friendly Villa',
            location: 'Karen, Nairobi'
        },
        {
            id: 2,
            name: 'David Mwangi',
            role: 'CEO, Tech Innovations Ltd',
            image: 'https://i.pravatar.cc/150?img=12',
            rating: 5,
            text: 'Our new corporate headquarters is a masterpiece. The team handled everything from design to permits seamlessly. The LEED Gold certification was achieved ahead of schedule. Highly professional!',
            project: 'Corporate Headquarters',
            location: 'Westlands, Nairobi'
        },
        {
            id: 3,
            name: 'Maria Santos',
            role: 'Hotel Owner',
            image: 'https://i.pravatar.cc/150?img=5',
            rating: 5,
            text: 'The boutique hotel design captures the essence of coastal luxury perfectly. Guest feedback has been phenomenal. The architecture seamlessly blends with the natural environment. Worth every penny!',
            project: 'Boutique Beach Hotel',
            location: 'Diani Beach'
        },
        {
            id: 4,
            name: 'James Kimani',
            role: 'Real Estate Developer',
            image: 'https://i.pravatar.cc/150?img=13',
            rating: 5,
            text: 'Working with Aptecon on our mixed-use development was exceptional. Their innovative approach to maximizing space while maintaining aesthetics is unmatched. The project came in on time and within budget.',
            project: 'Urban Plaza Development',
            location: 'Kilimani, Nairobi'
        },
        {
            id: 5,
            name: 'Amina Hassan',
            role: 'Architect',
            image: 'https://i.pravatar.cc/150?img=9',
            rating: 5,
            text: 'As a fellow architect, I appreciate their meticulous approach and creative problem-solving. They designed my personal residence, and the result is stunning. Modern, functional, and timeless!',
            project: 'Contemporary Townhouse',
            location: 'Lavington, Nairobi'
        }
    ]

    useEffect(() => {
        if (!isAutoPlaying) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [isAutoPlaying, testimonials.length])

    const goToSlide = (index: number) => {
        setCurrentIndex(index)
        setIsAutoPlaying(false)
    }

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
        setIsAutoPlaying(false)
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
        setIsAutoPlaying(false)
    }

    return (
        <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
                    <p className="text-xl text-gray-600">Real stories from real people who trusted us with their dreams</p>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Main Testimonial */}
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <div className="grid md:grid-cols-3">
                            {/* Client Info */}
                            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 flex flex-col justify-center items-center text-center">
                                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white mb-4">
                                    <Image
                                        src={testimonials[currentIndex].image}
                                        alt={testimonials[currentIndex].name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold mb-1">{testimonials[currentIndex].name}</h3>
                                <p className="text-blue-100 mb-4">{testimonials[currentIndex].role}</p>

                                {/* Rating */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>

                                <div className="text-sm">
                                    <p className="font-semibold">{testimonials[currentIndex].project}</p>
                                    <p className="text-blue-100">{testimonials[currentIndex].location}</p>
                                </div>
                            </div>

                            {/* Testimonial Content */}
                            <div className="md:col-span-2 p-8 flex flex-col justify-center">
                                <svg className="w-12 h-12 text-blue-600 mb-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                                <p className="text-xl text-gray-700 leading-relaxed mb-6 italic">
                                    "{testimonials[currentIndex].text}"
                                </p>

                                <div className="flex items-center gap-2">
                                    <div className="flex-1 bg-blue-100 h-1 rounded-full overflow-hidden">
                                        <div className="bg-blue-600 h-full rounded-full" style={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}></div>
                                    </div>
                                    <span className="text-sm text-gray-500">{currentIndex + 1}/{testimonials.length}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-100 p-3 rounded-full shadow-lg transition"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-100 p-3 rounded-full shadow-lg transition"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition ${index === currentIndex ? 'bg-blue-600 w-8' : 'bg-blue-200'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto">
                    <div className="bg-white p-6 rounded-xl text-center shadow-lg">
                        <p className="text-4xl font-bold text-blue-600 mb-2">98%</p>
                        <p className="text-gray-600">Client Satisfaction</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl text-center shadow-lg">
                        <p className="text-4xl font-bold text-blue-600 mb-2">500+</p>
                        <p className="text-gray-600">Projects Completed</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl text-center shadow-lg">
                        <p className="text-4xl font-bold text-blue-600 mb-2">50+</p>
                        <p className="text-gray-600">Awards Won</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl text-center shadow-lg">
                        <p className="text-4xl font-bold text-blue-600 mb-2">25</p>
                        <p className="text-gray-600">Years Experience</p>
                    </div>
                </div>
            </div>
        </section>
    )
}