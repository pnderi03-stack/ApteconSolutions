'use client'

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const heroSlides = [
    {
      title: "Designing Tomorrow's Spaces Today",
      subtitle: "Award-winning architecture that transforms visions into reality",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop",
      cta: "Explore Projects",
      link: "/projects"
    },
    {
      title: "Sustainable Architecture for a Better Future",
      subtitle: "Green building solutions that respect our environment",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop",
      cta: "Our Approach",
      link: "/services"
    },
    {
      title: "8 Years of Architectural Excellence",
      subtitle: "Trusted by clients across East Africa",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop",
      cta: "About Us",
      link: "/about"
    }
  ];

  const testimonials = [
    {
      text: "Aptecon Solutions transformed our vision into a stunning reality. Their attention to detail and commitment to sustainability exceeded all our expectations.",
      author: "Sarah Kimani",
      role: "CEO, Tech Innovations Ltd",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop"
    },
    {
      text: "Working with Aptecon was an absolute pleasure. They delivered our dream home on time and within budget. The design is both beautiful and functional.",
      author: "James Ochieng",
      role: "Homeowner",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop"
    },
    {
      text: "The team's expertise in sustainable architecture helped us achieve LEED certification. Our new office building is not just eco-friendly but also inspiring.",
      author: "Mary Wanjiru",
      role: "Facilities Manager, Green Corp",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop"
    },
    {
      text: "Aptecon's innovative approach to design and their professionalism throughout the project made all the difference. Highly recommended!",
      author: "David Mutua",
      role: "Restaurant Owner",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop"
    }
  ];

  // Auto-advance hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <main>
      {/* Hero Section with Slider */}
      <section className="relative h-screen">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-20 h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 text-white">
                <div className={`transition-all duration-700 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}>
                  <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 max-w-2xl">
                    {slide.subtitle}
                  </p>
                  <div className="flex gap-4">
                    <Link
                      href={slide.link}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
                    >
                      {slide.cta}
                    </Link>
                    <Link
                      href="/contact"
                      className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold transition"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                }`}
            />
          ))}
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Awards Won</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">25</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Residential Design</h3>
              <p className="text-gray-600 mb-6">
                Creating dream homes that reflect your lifestyle and values while maximizing comfort and functionality.
              </p>
              <Link href="/services" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                Learn More
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Commercial Projects</h3>
              <p className="text-gray-600 mb-6">
                Innovative office spaces and commercial buildings designed to enhance productivity and brand identity.
              </p>
              <Link href="/services" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                Learn More
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Sustainable Architecture</h3>
              <p className="text-gray-600 mb-6">
                Eco-friendly designs that minimize environmental impact while reducing operational costs.
              </p>
              <Link href="/services" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                Learn More
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Showcasing our recent architectural achievements
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((id) => (
              <Link
                key={id}
                href={`/projects/${id}`}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={`https://images.unsplash.com/photo-${id === 1 ? '1600596542815-ffad4c1539a9' :
                      id === 2 ? '1486406146926-c627a92ad1ab' :
                        '1600585154340-be6161a56a0c'
                      }?w=800&h=600&fit=crop`}
                    alt={`Project ${id}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition">
                    {id === 1 ? 'Modern Villa Residence' : id === 2 ? 'Corporate Headquarters' : 'Eco-Friendly Home'}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {id === 1 ? 'Nairobi, Kenya' : id === 2 ? 'Mombasa, Kenya' : 'Kisumu, Kenya'}
                  </p>
                  <span className="text-blue-600 font-semibold flex items-center">
                    View Project
                    <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>
      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Design Process</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that delivers exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", icon: "💬", desc: "Understanding your vision, needs, and budget through detailed discussions" },
              { step: "02", title: "Concept Design", icon: "✏️", desc: "Creating initial designs and 3D visualizations for your review" },
              { step: "03", title: "Development", icon: "🏗️", desc: "Refining designs, coordinating with engineers, and preparing construction documents" },
              { step: "04", title: "Construction", icon: "🔨", desc: "Overseeing construction, ensuring quality, and managing timelines" }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-xl transition transform hover:-translate-y-2">
                  <div className="text-6xl mb-4">{item.icon}</div>
                  <div className="text-blue-600 font-bold text-sm mb-2">STEP {item.step}</div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-blue-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Innovation */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Cutting-Edge Technology</h2>
              <p className="text-xl text-gray-300 mb-8">
                We leverage the latest architectural technology to bring your vision to life with precision and creativity.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">BIM Technology</h3>
                    <p className="text-gray-400">Building Information Modeling for precise coordination and clash detection</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Virtual Reality</h3>
                    <p className="text-gray-400">Immersive VR walkthroughs to experience your space before construction</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">3D Rendering</h3>
                    <p className="text-gray-400">Photorealistic visualizations that showcase every detail of your project</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop"
                alt="Technology"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Commitment */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-green-600 text-white px-6 py-2 rounded-full mb-6">
              <span className="font-bold">🌿 Sustainability First</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Building a Greener Future</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every project we design incorporates sustainable principles that reduce environmental impact and operational costs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">☀️</div>
              <h3 className="text-2xl font-bold mb-3">Solar Integration</h3>
              <p className="text-gray-600 mb-4">Photovoltaic systems and solar water heating reduce energy costs by up to 60%</p>
              <div className="text-green-600 font-bold">60% Energy Savings</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">💧</div>
              <h3 className="text-2xl font-bold mb-3">Water Conservation</h3>
              <p className="text-gray-600 mb-4">Rainwater harvesting and greywater recycling systems for sustainable water use</p>
              <div className="text-green-600 font-bold">40% Water Savings</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold mb-3">Green Materials</h3>
              <p className="text-gray-600 mb-4">Locally sourced, recycled, and low-VOC materials for healthier spaces</p>
              <div className="text-green-600 font-bold">25% Carbon Reduction</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">LEED Certified Expertise</h3>
                <p className="text-green-100 mb-6">
                  Our team includes LEED Accredited Professionals who can guide your project to green building certification
                </p>
                <Link href="/services" className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg font-bold hover:bg-green-50 transition">
                  Learn About Green Building
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                  <div className="text-4xl font-bold mb-2">5</div>
                  <div className="text-sm text-green-100">LEED Projects</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                  <div className="text-4xl font-bold mb-2">3</div>
                  <div className="text-sm text-green-100">LEED APs</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                  <div className="text-4xl font-bold mb-2">8</div>
                  <div className="text-sm text-green-100">EDGE Certified</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                  <div className="text-4xl font-bold mb-2">50%</div>
                  <div className="text-sm text-green-100">Avg. Savings</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Expert Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Talented architects, engineers, and designers dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: "Architect James Wahome", role: "Founder & Principal Architect", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
              { name: "Sarah Njeri", role: "Senior Architect", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
              { name: "David Kamau", role: "Sustainability Specialist", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" },
              { name: "Mary Wanjiku", role: "Interior Designer", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" }
            ].map((member, index) => (
              <div key={index} className="group">
                <div className="relative h-80 rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/about" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold transition">
              Meet the Full Team
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Tools Preview */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Interactive Design Tools</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Explore our suite of tools to visualize and plan your project
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/dashboard" className="group bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition">
              <div className="text-5xl mb-4">🧮</div>
              <h3 className="text-2xl font-bold mb-3">Cost Calculator</h3>
              <p className="text-blue-100 mb-4">Get instant estimates for your construction project</p>
              <span className="text-blue-300 font-semibold group-hover:text-white flex items-center">
                Try Calculator
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link href="/dashboard" className="group bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition">
              <div className="text-5xl mb-4">📐</div>
              <h3 className="text-2xl font-bold mb-3">Floor Plan Designer</h3>
              <p className="text-blue-100 mb-4">Design and visualize your space layout</p>
              <span className="text-blue-300 font-semibold group-hover:text-white flex items-center">
                Start Designing
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link href="/dashboard" className="group bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold mb-3">Material Selector</h3>
              <p className="text-blue-100 mb-4">Browse and select materials for your project</p>
              <span className="text-blue-300 font-semibold group-hover:text-white flex items-center">
                Explore Materials
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Awards & Recognition</h2>
            <p className="text-xl text-gray-600">
              Recognized for excellence in architectural design and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { year: "2025", award: "Architecture Excellence Award", org: "Kenya Institute of Architects" },
              { year: "2024", award: "Green Building Award", org: "East Africa Sustainability Forum" },
              { year: "2024", award: "Best Residential Project", org: "African Property Awards" },
              { year: "2023", award: "Innovation in Design", org: "Architizer A+ Awards" }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition text-center">
                <div className="text-4xl mb-4">🏆</div>
                <div className="text-blue-600 font-bold mb-2">{item.year}</div>
                <h3 className="font-bold mb-2">{item.award}</h3>
                <p className="text-sm text-gray-600">{item.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Sectors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Delivering architectural excellence across diverse sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: "🏠", name: "Residential", count: "250+ Projects" },
              { icon: "🏢", name: "Commercial", count: "120+ Projects" },
              { icon: "🏨", name: "Hospitality", count: "45+ Projects" },
              { icon: "🏫", name: "Education", count: "35+ Projects" },
              { icon: "🏥", name: "Healthcare", count: "25+ Projects" },
              { icon: "🏭", name: "Industrial", count: "25+ Projects" }
            ].map((sector, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl text-center hover:shadow-lg transition transform hover:-translate-y-1">
                <div className="text-4xl mb-3">{sector.icon}</div>
                <h3 className="font-bold mb-1">{sector.name}</h3>
                <p className="text-sm text-gray-600">{sector.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Insights</h2>
              <p className="text-xl text-gray-600">
                Architectural trends, tips, and project stories
              </p>
            </div>
            <Link href="/blog" className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold transition">
              View All Articles
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "5 Trends Shaping Modern Architecture in 2026", category: "Trends", date: "Feb 10, 2026", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop" },
              { title: "How to Maximize Natural Light in Your Home", category: "Design Tips", date: "Feb 8, 2026", image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop" },
              { title: "The ROI of Sustainable Building Features", category: "Sustainability", date: "Feb 5, 2026", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop" }
            ].map((post, index) => (
              <article key={index} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition">{post.title}</h3>
                  <Link href="/blog" className="text-blue-600 font-semibold flex items-center">
                    Read More
                    <svg className="w-5 h-5 ml-1 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link href="/blog" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold transition">
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="space-y-4">
            {[
              { q: "How much does architectural design cost?", a: "Our fees typically range from 8-15% of construction cost, depending on project complexity. We offer free initial consultations to discuss your specific needs and provide a detailed quote." },
              { q: "How long does the design process take?", a: "Design timelines vary by project size. Residential projects typically take 2-4 months, while larger commercial projects may take 6-12 months from concept to construction documents." },
              { q: "Do you handle construction permits and approvals?", a: "Yes! We manage all permit applications, county approvals, NEMA submissions, and regulatory compliance. This typically takes 4-12 weeks depending on project type." },
              { q: "Can you work with my existing contractor?", a: "Absolutely! We collaborate with your chosen contractor or can recommend vetted professionals from our network. We coordinate all consultants for seamless project delivery." },
              { q: "What sustainable features do you recommend?", a: "We incorporate solar panels, rainwater harvesting, natural ventilation, energy-efficient systems, and locally-sourced materials. These typically provide 30-50% savings on operational costs." }
            ].map((faq, index) => (
              <details key={index} className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition">
                <summary className="flex justify-between items-center cursor-pointer font-bold text-lg">
                  {faq.q}
                  <svg className="w-6 h-6 text-blue-600 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Link href="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold transition">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Location & Coverage */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Serving East Africa</h2>
              <p className="text-xl text-blue-100 mb-8">
                With offices in Nairobi, Mombasa, and Kisumu, we're strategically positioned to serve clients across Kenya and the region
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📍</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Nairobi Headquarters</h3>
                    <p className="text-blue-200">Westlands, Ring Road Parklands</p>
                    <p className="text-sm text-blue-300">+254 700 123 456</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📍</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Mombasa Office</h3>
                    <p className="text-blue-200">Nyali, Links Road</p>
                    <p className="text-sm text-blue-300">+254 711 234 567</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📍</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Kisumu Office</h3>
                    <p className="text-blue-200">Milimani, Oginga Odinga Road</p>
                    <p className="text-sm text-blue-300">+254 722 345 678</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Countries We Serve</h3>
              <div className="grid grid-cols-2 gap-4">
                {["🇰🇪 Kenya", "🇺🇬 Uganda", "🇹🇿 Tanzania", "🇷🇼 Rwanda"].map((country, index) => (
                  <div key={index} className="bg-white/10 p-4 rounded-lg text-center font-semibold">
                    {country}
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-blue-200 mb-4">Projects delivered across East Africa</p>
                <div className="text-4xl font-bold">500+ Projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-5xl mb-6">📬</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Stay Inspired</h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter for architectural insights, design trends, and project updates
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button type="submit" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-blue-50 transition">
              Subscribe
            </button>
          </form>

          <p className="text-sm text-blue-200 mt-4">
            Join 10,000+ subscribers. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Partnership & Affiliations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted Partners & Affiliations</h2>
            <p className="text-gray-600">Working with industry-leading organizations</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((_, index) => (
              <div key={index} className="bg-white p-6 rounded-lg flex items-center justify-center h-24 grayscale hover:grayscale-0 transition">
                <p className="text-gray-400 font-semibold">Partner Logo</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-gray-600 font-semibold">Years Experience</p>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">100+</div>
              <p className="text-gray-600 font-semibold">Team Members</p>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">300+</div>
              <p className="text-gray-600 font-semibold">Happy Clients</p>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">4</div>
              <p className="text-gray-600 font-semibold">Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl text-gray-300 mb-8">
            We're always looking for talented architects, designers, and engineers to join our growing team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/careers" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition">
              View Open Positions
            </Link>
            <Link href="/about" className="bg-blue-700 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-800 transition">
              About Our Culture
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-10">
            Transform your architectural vision into reality with Kenya's premier design firm
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-blue-600 px-10 py-5 rounded-xl text-lg font-bold hover:bg-gray-100 transition transform hover:scale-105 shadow-2xl">
              Start Your Project
            </Link>
            <Link href="/projects" className="bg-blue-700 border-2 border-white text-white px-10 py-5 rounded-xl text-lg font-bold hover:bg-blue-800 transition transform hover:scale-105">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
      {/* Project Showcase Slider */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Featured Work</h2>
            <p className="text-xl text-blue-200">
              Iconic projects that define our architectural excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Vista Residence", type: "Luxury Residential", location: "Karen, Nairobi", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop", highlight: "LEED Gold" },
              { name: "Skyline Tower", type: "Commercial Office", location: "Westlands, Nairobi", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop", highlight: "15 Floors" },
              { name: "Diani Resort", type: "Boutique Hotel", location: "Diani Beach", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop", highlight: "60 Rooms" }
            ].map((project, index) => (
              <div key={index} className="group relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold inline-block mb-3">
                    {project.highlight}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
                  <p className="text-blue-200 text-sm mb-1">{project.type}</p>
                  <p className="text-blue-300 text-sm flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {project.location}
                  </p>
                </div>
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">Real results from real clients</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-10 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop"
                    alt="Client"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Peter Mwangi</h3>
                  <p className="text-gray-600">Homeowner, Runda</p>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic leading-relaxed mb-4">
                  "Aptecon transformed our half-acre plot into a stunning modern home that perfectly suits our family's needs. Their attention to detail and sustainable design approach resulted in a 45% reduction in our energy costs!"
                </p>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">45%</div>
                    <div className="text-xs text-gray-600">Energy Savings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">6mo</div>
                    <div className="text-xs text-gray-600">Completion Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">100%</div>
                    <div className="text-xs text-gray-600">On Budget</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-10 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop"
                    alt="Client"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Grace Akinyi</h3>
                  <p className="text-gray-600">CEO, TechHub Africa</p>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic leading-relaxed mb-4">
                  "Our new headquarters reflects our brand perfectly. The open-plan design and collaborative spaces have boosted team productivity by 30%. Aptecon delivered beyond our expectations!"
                </p>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">30%</div>
                    <div className="text-xs text-gray-600">Productivity ↑</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">LEED</div>
                    <div className="text-xs text-gray-600">Gold Certified</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">200+</div>
                    <div className="text-xs text-gray-600">Employees</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Design Philosophy</h2>
              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                We believe great architecture balances beauty, functionality, sustainability, and cultural context. Every project is a unique opportunity to create spaces that enhance lives.
              </p>

              <div className="space-y-6">
                {[
                  { title: "People-Centered", desc: "Designs that prioritize human experience, comfort, and well-being" },
                  { title: "Contextual", desc: "Responding to site, climate, culture, and community" },
                  { title: "Sustainable", desc: "Minimizing environmental impact while maximizing efficiency" },
                  { title: "Timeless", desc: "Creating enduring beauty that transcends trends" }
                ].map((principle, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{principle.title}</h3>
                      <p className="text-purple-100 text-sm">{principle.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <blockquote className="text-2xl font-light italic mb-6 leading-relaxed">
                  "Architecture should speak of its time and place, but yearn for timelessness."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-4 border-white">
                    <Image
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop"
                      alt="Architect James Wahome"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Architect James Wahome</p>
                    <p className="text-purple-200 text-sm">Founder & Principal Architect</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Transformations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Transformation Gallery</h2>
            <p className="text-xl text-gray-600">See the power of great design</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="relative h-64">
                  <Image
                    src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=400&fit=crop"
                    alt="Before"
                    fill
                    className="object-cover grayscale"
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    BEFORE
                  </div>
                </div>
                <div className="relative h-64">
                  <Image
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=400&fit=crop"
                    alt="After"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    AFTER
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Karen Residence Renovation</h3>
                <p className="text-gray-600 text-sm mb-4">Complete modernization with sustainable features</p>
                <div className="flex gap-4 text-sm">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">+40% Space</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">-50% Energy</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="relative h-64">
                  <Image
                    src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=400&h=400&fit=crop"
                    alt="Before"
                    fill
                    className="object-cover grayscale"
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    BEFORE
                  </div>
                </div>
                <div className="relative h-64">
                  <Image
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h-400&fit=crop"
                    alt="After"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    AFTER
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Office Space Redesign</h3>
                <p className="text-gray-600 text-sm mb-4">Transformed into a modern collaborative workspace</p>
                <div className="flex gap-4 text-sm">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">+35% Efficiency</span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">Modern Design</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Showcase */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience Our Work</h2>
            <p className="text-xl text-gray-400">Virtual tours and project walkthroughs</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative h-80 bg-gray-800 rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
                alt="Video thumbnail"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold">Vista Residence Virtual Tour</h3>
                <p className="text-sm text-gray-300">3:45 minutes</p>
              </div>
            </div>

            <div className="relative h-80 bg-gray-800 rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
                alt="Video thumbnail"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold">Skyline Tower Construction</h3>
                <p className="text-sm text-gray-300">5:20 minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">8 years of architectural excellence</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>

            {[
              { year: "2018", title: "Foundation", desc: "Aptecon Solutions founded by Architect James Wahome", icon: "🎯" },
              { year: "2019", title: "First Major Project", desc: "Completed our first commercial building in Westlands", icon: "🏢" },
              { year: "2020", title: "Team Expansion", desc: "Grew to 25+ professionals across all disciplines", icon: "👥" },
              { year: "2021", title: "Sustainability Focus", desc: "Achieved our first LEED Gold certification", icon: "🌿" },
              { year: "2023", title: "Regional Growth", desc: "Opened offices in Mombasa and Kisumu", icon: "📍" },
              { year: "2024", title: "Innovation Award", desc: "Recognized for architectural excellence", icon: "🏆" },
              { year: "2025", title: "500th Project", desc: "Milestone achievement across East Africa", icon: "🎉" },
              { year: "2026", title: "Future Forward", desc: "Leading Kenya's architectural transformation", icon: "🚀" }
            ].map((milestone, index) => (
              <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-12 text-left' : 'pr-12 text-right'}`}>
                  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                    <div className="text-4xl mb-3">{milestone.icon}</div>
                    <div className="text-blue-600 font-bold mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.desc}</p>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold z-10">
                  {index + 1}
                </div>
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid Expanded */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Complete Architectural Services</h2>
            <p className="text-xl text-gray-600">From concept to completion, we handle everything</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "📐", title: "Architectural Design", desc: "Comprehensive design services for all building types", color: "blue" },
              { icon: "🎨", title: "Interior Design", desc: "Beautiful, functional interior spaces", color: "purple" },
              { icon: "🌳", title: "Landscape Architecture", desc: "Outdoor spaces that complement buildings", color: "green" },
              { icon: "🏗️", title: "Construction Management", desc: "Full project oversight and coordination", color: "orange" },
              { icon: "⚡", title: "MEP Engineering", desc: "Mechanical, electrical, plumbing systems", color: "yellow" },
              { icon: "📊", title: "Feasibility Studies", desc: "Comprehensive project analysis", color: "red" },
              { icon: "🔍", title: "Site Analysis", desc: "Detailed site evaluation and planning", color: "indigo" },
              { icon: "📋", title: "Permit Processing", desc: "All approvals and regulatory compliance", color: "pink" }
            ].map((service, index) => (
              <div key={index} className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 border-t-4 border-${service.color}-500`}>
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Calculator */}
      <section className="py-20 bg-green-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Calculate Your Savings</h2>
              <p className="text-xl text-green-100 mb-8">
                See how sustainable design can reduce your operational costs
              </p>

              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Building Size (sqm)</label>
                    <input type="range" min="100" max="5000" defaultValue="500" className="w-full" />
                    <div className="text-right text-sm text-green-200 mt-1">500 sqm</div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Energy Efficiency Level</label>
                    <select className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-3">
                      <option>Standard</option>
                      <option>High Efficiency</option>
                      <option>Net Zero</option>
                    </select>
                  </div>
                  <button className="w-full bg-white text-green-900 py-4 rounded-lg font-bold hover:bg-green-50 transition">
                    Calculate Savings
                  </button>
                </div>

                <div className="mt-8 p-6 bg-green-800/50 rounded-lg">
                  <h4 className="font-bold mb-4">Estimated Annual Savings:</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-3xl font-bold">KES 180K</div>
                      <div className="text-sm text-green-200">Energy Costs</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">40%</div>
                      <div className="text-sm text-green-200">Reduction</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { title: "Solar Power", savings: "60% electricity savings", icon: "☀️" },
                { title: "Rainwater Harvesting", savings: "40% water savings", icon: "💧" },
                { title: "Natural Ventilation", savings: "50% cooling costs", icon: "🌬️" },
                { title: "LED Lighting", savings: "75% lighting costs", icon: "💡" }
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-5xl">{feature.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-green-200 text-sm">{feature.savings}</p>
                  </div>
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Aptecon?</h2>
            <p className="text-xl text-gray-600">See what sets us apart</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left p-4">Features</th>
                  <th className="p-4 bg-blue-50">
                    <div className="font-bold text-blue-600">Aptecon Solutions</div>
                  </th>
                  <th className="p-4">Other Firms</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "3D Visualization", aptecon: "✓ Included", others: "Extra cost" },
                  { feature: "Sustainability Focus", aptecon: "✓ Standard", others: "Optional" },
                  { feature: "BIM Technology", aptecon: "✓ All projects", others: "Select projects" },
                  { feature: "Virtual Reality Tours", aptecon: "✓ Available", others: "Rarely offered" },
                  { feature: "LEED Expertise", aptecon: "✓ In-house", others: "Outsourced" },
                  { feature: "Construction Oversight", aptecon: "✓ Weekly visits", others: "Monthly visits" },
                  { feature: "Response Time", aptecon: "✓ 24-48 hours", others: "3-5 days" },
                  { feature: "Warranty", aptecon: "✓ 1 year", others: "Limited" }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="p-4 font-semibold">{row.feature}</td>
                    <td className="p-4 bg-blue-50 text-center">
                      <span className="text-green-600 font-bold">{row.aptecon}</span>
                    </td>
                    <td className="p-4 text-center text-gray-500">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center mt-12">
            <Link href="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-xl font-bold text-lg transition transform hover:scale-105">
              Experience the Difference
            </Link>
          </div>
        </div>
      </section>

      {/* Live Projects Map */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Projects Across East Africa</h2>
            <p className="text-xl text-gray-400">See where we're building</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-800 p-8 rounded-2xl text-center">
              <div className="text-5xl mb-4">🇰🇪</div>
              <h3 className="text-2xl font-bold mb-2">Kenya</h3>
              <div className="text-4xl font-bold text-blue-400 mb-2">450+</div>
              <p className="text-gray-400">Projects Completed</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl text-center">
              <div className="text-5xl mb-4">🇺🇬</div>
              <h3 className="text-2xl font-bold mb-2">Uganda</h3>
              <div className="text-4xl font-bold text-blue-400 mb-2">30+</div>
              <p className="text-gray-400">Projects Completed</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl text-center">
              <div className="text-5xl mb-4">🇹🇿</div>
              <h3 className="text-2xl font-bold mb-2">Tanzania</h3>
              <div className="text-4xl font-bold text-blue-400 mb-2">20+</div>
              <p className="text-gray-400">Projects Completed</p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-4 h-96 flex items-center justify-center">
            <p className="text-gray-500">Interactive Map Placeholder - Showing project locations</p>
          </div>
        </div>
      </section>

      {/* Client Resources */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Resources for Clients</h2>
            <p className="text-xl text-blue-100">Everything you need to plan your project</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: "📚", title: "Design Guide", desc: "Comprehensive planning resources", downloads: "2.5k" },
              { icon: "📊", title: "Budget Templates", desc: "Excel templates for cost planning", downloads: "1.8k" },
              { icon: "📐", title: "Standards Book", desc: "Building codes & regulations", downloads: "3.2k" },
              { icon: "🎨", title: "Material Catalog", desc: "Full product specifications", downloads: "4.1k" }
            ].map((resource, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition">
                <div className="text-5xl mb-4">{resource.icon}</div>
                <h3 className="font-bold text-lg mb-2">{resource.title}</h3>
                <p className="text-blue-100 text-sm mb-4">{resource.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-blue-200">{resource.downloads} downloads</span>
                  <button className="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-50 transition">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/resources" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
              View All Resources
            </Link>
          </div>
        </div>
      </section>

      {/* Press & Media */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured In</h2>
            <p className="text-xl text-gray-600">Recognized by leading publications</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { publication: "Architectural Digest Africa", title: "Kenya's Rising Architectural Stars", date: "January 2026" },
              { publication: "Dezeen", title: "Sustainable Design Excellence in East Africa", date: "December 2025" },
              { publication: "ArchDaily", title: "Featured Project: Vista Residence", date: "November 2025" }
            ].map((press, index) => (
              <article key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
                <div className="text-blue-600 font-bold text-sm mb-2">{press.publication}</div>
                <h3 className="text-xl font-bold mb-2">{press.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{press.date}</p>
                <Link href="#" className="text-blue-600 font-semibold flex items-center text-sm">
                  Read Article
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* Animated Statistics Counter */}
      <section className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-purple-200">Building excellence across East Africa</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "750,000+", label: "Square Meters Designed", icon: "📐", color: "from-blue-500 to-cyan-500" },
              { number: "KES 15B+", label: "Total Project Value", icon: "💰", color: "from-green-500 to-emerald-500" },
              { number: "92%", label: "On-Time Delivery", icon: "⏱️", color: "from-orange-500 to-yellow-500" },
              { number: "65%", label: "Repeat Clients", icon: "🔄", color: "from-pink-500 to-rose-500" }
            ].map((stat, index) => (
              <div key={index} className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500`}></div>
                <div className="relative bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-500 transform hover:scale-105">
                  <div className="text-6xl mb-4">{stat.icon}</div>
                  <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-purple-200 font-semibold">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Types Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Building Every Dream</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From intimate homes to iconic landmarks, we design spaces that inspire and endure
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { type: "Villas", count: "180+", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=400&fit=crop", gradient: "from-blue-600 to-blue-800" },
              { type: "Apartments", count: "95+", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=400&fit=crop", gradient: "from-purple-600 to-purple-800" },
              { type: "Offices", count: "120+", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop", gradient: "from-green-600 to-green-800" },
              { type: "Hotels", count: "45+", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop", gradient: "from-orange-600 to-orange-800" },
              { type: "Schools", count: "35+", image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=400&fit=crop", gradient: "from-red-600 to-red-800" },
              { type: "Mixed-Use", count: "25+", image: "https://images.unsplash.com/photo-1524813686514-a57563d77965?w=400&h=400&fit=crop", gradient: "from-pink-600 to-pink-800" }
            ].map((project, index) => (
              <div key={index} className="group relative h-64 rounded-xl overflow-hidden cursor-pointer">
                <Image
                  src={project.image}
                  alt={project.type}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-60 group-hover:opacity-80 transition-opacity`}></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <div className="text-4xl font-bold mb-2">{project.count}</div>
                  <div className="text-lg font-semibold">{project.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Journey Map */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Your Journey With Us</h2>
            <p className="text-xl text-gray-600">From first contact to final handover - every step is seamless</p>
          </div>

          <div className="relative">
            {/* Journey Path */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 transform -translate-y-1/2"></div>

            <div className="grid md:grid-cols-5 gap-8">
              {[
                {
                  phase: "Discovery",
                  icon: "🔍",
                  title: "Initial Consultation",
                  desc: "Free 30-minute consultation to understand your vision, budget, and timeline",
                  duration: "Week 1",
                  color: "blue"
                },
                {
                  phase: "Design",
                  icon: "✏️",
                  title: "Concept Development",
                  desc: "3D visualizations, floor plans, and material selections tailored to your needs",
                  duration: "Weeks 2-8",
                  color: "purple"
                },
                {
                  phase: "Planning",
                  icon: "📋",
                  title: "Documentation",
                  desc: "Detailed construction drawings, permits, and regulatory approvals",
                  duration: "Weeks 9-16",
                  color: "indigo"
                },
                {
                  phase: "Build",
                  icon: "🏗️",
                  title: "Construction",
                  desc: "Weekly site visits, quality control, and progress reporting",
                  duration: "Months 5-18",
                  color: "green"
                },
                {
                  phase: "Delivery",
                  icon: "🎉",
                  title: "Handover",
                  desc: "Final walkthrough, documentation, and one-year warranty support",
                  duration: "Final Week",
                  color: "pink"
                }
              ].map((step, index) => (
                <div key={index} className="relative">
                  <div className={`bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-t-4 border-${step.color}-500`}>
                    <div className={`w-16 h-16 bg-gradient-to-br from-${step.color}-400 to-${step.color}-600 rounded-full flex items-center justify-center text-3xl mb-4 mx-auto shadow-lg`}>
                      {step.icon}
                    </div>
                    <div className={`text-${step.color}-600 font-bold text-sm mb-2 text-center`}>{step.phase}</div>
                    <h3 className="font-bold text-lg mb-2 text-center">{step.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 text-center">{step.desc}</p>
                    <div className="text-center">
                      <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                        {step.duration}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Model Showcase */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience Design in 3D</h2>
              <p className="text-xl text-gray-300 mb-8">
                Walk through your future space before construction begins. Our immersive 3D models let you explore every detail.
              </p>

              <div className="space-y-6">
                {[
                  { feature: "360° Virtual Tours", desc: "Explore every angle of your design", icon: "🔄" },
                  { feature: "Real-Time Changes", desc: "See design modifications instantly", icon: "⚡" },
                  { feature: "Material Swaps", desc: "Test different finishes and colors", icon: "🎨" },
                  { feature: "VR Compatible", desc: "Experience in virtual reality", icon: "🥽" }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 bg-white/5 p-4 rounded-xl hover:bg-white/10 transition">
                    <div className="text-4xl">{item.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.feature}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105">
                Launch 3D Viewer
              </button>
            </div>

            <div className="relative h-96 bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4 animate-bounce">🏠</div>
                <p className="text-gray-300">Interactive 3D Model Viewer</p>
                <p className="text-sm text-gray-500 mt-2">Click to explore in full screen</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Styles Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Architectural Styles We Master</h2>
            <p className="text-xl text-gray-600">From timeless classics to cutting-edge contemporary</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                style: "Modern Contemporary",
                desc: "Clean lines, open spaces, and minimalist elegance",
                features: ["Floor-to-ceiling windows", "Open floor plans", "Neutral palettes", "Indoor-outdoor flow"],
                image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
                popularity: "45%"
              },
              {
                style: "African Contemporary",
                desc: "Modern design celebrating African cultural heritage",
                features: ["Local materials", "Cultural motifs", "Natural textures", "Sustainable practices"],
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
                popularity: "30%"
              },
              {
                style: "Mediterranean",
                desc: "Timeless warmth with stucco, arches, and courtyards",
                features: ["Terracotta roofs", "Arched doorways", "Courtyard gardens", "Warm color schemes"],
                image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
                popularity: "25%"
              }
            ].map((style, index) => (
              <div key={index} className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={style.image}
                    alt={style.style}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="font-bold text-blue-600">{style.popularity}</span>
                    <span className="text-xs text-gray-600"> of projects</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{style.style}</h3>
                  <p className="text-gray-600 mb-4">{style.desc}</p>
                  <div className="space-y-2">
                    {style.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Breakdown Transparency */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-xl text-blue-200">Know exactly where your investment goes</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Sample Project Breakdown</h3>
              <div className="space-y-4">
                {[
                  { item: "Architectural Design Fees", percentage: "10-12%", amount: "KES 1.2M", color: "blue" },
                  { item: "Structural Engineering", percentage: "3-5%", amount: "KES 400K", color: "green" },
                  { item: "MEP Engineering", percentage: "4-6%", amount: "KES 500K", color: "purple" },
                  { item: "Construction Costs", percentage: "70-75%", amount: "KES 8M", color: "orange" },
                  { item: "Permits & Approvals", percentage: "2-3%", amount: "KES 250K", color: "red" },
                  { item: "Contingency", percentage: "5-8%", amount: "KES 650K", color: "yellow" }
                ].map((item, index) => (
                  <div key={index} className="bg-white/5 p-4 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">{item.item}</span>
                      <span className={`text-${item.color}-400 font-bold`}>{item.amount}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-white/10 rounded-full h-2 overflow-hidden">
                        <div className={`bg-${item.color}-500 h-full rounded-full`} style={{ width: item.percentage }}></div>
                      </div>
                      <span className="text-sm text-gray-300">{item.percentage}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total Project Cost</span>
                  <span className="text-green-400">KES 11M</span>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-6">
                <h3 className="text-2xl font-bold mb-4">What's Included?</h3>
                <div className="space-y-3">
                  {[
                    "Complete architectural design",
                    "3D visualizations & renderings",
                    "All construction drawings",
                    "Coordination with engineers",
                    "Permit applications",
                    "Unlimited design revisions",
                    "Site visits during construction",
                    "Project management support"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6">
                <h4 className="font-bold text-lg mb-2">💰 Payment Plans Available</h4>
                <p className="text-green-100 text-sm mb-4">Flexible milestone-based payments. No hidden fees.</p>
                <Link href="/contact" className="inline-block bg-white text-green-600 px-6 py-3 rounded-lg font-bold hover:bg-green-50 transition">
                  Get Custom Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Environmental Commitment</h2>
            <p className="text-xl text-gray-600">Building responsibly for future generations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="text-6xl mb-4">🌍</div>
              <div className="text-4xl font-bold text-green-600 mb-2">2,500</div>
              <p className="text-gray-600 font-semibold mb-2">Tons CO2 Reduced</p>
              <p className="text-sm text-gray-500">Through sustainable design practices</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="text-6xl mb-4">♻️</div>
              <div className="text-4xl font-bold text-green-600 mb-2">85%</div>
              <p className="text-gray-600 font-semibold mb-2">Materials Recycled</p>
              <p className="text-sm text-gray-500">Using sustainable and recycled materials</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="text-6xl mb-4">💧</div>
              <div className="text-4xl font-bold text-green-600 mb-2">40M</div>
              <p className="text-gray-600 font-semibold mb-2">Liters Water Saved</p>
              <p className="text-sm text-gray-500">Via rainwater harvesting systems</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">Carbon Neutral by 2030</h3>
                <p className="text-green-100 mb-6">
                  We're committed to achieving carbon neutrality across all our projects by 2030 through innovative sustainable design and renewable energy integration.
                </p>
                <div className="space-y-3">
                  {[
                    "100% renewable energy in new builds",
                    "Zero waste construction practices",
                    "Local material sourcing priority",
                    "Biodiversity enhancement"
                  ].map((goal, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>{goal}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-xl mb-4">Our Sustainability Certifications</h4>
                <div className="grid grid-cols-2 gap-4">
                  {["LEED", "EDGE", "Green Star", "BREEAM"].map((cert, index) => (
                    <div key={index} className="bg-white/10 p-4 rounded-lg text-center">
                      <div className="text-3xl mb-2">🏆</div>
                      <div className="font-bold">{cert}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Partners */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Strategic Partnerships</h2>
            <p className="text-xl text-gray-600">Collaborating with industry leaders for exceptional results</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {[
              {
                category: "Engineering Firms",
                partners: ["Mott MacDonald", "ARUP", "WSP"],
                icon: "⚙️",
                color: "blue"
              },
              {
                category: "Sustainability Consultants",
                partners: ["Green Building Council", "LEED Consultants", "Carbon Trust"],
                icon: "🌿",
                color: "green"
              },
              {
                category: "Technology Partners",
                partners: ["Autodesk", "SketchUp", "Lumion"],
                icon: "💻",
                color: "purple"
              },
              {
                category: "Material Suppliers",
                partners: ["Bamburi Cement", "Tononoka Steel", "Tile & Carpet"],
                icon: "🏗️",
                color: "orange"
              }
            ].map((group, index) => (
              <div key={index} className={`bg-gradient-to-br from-${group.color}-50 to-${group.color}-100 rounded-2xl p-6 hover:shadow-xl transition`}>
                <div className="text-5xl mb-4">{group.icon}</div>
                <h3 className="font-bold text-lg mb-4">{group.category}</h3>
                <ul className="space-y-2">
                  {group.partners.map((partner, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                      <svg className={`w-4 h-4 text-${group.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {partner}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Trends 2026 */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">2026 Design Trends</h2>
            <p className="text-xl text-purple-200">Shaping the future of architecture in Kenya</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                trend: "Biophilic Design",
                desc: "Integrating nature into living spaces",
                features: ["Living walls", "Natural materials", "Abundant greenery", "Natural light optimization"],
                adoption: "78%",
                image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop"
              },
              {
                trend: "Smart Home Integration",
                desc: "Technology-enhanced living",
                features: ["IoT devices", "Energy management", "Security systems", "Climate control"],
                adoption: "65%",
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
              },
              {
                trend: "Flexible Spaces",
                desc: "Adaptable multi-purpose rooms",
                features: ["Home offices", "Convertible spaces", "Movable walls", "Multi-functional furniture"],
                adoption: "82%",
                image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"
              }
            ].map((trend, index) => (
              <div key={index} className="group bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={trend.image}
                    alt={trend.trend}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 px-4 py-2 rounded-full font-bold text-sm">
                    {trend.adoption} adoption
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{trend.trend}</h3>
                  <p className="text-purple-200 mb-4">{trend.desc}</p>
                  <div className="space-y-2">
                    {trend.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Portal Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Your Personal Client Portal</h2>
              <p className="text-xl text-gray-600 mb-8">
                Track every aspect of your project in real-time from any device
              </p>

              <div className="space-y-4">
                {[
                  {
                    feature: "Live Progress Updates",
                    desc: "Photos and reports from every site visit",
                    icon: "📸"
                  },
                  {
                    feature: "Document Library",
                    desc: "Access all drawings and contracts instantly",
                    icon: "📁"
                  },
                  {
                    feature: "Budget Tracking",
                    desc: "Real-time cost monitoring and invoicing",
                    icon: "💰"
                  },
                  {
                    feature: "Direct Messaging",
                    desc: "Chat with your architect anytime",
                    icon: "💬"
                  },
                  {
                    feature: "Design Approvals",
                    desc: "Review and approve changes digitally",
                    icon: "✅"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition flex items-start gap-4">
                    <div className="text-4xl">{item.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.feature}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <Link href="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
                  View Demo Portal
                </Link>
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-4 rounded-xl font-bold transition">
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-xl p-6 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold">Karen Residence</h3>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">On Track</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Overall Progress</span>
                        <span className="font-bold">67%</span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '67%' }}></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-gray-600 mb-1">Budget Used</div>
                        <div className="font-bold">KES 6.8M / 10M</div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-gray-600 mb-1">Days Left</div>
                        <div className="font-bold">45 days</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg text-white">
                    <div className="text-2xl mb-2">📋</div>
                    <div className="text-xs mb-1">Documents</div>
                    <div className="font-bold">24 files</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg text-white">
                    <div className="text-2xl mb-2">📸</div>
                    <div className="text-xs mb-1">Updates</div>
                    <div className="font-bold">156 photos</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Quality Standards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Uncompromising Quality</h2>
            <p className="text-xl text-gray-600">Our rigorous quality control process</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                stage: "Foundation",
                checks: 12,
                tests: ["Soil testing", "Concrete strength", "Reinforcement inspection"],
                icon: "🏗️",
                color: "blue"
              },
              {
                stage: "Structure",
                checks: 18,
                tests: ["Column alignment", "Beam strength", "Slab levelness"],
                icon: "🔨",
                color: "green"
              },
              {
                stage: "MEP Systems",
                checks: 15,
                tests: ["Plumbing pressure", "Electrical safety", "HVAC efficiency"],
                icon: "⚡",
                color: "orange"
              },
              {
                stage: "Finishing",
                checks: 20,
                tests: ["Paint quality", "Tile alignment", "Fixture installation"],
                icon: "✨",
                color: "purple"
              }
            ].map((stage, index) => (
              <div key={index} className={`bg-gradient-to-br from-${stage.color}-50 to-${stage.color}-100 rounded-2xl p-6 hover:shadow-xl transition`}>
                <div className="text-5xl mb-4">{stage.icon}</div>
                <h3 className="text-xl font-bold mb-2">{stage.stage}</h3>
                <div className={`text-3xl font-bold text-${stage.color}-600 mb-4`}>{stage.checks} Checks</div>
                <ul className="space-y-2">
                  {stage.tests.map((test, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                      <svg className={`w-4 h-4 text-${stage.color}-600 flex-shrink-0 mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {test}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">65-Point Quality Inspection Checklist</h3>
            <p className="text-blue-100 mb-6">Every project undergoes comprehensive quality assurance</p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
              Download Full Checklist
            </button>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Building Communities</h2>
            <p className="text-xl text-gray-600">Our social responsibility initiatives</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                initiative: "Skills Training Program",
                desc: "Training 500+ youth in construction skills annually",
                impact: "500+ Trained",
                image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop",
                icon: "🎓"
              },
              {
                initiative: "Affordable Housing",
                desc: "Designing low-cost housing solutions for communities",
                impact: "1,200 Units",
                image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
                icon: "🏘️"
              },
              {
                initiative: "School Infrastructure",
                desc: "Pro-bono design services for rural schools",
                impact: "15 Schools",
                image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
                icon: "🏫"
              }
            ].map((program, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <div className="relative h-48">
                  <Image
                    src={program.image}
                    alt={program.initiative}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="text-2xl">{program.icon}</span>
                    <span className="font-bold text-sm">{program.impact}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{program.initiative}</h3>
                  <p className="text-gray-600">{program.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-20 bg-gradient-to-r from-green-900 to-teal-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Flexible Financing</h2>
            <p className="text-xl text-green-200">Make your dream project affordable</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                plan: "Milestone Payments",
                desc: "Pay as work progresses",
                breakdown: ["30% - Contract signing", "30% - Design completion", "30% - Construction start", "10% - Final handover"],
                best: "Most Popular"
              },
              {
                plan: "Extended Payment",
                desc: "Spread costs over 18 months",
                breakdown: ["20% - Down payment", "60% - Monthly installments", "20% - Final payment"],
                best: "Flexible"
              },
              {
                plan: "Bank Partnerships",
                desc: "Pre-approved construction loans",
                breakdown: ["Partner banks", "Competitive rates", "Fast approval", "Up to 10-year terms"],
                best: "Large Projects"
              }
            ].map((option, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-white/40 transition">
                {option.best && (
                  <div className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold inline-block mb-4">
                    {option.best}
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-3">{option.plan}</h3>
                <p className="text-green-200 mb-6">{option.desc}</p>
                <ul className="space-y-3">
                  {option.breakdown.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="inline-block bg-white text-green-900 px-10 py-5 rounded-xl font-bold text-lg hover:bg-green-50 transition transform hover:scale-105">
              Discuss Financing Options
            </Link>
          </div>
        </div>
      </section>

      {/* Behind The Scenes */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Behind The Scenes</h2>
            <p className="text-xl text-gray-400">A day in the life at Aptecon</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-8">
              {[
                {
                  time: "8:00 AM",
                  activity: "Morning Design Review",
                  desc: "Team reviews overnight 3D renderings and client feedback",
                  icon: "☕"
                },
                {
                  time: "10:00 AM",
                  activity: "Site Visit",
                  desc: "Architects inspect ongoing construction progress",
                  icon: "🏗️"
                },
                {
                  time: "2:00 PM",
                  activity: "Client Presentation",
                  desc: "Virtual walkthrough of proposed designs",
                  icon: "💼"
                },
                {
                  time: "4:00 PM",
                  activity: "Team Collaboration",
                  desc: "Engineers and architects coordinate MEP systems",
                  icon: "🤝"
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="text-5xl">{item.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-blue-400 font-bold">{item.time}</span>
                      <h3 className="text-xl font-bold">{item.activity}</h3>
                    </div>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative h-64 rounded-xl overflow-hidden group cursor-pointer">
                  <Image
                    src={`https://images.unsplash.com/photo-${i === 1 ? '1497366216548-37526070297c' :
                      i === 2 ? '1581578731548-c64695cc6952' :
                        i === 3 ? '1573164713714-d95e436ab8d6' :
                          '1600607687644-c7171b42498f'
                      }?w=400&h=400&fit=crop`}
                    alt="Behind the scenes"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Emergency & Support */}
      <section className="py-20 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">🚨</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">24/7 Emergency Support</h2>
          <p className="text-xl text-gray-600 mb-8">
            Structural issues? Construction emergencies? We're here round the clock
          </p>

          <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-4xl mb-3">📞</div>
                <h3 className="font-bold mb-2">Emergency Hotline</h3>
                <a href="tel:+254700999888" className="text-2xl font-bold text-red-600">
                  +254 700 999 888
                </a>
                <p className="text-sm text-gray-600 mt-2">24/7 Available</p>
              </div>
              <div>
                <div className="text-4xl mb-3">💬</div>
                <h3 className="font-bold mb-2">Live Chat</h3>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                  Start Chat
                </button>
                <p className="text-sm text-gray-600 mt-2">Instant Response</p>
              </div>
              <div>
                <div className="text-4xl mb-3">📧</div>
                <h3 className="font-bold mb-2">Email Support</h3>
                <a href="mailto:emergency@apteconsolutions.com" className="text-blue-600 font-semibold">
                  emergency@aptecon.com
                </a>
                <p className="text-sm text-gray-600 mt-2">1-Hour Response</p>
              </div>
            </div>
          </div>

          <p className="text-gray-600">
            Covered under our comprehensive 1-year warranty on all completed projects
          </p>
        </div>
      </section>

      {/* Referral Program */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Refer & Earn</h2>
              <p className="text-xl text-purple-100 mb-8">
                Love our work? Share it with friends and family and earn rewards!
              </p>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4">How It Works</h3>
                <div className="space-y-4">
                  {[
                    { step: "1", text: "Refer someone who needs architectural services" },
                    { step: "2", text: "They mention your name when contacting us" },
                    { step: "3", text: "They sign a contract for their project" },
                    { step: "4", text: "You receive KES 50,000 or 5% discount on future services" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white text-purple-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {item.step}
                      </div>
                      <p className="pt-2">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button className="bg-white text-purple-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-purple-50 transition transform hover:scale-105">
                Start Referring Now
              </button>
            </div>

            <div className="bg-white text-gray-900 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Referral Rewards</h3>
              <div className="space-y-6">
                {[
                  { referrals: "1-2", reward: "KES 50,000 each", badge: "🥉 Bronze" },
                  { referrals: "3-5", reward: "KES 75,000 each", badge: "🥈 Silver" },
                  { referrals: "6+", reward: "KES 100,000 each", badge: "🥇 Gold" }
                ].map((tier, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold">{tier.referrals} Referrals</span>
                      <span className="text-2xl">{tier.badge}</span>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">{tier.reward}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                <p className="text-sm text-gray-700">
                  <strong>🎉 Bonus:</strong> Refer 10+ clients and become a VIP Partner with lifetime 10% discount!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warranty & Guarantee */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Guarantee</h2>
            <p className="text-xl text-gray-600">Your peace of mind is our priority</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-10">
              <div className="text-5xl mb-6">🛡️</div>
              <h3 className="text-3xl font-bold mb-6">1-Year Comprehensive Warranty</h3>
              <ul className="space-y-4">
                {[
                  "All structural work guaranteed",
                  "Finishing defects covered",
                  "Free repairs for workmanship issues",
                  "24/7 emergency support",
                  "Quarterly maintenance checks",
                  "Documentation of all work"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-300 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">✅</div>
                  <h3 className="text-2xl font-bold">Satisfaction Guarantee</h3>
                </div>
                <p className="text-gray-700">
                  If you're not 100% satisfied with our design, we'll revise it until you are - at no extra cost.
                </p>
              </div>

              <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">💰</div>
                  <h3 className="text-2xl font-bold">Budget Guarantee</h3>
                </div>
                <p className="text-gray-700">
                  We guarantee our design fees won't exceed the quoted amount. Any overages are on us.
                </p>
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">⏰</div>
                  <h3 className="text-2xl font-bold">Timeline Guarantee</h3>
                </div>
                <p className="text-gray-700">
                  We commit to our delivery dates. Delays caused by us result in a 5% fee reduction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Showroom */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Virtual Showroom</h2>
            <p className="text-xl text-blue-200">Explore materials, finishes, and fixtures in 3D</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { category: "Flooring", items: 150, icon: "🏠" },
              { category: "Tiles", items: 200, icon: "🎨" },
              { category: "Fixtures", items: 120, icon: "🚿" },
              { category: "Lighting", items: 180, icon: "💡" },
              { category: "Windows", items: 80, icon: "🪟" },
              { category: "Doors", items: 95, icon: "🚪" },
              { category: "Paint", items: 300, icon: "🖌️" },
              { category: "Hardware", items: 250, icon: "🔧" }
            ].map((cat, index) => (
              <div key={index} className="group bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition cursor-pointer border border-white/20 hover:border-white/40">
                <div className="text-5xl mb-4">{cat.icon}</div>
                <h3 className="font-bold text-lg mb-2">{cat.category}</h3>
                <p className="text-blue-200 text-sm mb-4">{cat.items} Products</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold transition w-full">
                  Explore →
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/dashboard" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 px-10 py-5 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105">
              Launch Virtual Showroom
            </Link>
          </div>
        </div>
      </section>

      {/* Final Mega CTA */}
      <section className="relative py-32 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <div className="text-6xl mb-8">🏗️</div>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Ready to Build Your <br />
            <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
              Architectural Masterpiece?
            </span>
          </h2>
          <p className="text-2xl text-purple-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join 300+ satisfied clients who transformed their visions into reality with Aptecon Solutions
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Link href="/contact" className="group bg-white text-blue-600 px-12 py-6 rounded-2xl text-xl font-bold hover:bg-blue-50 transition transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3">
              Start Your Project
              <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/meet" className="bg-purple-700 border-2 border-white text-white px-12 py-6 rounded-2xl text-xl font-bold hover:bg-purple-800 transition transform hover:scale-105">
              Book Free Consultation
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { label: "Free Consultation", icon: "✅" },
              { label: "No Obligation Quote", icon: "💰" },
              { label: "24/7 Support", icon: "🕐" },
              { label: "1-Year Warranty", icon: "🛡️" }
            ].map((benefit, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <div className="text-3xl mb-2">{benefit.icon}</div>
                <div className="text-sm font-semibold">{benefit.label}</div>
              </div>
            ))}
          </div>

          <p className="text-purple-200 mt-12 text-lg">
            🎉 <strong>Limited Offer:</strong> First 10 clients this month get 10% off design fees
          </p>
        </div>
      </section>
      {/* Architect Spotlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Meet Your Lead Architect</h2>
            <p className="text-xl text-gray-600">Expert guidance from consultation to completion</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1200&fit=crop"
                  alt="Architect James Wahome"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-2xl shadow-xl">
                <div className="text-5xl font-bold mb-2">15+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>

            <div>
              <div className="mb-8">
                <h3 className="text-4xl font-bold mb-4">Architect James Wahome</h3>
                <p className="text-blue-600 font-semibold text-lg mb-6">ARB Registered | LEED AP | B.Arch</p>
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  With over 15 years of experience transforming visions into architectural reality, James leads our design team with a perfect blend of creativity, technical expertise, and client-focused approach.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Education</h4>
                    <p className="text-gray-600 text-sm">Bachelor of Architecture, University of Nairobi</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Certifications</h4>
                    <p className="text-gray-600 text-sm">LEED Accredited Professional, ARB Kenya Registered</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Notable Projects</h4>
                    <p className="text-gray-600 text-sm">Vista Residence Karen, Skyline Tower Westlands, Diani Beach Resort</p>
                  </div>
                </div>
              </div>

              <Link href="/about" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
                Meet the Full Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project Timeline Estimator */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">How Long Will My Project Take?</h2>
            <p className="text-xl text-gray-600">Realistic timelines for different project types</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                type: "Small Renovation",
                size: "Under 100 sqm",
                phases: [
                  { name: "Design", weeks: "2-4" },
                  { name: "Approvals", weeks: "3-6" },
                  { name: "Construction", weeks: "8-12" }
                ],
                total: "3-5 Months",
                icon: "🏠"
              },
              {
                type: "New Residence",
                size: "200-400 sqm",
                phases: [
                  { name: "Design", weeks: "6-10" },
                  { name: "Approvals", weeks: "8-12" },
                  { name: "Construction", weeks: "24-36" }
                ],
                total: "10-14 Months",
                icon: "🏡"
              },
              {
                type: "Commercial Building",
                size: "1000+ sqm",
                phases: [
                  { name: "Design", weeks: "12-20" },
                  { name: "Approvals", weeks: "12-16" },
                  { name: "Construction", weeks: "40-60" }
                ],
                total: "18-24 Months",
                icon: "🏢"
              }
            ].map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 text-center">
                  <div className="text-5xl mb-3">{project.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{project.type}</h3>
                  <p className="text-blue-100 text-sm">{project.size}</p>
                </div>
                <div className="p-6">
                  <div className="space-y-4 mb-6">
                    {project.phases.map((phase, idx) => (
                      <div key={idx} className="border-l-4 border-blue-400 pl-4">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">{phase.name}</span>
                          <span className="text-sm text-gray-600">{phase.weeks} weeks</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t-2 border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">Total Duration</span>
                      <span className="text-2xl font-bold text-blue-600">{project.total}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg text-center">
            <p className="text-gray-700 mb-4">
              <strong>Note:</strong> Timelines vary based on project complexity, site conditions, and approval processes. We provide detailed schedules during consultation.
            </p>
            <Link href="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
              Get Your Custom Timeline
            </Link>
          </div>
        </div>
      </section>

      {/* Common Mistakes to Avoid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Don't Make These Mistakes</h2>
            <p className="text-xl text-gray-600">Common pitfalls when building - and how to avoid them</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                mistake: "Starting Without Proper Plans",
                consequence: "Costly changes mid-construction, delays, budget overruns",
                solution: "Invest in comprehensive architectural design before breaking ground",
                severity: "high"
              },
              {
                mistake: "Ignoring Site Analysis",
                consequence: "Drainage issues, foundation problems, wasted space",
                solution: "Professional site survey and analysis at project start",
                severity: "high"
              },
              {
                mistake: "Choosing Cheapest Contractor",
                consequence: "Poor quality work, project abandonment, legal issues",
                solution: "Select contractors based on reputation and portfolio, not just price",
                severity: "high"
              },
              {
                mistake: "No Contingency Budget",
                consequence: "Project stalls when unexpected costs arise",
                solution: "Budget 10-15% extra for unforeseen expenses",
                severity: "medium"
              },
              {
                mistake: "Skipping Permits",
                consequence: "Demolition orders, fines, inability to sell property",
                solution: "Process all required approvals before construction",
                severity: "high"
              },
              {
                mistake: "Poor Communication",
                consequence: "Design misunderstandings, disappointing results",
                solution: "Regular meetings, clear documentation, client portal access",
                severity: "medium"
              }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 border-l-4 border-red-500 hover:shadow-lg transition">
                <div className="flex items-start gap-3 mb-4">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{item.mistake}</h3>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${item.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                      {item.severity === 'high' ? 'Critical' : 'Important'}
                    </div>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold text-red-600">Risk:</span>
                    <p className="text-gray-700 mt-1">{item.consequence}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-green-600">Solution:</span>
                    <p className="text-gray-700 mt-1">{item.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Get Expert Guidance from Day One</h3>
            <p className="text-blue-100 mb-6">Avoid costly mistakes with professional architectural services</p>
            <Link href="/contact" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
              Schedule Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Seasonal Promotions */}
      <section className="py-20 bg-gradient-to-br from-orange-100 to-red-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full font-bold mb-4 animate-pulse">
              LIMITED TIME OFFER
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">February Design Special</h2>
            <p className="text-xl text-gray-700">Exclusive offers for new projects starting this month</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  15%
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Early Bird Discount</h3>
                  <p className="text-gray-600">First 10 clients this month</p>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  "15% off all design fees",
                  "Free 3D visualization upgrade",
                  "Priority scheduling",
                  "Extended payment terms available"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Ends:</strong> February 28, 2026 or when slots fill
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl">
                  🎁
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Referral Bonus</h3>
                  <p className="text-blue-100">Bring a friend, both save</p>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  "You get KES 75,000 credit",
                  "Your friend gets 10% discount",
                  "No limit on referrals",
                  "Rewards paid immediately"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white text-blue-600 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
                Start Referring
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-700 mb-4">🎉 Combined offer: Save up to 25% when you refer and start early!</p>
            <Link href="/contact" className="inline-block bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-xl font-bold text-lg transition transform hover:scale-105">
              Claim Your Offer Now
            </Link>
          </div>
        </div>
      </section>

      {/* Building Materials Guide */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Building Materials Guide</h2>
            <p className="text-xl text-gray-600">Understanding your options for quality and durability</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                category: "Structural Materials",
                items: [
                  { name: "Concrete", cost: "KES 8,000/m³", lifespan: "50+ years", eco: "medium" },
                  { name: "Steel", cost: "KES 120/kg", lifespan: "100+ years", eco: "low" },
                  { name: "Timber Frame", cost: "KES 15,000/m³", lifespan: "30+ years", eco: "high" }
                ],
                icon: "🏗️"
              },
              {
                category: "Wall Finishes",
                items: [
                  { name: "Paint", cost: "KES 500/sqm", lifespan: "5-7 years", eco: "high" },
                  { name: "Tiles", cost: "KES 1,500/sqm", lifespan: "20+ years", eco: "medium" },
                  { name: "Stone Cladding", cost: "KES 3,500/sqm", lifespan: "50+ years", eco: "high" }
                ],
                icon: "🎨"
              },
              {
                category: "Roofing Materials",
                items: [
                  { name: "Clay Tiles", cost: "KES 1,200/sqm", lifespan: "50+ years", eco: "high" },
                  { name: "Metal Sheets", cost: "KES 800/sqm", lifespan: "25+ years", eco: "medium" },
                  { name: "Concrete Tiles", cost: "KES 1,000/sqm", lifespan: "40+ years", eco: "medium" }
                ],
                icon: "🏠"
              }
            ].map((category, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="text-4xl">{category.icon}</div>
                  <h3 className="text-xl font-bold">{category.category}</h3>
                </div>
                <div className="space-y-4">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl shadow-sm">
                      <h4 className="font-bold mb-2">{item.name}</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Cost:</span>
                          <span className="font-semibold">{item.cost}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Lifespan:</span>
                          <span className="font-semibold">{item.lifespan}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Eco-friendly:</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.eco === 'high' ? 'bg-green-100 text-green-700' :
                            item.eco === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                            {item.eco}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-2xl p-8 text-center border-2 border-blue-200">
            <h3 className="text-2xl font-bold mb-4">Need Help Choosing Materials?</h3>
            <p className="text-gray-700 mb-6">Our architects will guide you through the best options for your budget and design goals</p>
            <Link href="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
              Get Material Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Client Testimonial Video Grid */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Hear From Our Clients</h2>
            <p className="text-xl text-gray-400">Real stories, real results</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Peter Mwangi", project: "Karen Residence", duration: "2:15", views: "1.2k" },
              { name: "Grace Akinyi", project: "TechHub Office", duration: "3:45", views: "2.5k" },
              { name: "David Kamau", project: "Diani Villa", duration: "2:50", views: "1.8k" },
              { name: "Sarah Njeri", project: "Westlands Apartment", duration: "1:55", views: "950" },
              { name: "John Odhiambo", project: "Mombasa Resort", duration: "4:10", views: "3.1k" },
              { name: "Mary Wanjiru", project: "Kisumu Commercial", duration: "2:30", views: "1.5k" }
            ].map((video, index) => (
              <div key={index} className="group relative bg-gray-800 rounded-xl overflow-hidden cursor-pointer hover:ring-4 ring-blue-500 transition">
                <div className="relative h-64 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                  <div className="absolute inset-0 opacity-30">
                    <Image
                      src={`https://images.unsplash.com/photo-${index === 0 ? '1560250097-0b93528c311a' :
                        index === 1 ? '1573496359142-b8d87734a5a2' :
                          index === 2 ? '1519085360753-af0119f7cbe7' :
                            index === 3 ? '1580489944761-15a19d654956' :
                              index === 4 ? '1507003211169-0a1dd7228f2d' :
                                '1573496359142-b8d87734a5a2'
                        }?w=600&h=400&fit=crop`}
                      alt={video.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative z-10 w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-1">{video.name}</h3>
                  <p className="text-sm text-gray-400 mb-2">{video.project}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>⏱️ {video.duration}</span>
                    <span>👁️ {video.views} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Quiz */}
      <section className="py-20 bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">What's Your Design Style?</h2>
              <p className="text-xl text-purple-100">Take our 2-minute quiz to discover your architectural personality</p>
            </div>

            <div className="p-8 md:p-12">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { style: "Modern & Minimalist", emoji: "⬜", desc: "Clean lines, open spaces" },
                    { style: "Traditional & Warm", emoji: "🏠", desc: "Classic charm, cozy feel" },
                    { style: "Contemporary African", emoji: "🌍", desc: "Cultural heritage meets modern" },
                    { style: "Eco-Sustainable", emoji: "🌿", desc: "Green living, natural materials" }
                  ].map((option, index) => (
                    <button
                      key={index}
                      className="group bg-gray-50 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 p-6 rounded-xl border-2 border-gray-200 hover:border-purple-400 transition text-left"
                    >
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-4xl group-hover:scale-110 transition-transform">{option.emoji}</span>
                        <h3 className="font-bold text-lg">{option.style}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{option.desc}</p>
                    </button>
                  ))}
                </div>

                <div className="text-center pt-6">
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-5 rounded-xl font-bold text-lg transition transform hover:scale-105">
                    Start Quiz →
                  </button>
                  <p className="text-sm text-gray-600 mt-4">Get personalized design recommendations based on your style</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Cost Calculator Widget */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Instant Cost Estimate</h2>
            <p className="text-xl text-gray-600">Get a rough estimate of your construction budget</p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <label className="block font-bold mb-3">Project Type</label>
                  <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none">
                    <option>Select type...</option>
                    <option>Residential - New Build</option>
                    <option>Residential - Renovation</option>
                    <option>Commercial - Office</option>
                    <option>Commercial - Retail</option>
                    <option>Mixed Use</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-3">Building Size (sqm)</label>
                  <input
                    type="range"
                    min="50"
                    max="2000"
                    defaultValue="200"
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>50 sqm</span>
                    <span className="font-bold text-blue-600">200 sqm</span>
                    <span>2000 sqm</span>
                  </div>
                </div>

                <div>
                  <label className="block font-bold mb-3">Quality Level</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Basic', 'Standard', 'Luxury'].map((level) => (
                      <button
                        key={level}
                        className="px-4 py-3 rounded-xl border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition font-semibold"
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition">
                  Calculate Cost
                </button>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-6">Estimated Budget</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center pb-3 border-b-2 border-gray-200">
                    <span className="text-gray-600">Construction Cost</span>
                    <span className="text-2xl font-bold">KES 8.5M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Design Fees (12%)</span>
                    <span className="font-bold">KES 1.0M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Permits & Approvals</span>
                    <span className="font-bold">KES 250K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Contingency (10%)</span>
                    <span className="font-bold">KES 850K</span>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-xl">
                  <div className="text-sm mb-2">Total Project Cost</div>
                  <div className="text-4xl font-bold">KES 10.6M</div>
                </div>

                <p className="text-xs text-gray-600 mt-4 text-center">
                  * Estimate based on current market rates. Get accurate quote after consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhood Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">We Build Everywhere</h2>
            <p className="text-xl text-gray-600">Popular neighborhoods where we've completed projects</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { area: "Karen", projects: 45, avgCost: "KES 12M", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop" },
              { area: "Runda", projects: 38, avgCost: "KES 15M", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop" },
              { area: "Kilimani", projects: 52, avgCost: "KES 8M", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop" },
              { area: "Nyali", projects: 28, avgCost: "KES 10M", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop" },
              { area: "Westlands", projects: 65, avgCost: "KES 20M", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop" },
              { area: "Lavington", projects: 41, avgCost: "KES 11M", image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&h=400&fit=crop" },
              { area: "Muthaiga", projects: 33, avgCost: "KES 18M", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop" },
              { area: "Diani", projects: 22, avgCost: "KES 14M", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop" }
            ].map((neighborhood, index) => (
              <div key={index} className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer">
                <Image
                  src={neighborhood.image}
                  alt={neighborhood.area}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{neighborhood.area}</h3>
                  <div className="flex justify-between text-sm">
                    <span>{neighborhood.projects} projects</span>
                    <span className="font-semibold">{neighborhood.avgCost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Insights Blog Teasers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-2">Industry Insights</h2>
              <p className="text-xl text-gray-600">Expert advice and architectural trends</p>
            </div>
            <Link href="/blog" className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition">
              View All Articles
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "10 Ways to Maximize Small Spaces",
                excerpt: "Smart design solutions that make compact homes feel spacious and functional...",
                category: "Design Tips",
                readTime: "5 min",
                date: "Feb 10, 2026",
                image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
              },
              {
                title: "Understanding Building Regulations in Kenya",
                excerpt: "A comprehensive guide to NCA codes, county approvals, and compliance requirements...",
                category: "Legal",
                readTime: "8 min",
                date: "Feb 8, 2026",
                image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
              },
              {
                title: "Sustainable Materials That Save Money",
                excerpt: "Eco-friendly building materials that reduce costs while helping the environment...",
                category: "Sustainability",
                readTime: "6 min",
                date: "Feb 5, 2026",
                image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop"
              },
              {
                title: "The Future of Smart Homes in Africa",
                excerpt: "How IoT technology is revolutionizing residential architecture across the continent...",
                category: "Technology",
                readTime: "7 min",
                date: "Feb 3, 2026",
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
              }
            ].map((article, index) => (
              <article key={index} className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex gap-4 text-sm text-gray-500 mb-3">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime} read</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <Link href="/blog" className="text-blue-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Read More
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link href="/blog" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Download Resources Center */}
      <section className="py-20 bg-gradient-to-br from-green-900 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Free Resources</h2>
            <p className="text-xl text-green-200">Download guides, checklists, and templates</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Building Budget Template",
                desc: "Excel spreadsheet to plan and track all construction costs",
                size: "245 KB",
                downloads: "2.8k",
                type: "XLSX",
                icon: "📊"
              },
              {
                title: "Home Design Checklist",
                desc: "Complete checklist of design decisions you'll need to make",
                size: "1.2 MB",
                downloads: "4.5k",
                type: "PDF",
                icon: "✅"
              },
              {
                title: "Material Selection Guide",
                desc: "Comprehensive guide to choosing materials for every room",
                size: "3.8 MB",
                downloads: "3.2k",
                type: "PDF",
                icon: "🎨"
              },
              {
                title: "Contractor Interview Questions",
                desc: "50 essential questions to ask before hiring a contractor",
                size: "890 KB",
                downloads: "1.9k",
                type: "PDF",
                icon: "❓"
              },
              {
                title: "Project Timeline Template",
                desc: "Gantt chart template for construction project scheduling",
                size: "156 KB",
                downloads: "2.1k",
                type: "XLSX",
                icon: "📅"
              },
              {
                title: "Building Regulations Handbook",
                desc: "Kenya building codes and regulations summary",
                size: "5.2 MB",
                downloads: "3.7k",
                type: "PDF",
                icon: "📚"
              }
            ].map((resource, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-5xl">{resource.icon}</div>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">{resource.type}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{resource.title}</h3>
                <p className="text-green-100 text-sm mb-4">{resource.desc}</p>
                <div className="flex justify-between items-center text-sm text-green-200 mb-4">
                  <span>{resource.size}</span>
                  <span>{resource.downloads} downloads</span>
                </div>
                <button className="w-full bg-white text-green-900 py-3 rounded-xl font-bold hover:bg-green-50 transition">
                  Download Free
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Floor Plan Examples */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Popular Floor Plans</h2>
            <p className="text-xl text-gray-600">Browse our most requested layouts</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "3-Bedroom Bungalow",
                size: "180 sqm",
                bedrooms: 3,
                bathrooms: 2,
                features: ["Master ensuite", "Open kitchen", "Covered patio"],
                popularity: "Most Popular"
              },
              {
                name: "4-Bedroom Maisonette",
                size: "250 sqm",
                bedrooms: 4,
                bathrooms: 3,
                features: ["Double garage", "Study room", "Balcony"],
                popularity: "Best Value"
              },
              {
                name: "5-Bedroom Villa",
                size: "400 sqm",
                bedrooms: 5,
                bathrooms: 4,
                features: ["Home theater", "Gym", "Swimming pool"],
                popularity: "Luxury Choice"
              }
            ].map((plan, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                {plan.popularity && (
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-2 font-bold text-sm">
                    {plan.popularity}
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">{plan.bedrooms}</div>
                      <div className="text-xs text-gray-600">Bedrooms</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">{plan.bathrooms}</div>
                      <div className="text-xs text-gray-600">Bathrooms</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">{plan.size}</div>
                      <div className="text-xs text-gray-600">Size</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-bold mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition">
                      View Floor Plan
                    </button>
                    <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-xl font-bold transition">
                      Customize This Plan
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/dashboard" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition">
              Browse All Floor Plans →
            </Link>
          </div>
        </div>
      </section>

      {/* Compare Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Why Clients Choose Us</h2>
            <p className="text-xl text-gray-600">See how we compare to other firms</p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="font-bold text-lg mb-4 text-gray-500">Typical Firm</h3>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full inline-block font-bold mb-4">
                  APTECON SOLUTIONS
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-bold text-lg mb-4 text-gray-500">Premium Firm</h3>
              </div>
            </div>

            <div className="space-y-4 mt-8">
              {[
                { feature: "Design Fee", typical: "8-10%", aptecon: "10-12%", premium: "15-20%" },
                { feature: "3D Visualizations", typical: "Extra cost", aptecon: "Included", premium: "Included" },
                { feature: "Revisions", typical: "2-3 rounds", aptecon: "Unlimited", premium: "Unlimited" },
                { feature: "Response Time", typical: "3-5 days", aptecon: "24-48 hours", premium: "24 hours" },
                { feature: "Site Visits", typical: "Monthly", aptecon: "Weekly", premium: "Weekly" },
                { feature: "BIM Technology", typical: "Optional", aptecon: "Standard", premium: "Standard" },
                { feature: "Warranty", typical: "6 months", aptecon: "12 months", premium: "24 months" },
                { feature: "Project Portal", typical: "No", aptecon: "Yes", premium: "Yes" }
              ].map((row, index) => (
                <div key={index} className="grid md:grid-cols-3 gap-4 bg-white rounded-xl p-4">
                  <div className="text-center text-gray-600">{row.typical}</div>
                  <div className="text-center">
                    <div className="font-bold mb-1">{row.feature}</div>
                    <div className="text-blue-600 font-bold">{row.aptecon}</div>
                  </div>
                  <div className="text-center text-gray-600">{row.premium}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <div className="bg-green-100 text-green-800 px-6 py-3 rounded-full inline-block font-bold">
                💡 Best Value: Premium Quality at Competitive Pricing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weather-Based Building Advice */}
      <section className="py-20 bg-gradient-to-br from-blue-100 to-cyan-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Climate-Smart Design</h2>
            <p className="text-xl text-gray-700">Building for Kenya's diverse climates</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                climate: "Hot & Humid Coast",
                location: "Mombasa, Diani",
                features: [
                  "High ceilings for air circulation",
                  "Overhanging roofs for shade",
                  "Cross-ventilation design",
                  "Light-colored reflective surfaces",
                  "Moisture-resistant materials"
                ],
                temp: "28-32°C",
                humidity: "70-80%",
                icon: "🌴"
              },
              {
                climate: "Temperate Highlands",
                location: "Nairobi, Nakuru",
                features: [
                  "South-facing windows for warmth",
                  "Insulated walls and roofs",
                  "Fireplace integration",
                  "Double-glazed windows",
                  "Thermal mass materials"
                ],
                temp: "16-24°C",
                humidity: "50-60%",
                icon: "🏔️"
              },
              {
                climate: "Hot & Dry Interior",
                location: "Kajiado, Isiolo",
                features: [
                  "Thick walls for insulation",
                  "Minimal west-facing windows",
                  "Courtyard designs",
                  "Rainwater harvesting critical",
                  "Heat-reflective roofing"
                ],
                temp: "24-35°C",
                humidity: "30-40%",
                icon: "🌵"
              }
            ].map((zone, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-3">{zone.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{zone.climate}</h3>
                  <p className="text-gray-600">{zone.location}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="bg-orange-50 p-3 rounded-lg text-center">
                    <div className="font-bold text-orange-700">Temperature</div>
                    <div className="text-orange-900">{zone.temp}</div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg text-center">
                    <div className="font-bold text-blue-700">Humidity</div>
                    <div className="text-blue-900">{zone.humidity}</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold mb-3">Design Adaptations:</h4>
                  <ul className="space-y-2">
                    {zone.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator for Sustainable Features */}
      <section className="py-20 bg-green-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Sustainability ROI Calculator</h2>
            <p className="text-xl text-green-200">See when your green investment pays off</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Investment Breakdown</h3>

              <div className="space-y-6">
                {[
                  { feature: "Solar Panels (5kW)", cost: "KES 450,000", savings: "KES 8,000/month", payback: "4.7 years" },
                  { feature: "Rainwater System (50,000L)", cost: "KES 200,000", savings: "KES 3,500/month", payback: "4.8 years" },
                  { feature: "Solar Water Heater", cost: "KES 80,000", savings: "KES 2,000/month", payback: "3.3 years" },
                  { feature: "LED Lighting (Full House)", cost: "KES 45,000", savings: "KES 1,500/month", payback: "2.5 years" }
                ].map((item, index) => (
                  <div key={index} className="bg-white/5 p-4 rounded-xl">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold">{item.feature}</h4>
                      <span className="text-green-400 font-bold">{item.cost}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-green-200">Monthly Savings</div>
                        <div className="font-bold">{item.savings}</div>
                      </div>
                      <div>
                        <div className="text-green-200">Payback Period</div>
                        <div className="font-bold">{item.payback}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 mb-6">
                <h3 className="text-2xl font-bold mb-4">Total Investment</h3>
                <div className="text-5xl font-bold mb-6">KES 775,000</div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Monthly Savings</span>
                    <span className="font-bold">KES 15,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Annual Savings</span>
                    <span className="font-bold">KES 180,000</span>
                  </div>
                  <div className="flex justify-between text-xl">
                    <span>Break-Even</span>
                    <span className="font-bold">4.3 Years</span>
                  </div>
                </div>

                <div className="bg-white/20 p-4 rounded-lg">
                  <div className="text-sm mb-2">20-Year Net Savings</div>
                  <div className="text-4xl font-bold">KES 2.8M</div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h4 className="font-bold mb-3">Additional Benefits</h4>
                <ul className="space-y-2 text-sm">
                  {[
                    "Increased property value (+15-20%)",
                    "Energy independence & security",
                    "Reduced carbon footprint",
                    "Protection from utility rate increases",
                    "Eligibility for green financing"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voice of Customer - Review Aggregation */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">What Makes Us Different</h2>
            <p className="text-xl text-gray-600">Analyzed from 300+ client reviews</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { aspect: "Communication", rating: 4.9, mentions: 287, trend: "+5% this year" },
              { aspect: "Design Quality", rating: 4.8, mentions: 295, trend: "+3% this year" },
              { aspect: "Timeline Adherence", rating: 4.7, mentions: 251, trend: "+8% this year" },
              { aspect: "Value for Money", rating: 4.8, mentions: 268, trend: "+6% this year" }
            ].map((metric, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 text-center">
                <h3 className="font-bold text-lg mb-3">{metric.aspect}</h3>
                <div className="flex justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-6 h-6 ${i < Math.floor(metric.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{metric.rating}/5.0</div>
                <div className="text-sm text-gray-600 mb-1">{metric.mentions} reviews</div>
                <div className="text-xs text-green-600 font-semibold">{metric.trend}</div>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Most Appreciated Qualities</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { quality: "Attention to Detail", percentage: "94%" },
                { quality: "Client-Focused Approach", percentage: "92%" },
                { quality: "Professional Team", percentage: "96%" },
                { quality: "Creative Solutions", percentage: "89%" },
                { quality: "Transparency", percentage: "91%" },
                { quality: "Post-Project Support", percentage: "88%" }
              ].map((item, index) => (
                <div key={index} className="bg-white p-4 rounded-xl shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">{item.quality}</span>
                    <span className="text-blue-600 font-bold">{item.percentage}</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: item.percentage }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Call-to-Action Banner */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-300 rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Dream Home Is One Conversation Away
          </h2>
          <p className="text-2xl text-purple-100 mb-12 leading-relaxed">
            Book your free consultation today and let's start designing your future
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Link href="/contact" className="group bg-white text-blue-600 px-12 py-6 rounded-2xl text-xl font-bold hover:bg-blue-50 transition transform hover:scale-105 shadow-2xl inline-flex items-center justify-center gap-3">
              📞 Call Us Now
            </Link>
            <Link href="/meet" className="group bg-purple-700 border-2 border-white px-12 py-6 rounded-2xl text-xl font-bold hover:bg-purple-800 transition transform hover:scale-105 inline-flex items-center justify-center gap-3">
              📅 Book Consultation
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 justify-center text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Free Consultation
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              No Obligation
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Same-Day Response
            </div>
          </div>
        </div>
      </section>
      {/* Live Chat Promo */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">💬</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Questions? We're Here to Help!</h2>
          <p className="text-xl text-blue-100 mb-8">
            Chat with our AI assistant Paul for instant answers about our services, pricing, and process
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-blue-50 transition transform hover:scale-105">
              Start Chat Now
            </button>
            <Link href="/contact" className="bg-blue-700 border-2 border-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-blue-800 transition">
              Contact Human Team
            </Link>
          </div>
          <p className="text-sm text-blue-200 mt-6">Average response time: 30 seconds</p>
        </div>
      </section>

      {/* Virtual Consultation Booking */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Book a Virtual Consultation</h2>
              <p className="text-xl text-gray-600 mb-8">
                Meet with our architects from anywhere via video call. Discuss your project, get expert advice, and see previous work.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "30-minute one-on-one session",
                  "Share your ideas and requirements",
                  "Review similar projects",
                  "Get preliminary advice",
                  "No obligation quote"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/meet" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-xl font-bold text-lg transition transform hover:scale-105">
                Schedule Free Consultation
              </Link>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop"
                alt="Virtual meeting"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-4 mb-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full border-2 border-white"></div>
                  ))}
                </div>
                <p className="text-white font-bold">Join architects from anywhere</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Banner */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100 text-sm">Support Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100 text-sm">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">45</div>
              <div className="text-blue-100 text-sm">Active Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8yrs</div>
              <div className="text-blue-100 text-sm">Industry Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100 text-sm">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Follow Our Journey</h2>
            <p className="text-xl text-gray-600 mb-6">@apteconsolutions on Instagram</p>
            <Link href="#" className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-bold hover:from-purple-700 hover:to-pink-700 transition">
              Follow Us
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="relative h-64 rounded-lg overflow-hidden group cursor-pointer">
                <Image
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1600607687939-ce8a6c25118c' :
                    i === 2 ? '1600596542815-ffad4c1539a9' :
                      i === 3 ? '1486406146926-c627a92ad1ab' :
                        i === 4 ? '1600585154340-be6161a56a0c' :
                          i === 5 ? '1582719478250-c89cae4dc85b' :
                            i === 6 ? '1600607687644-c7171b42498f' :
                              i === 7 ? '1497366216548-37526070297c' :
                                '1497366754035-f200968a6e72'
                    }?w=400&h=400&fit=crop`}
                  alt="Instagram post"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Architectural Consultation Process Deep Dive */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Your First Consultation: What to Expect</h2>
            <p className="text-xl text-gray-600">A detailed walkthrough of our initial meeting process</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <h3 className="text-2xl font-bold mb-6">Free 30-Minute Consultation Includes:</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "Site & Budget Discussion",
                      desc: "We review your plot details, budget range, and financing options",
                      icon: "💰",
                      duration: "5 min"
                    },
                    {
                      title: "Design Vision Exploration",
                      desc: "Share your ideas, lifestyle needs, and aesthetic preferences",
                      icon: "🎨",
                      duration: "8 min"
                    },
                    {
                      title: "Regulatory Overview",
                      desc: "Discuss zoning, building codes, and approval timelines for your area",
                      icon: "📋",
                      duration: "4 min"
                    },
                    {
                      title: "Timeline & Process",
                      desc: "Understand each phase from design to construction completion",
                      icon: "📅",
                      duration: "5 min"
                    },
                    {
                      title: "Portfolio Review",
                      desc: "View similar projects we've completed in your budget range",
                      icon: "📸",
                      duration: "6 min"
                    },
                    {
                      title: "Next Steps & Proposal",
                      desc: "Receive preliminary cost estimate and service agreement",
                      icon: "✅",
                      duration: "2 min"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4 items-start p-4 rounded-xl hover:bg-blue-50 transition-colors duration-300">
                      <div className="text-4xl">{item.icon}</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-lg">{item.title}</h4>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{item.duration}</span>
                        </div>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-gray-200">
                  <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200 mb-4">
                    <h4 className="font-bold text-green-900 mb-2">What to Bring:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Title deed or plot ownership documents</li>
                      <li>• Site survey/topographic plan (if available)</li>
                      <li>• Budget estimate or financing pre-approval</li>
                      <li>• Inspiration photos or sketches</li>
                      <li>• Any existing architectural plans</li>
                    </ul>
                  </div>

                  <Link href="/contact" className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-4 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105">
                    Book Your Free Consultation
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
                <h3 className="text-2xl font-bold mb-4">After Your Consultation</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">1</span>
                      Within 24 Hours
                    </h4>
                    <p className="text-gray-700 ml-10">Receive detailed proposal via email including scope of work, fee structure, timeline estimate, and sample contract.</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">2</span>
                      Within 48 Hours
                    </h4>
                    <p className="text-gray-700 ml-10">Follow-up call to answer questions, discuss proposal adjustments, and clarify any concerns.</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">3</span>
                      Contract Signing
                    </h4>
                    <p className="text-gray-700 ml-10">Once you approve, we send the service agreement. After signing and deposit (30%), work begins immediately.</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">4</span>
                      Kickoff Meeting
                    </h4>
                    <p className="text-gray-700 ml-10">Meet your dedicated architect, project manager, and team. Receive client portal access and project timeline.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold mb-4">Virtual Consultation Option</h3>
                <p className="mb-6">Can't visit our office? No problem! We offer full virtual consultations via video call.</p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Screen share for design review</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Digital document sharing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Record session for your reference</span>
                  </div>
                </div>
                <Link href="/meet" className="block w-full bg-white text-purple-600 text-center py-4 rounded-xl font-bold hover:bg-purple-50 transition">
                  Schedule Virtual Meeting
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Packages Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Choose Your Service Package</h2>
            <p className="text-xl text-gray-600">Tailored solutions for every project type and budget</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "Essential Design",
                price: "8-10%",
                subtitle: "Perfect for straightforward projects with clear requirements",
                color: "blue",
                features: [
                  "Architectural design & floor plans",
                  "2D elevation drawings",
                  "Basic 3D exterior rendering (2 views)",
                  "Construction drawings package",
                  "Structural coordination",
                  "County approval application",
                  "2 design revision rounds",
                  "Email & phone support"
                ],
                ideal: "Small renovations, simple homes under 200 sqm",
                timeline: "2-3 months design phase"
              },
              {
                name: "Premium Design",
                price: "10-12%",
                subtitle: "Most popular - comprehensive design with full visualization",
                color: "purple",
                popular: true,
                features: [
                  "Everything in Essential, plus:",
                  "Photorealistic 3D renderings (6+ views)",
                  "Interior design concepts",
                  "Landscape design integration",
                  "MEP engineering coordination",
                  "BIM (Building Information Modeling)",
                  "Material & fixture selection",
                  "Unlimited design revisions",
                  "Weekly site visits during construction",
                  "Client dashboard access",
                  "Priority support (24hr response)"
                ],
                ideal: "New homes, commercial buildings, quality-focused clients",
                timeline: "3-5 months design phase"
              },
              {
                name: "Executive Design",
                price: "12-15%",
                subtitle: "White-glove service for luxury & complex projects",
                color: "gold",
                features: [
                  "Everything in Premium, plus:",
                  "Virtual Reality walkthrough",
                  "360° panoramic renderings",
                  "Custom furniture design",
                  "Smart home integration planning",
                  "Sustainability certification (LEED/EDGE)",
                  "Advanced lighting design",
                  "Acoustic engineering",
                  "Art & décor consultation",
                  "Bi-weekly site visits",
                  "Dedicated project manager",
                  "24/7 emergency support",
                  "1-year post-completion support"
                ],
                ideal: "Luxury villas, high-end commercial, unique designs",
                timeline: "4-8 months design phase"
              }
            ].map((pkg, index) => (
              <div key={index} className={`relative bg-gradient-to-br from-${pkg.color}-50 to-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 ${pkg.popular ? 'ring-4 ring-purple-500 transform scale-105' : ''}`}>
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center py-2 font-bold text-sm">
                    ⭐ MOST POPULAR
                  </div>
                )}

                <div className={`p-8 ${pkg.popular ? 'pt-14' : ''}`}>
                  <h3 className="text-3xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{pkg.subtitle}</p>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-blue-600">{pkg.price}</span>
                      <span className="text-gray-600">of construction cost</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className={`flex items-start gap-2 ${feature.includes('Everything') ? 'font-bold text-blue-600 mt-4' : ''}`}>
                        {!feature.includes('Everything') && (
                          <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl mb-6">
                    <div className="text-xs text-gray-600 mb-1">Ideal for:</div>
                    <div className="font-semibold text-sm">{pkg.ideal}</div>
                    <div className="text-xs text-gray-600 mt-2">⏱️ {pkg.timeline}</div>
                  </div>

                  <Link href="/contact" className={`block w-full bg-gradient-to-r from-${pkg.color}-600 to-${pkg.color}-700 text-white text-center py-4 rounded-xl font-bold hover:from-${pkg.color}-700 hover:to-${pkg.color}-800 transition transform hover:scale-105`}>
                    Select Package
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Not sure which package fits your project?</h3>
            <p className="text-gray-700 mb-6">Schedule a free consultation and we'll recommend the best option based on your specific needs and budget.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
                Get Personalized Recommendation
              </Link>
              <Link href="/services" className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-xl font-bold border-2 border-blue-600 transition">
                View Detailed Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Phase Management Detailed */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Construction Management Excellence</h2>
            <p className="text-xl text-gray-400">How we ensure quality from groundbreaking to handover</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Weekly Site Supervision Includes:</h3>
              <div className="space-y-4">
                {[
                  {
                    activity: "Quality Inspection",
                    details: "Verify workmanship against approved drawings and specifications",
                    frequency: "Every visit",
                    icon: "🔍"
                  },
                  {
                    activity: "Progress Documentation",
                    details: "Photograph all stages, update project timeline, record milestones",
                    frequency: "Every visit",
                    icon: "📸"
                  },
                  {
                    activity: "Contractor Coordination",
                    details: "Address questions, clarify details, resolve conflicts between trades",
                    frequency: "As needed",
                    icon: "👷"
                  },
                  {
                    activity: "Material Verification",
                    details: "Confirm approved materials are being used, check delivery receipts",
                    frequency: "Every visit",
                    icon: "📦"
                  },
                  {
                    activity: "Safety Compliance",
                    details: "Ensure proper safety gear, scaffolding stability, hazard management",
                    frequency: "Every visit",
                    icon: "⚠️"
                  },
                  {
                    activity: "Client Reporting",
                    details: "Send detailed report with photos, progress update, next steps",
                    frequency: "After each visit",
                    icon: "📧"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-white/5 p-5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                    <div className="flex gap-4 items-start">
                      <div className="text-4xl">{item.icon}</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-lg">{item.activity}</h4>
                          <span className="text-xs bg-blue-600 px-2 py-1 rounded-full">{item.frequency}</span>
                        </div>
                        <p className="text-gray-300 text-sm">{item.details}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">Critical Construction Stages</h3>
                <div className="space-y-4">
                  {[
                    { stage: "Foundation", checks: "Soil compaction, reinforcement placement, concrete strength", duration: "2-4 weeks" },
                    { stage: "Structural Frame", checks: "Column alignment, beam levels, concrete curing", duration: "6-10 weeks" },
                    { stage: "Roofing", checks: "Waterproofing, tile alignment, flashing installation", duration: "2-3 weeks" },
                    { stage: "MEP Rough-in", checks: "Pipe routes, electrical conduits, HVAC ducts", duration: "3-5 weeks" },
                    { stage: "Finishes", checks: "Paint quality, tile work, fixture installation", duration: "6-8 weeks" },
                    { stage: "Final Inspection", checks: "Punch list completion, system testing, cleanup", duration: "1-2 weeks" }
                  ].map((phase, index) => (
                    <div key={index} className="bg-white/10 p-4 rounded-xl">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold">{phase.stage}</h4>
                        <span className="text-xs bg-white/20 px-3 py-1 rounded-full">{phase.duration}</span>
                      </div>
                      <p className="text-sm text-blue-100">{phase.checks}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-900 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">Construction Quality Standards</h3>
                <ul className="space-y-3">
                  {[
                    "All work must comply with NCA (National Construction Authority) standards",
                    "Materials verified against approved specifications before installation",
                    "Independent structural engineer inspections at critical stages",
                    "Photographic documentation of hidden work (foundations, MEP)",
                    "Water testing for plumbing before closing walls",
                    "Electrical testing and certification before final connection",
                    "Regular client updates via portal with photos and progress reports"
                  ].map((standard, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {standard}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">92%</div>
                <div className="text-sm text-gray-300">Projects Completed On Time</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-400 mb-2">88%</div>
                <div className="text-sm text-gray-300">Within Original Budget</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">Zero</div>
                <div className="text-sm text-gray-300">Major Structural Issues</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">100%</div>
                <div className="text-sm text-gray-300">Pass Final Inspections</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive FAQ with Categories */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Everything You Need to Know</h2>
            <p className="text-xl text-gray-600">Comprehensive answers to all your architectural questions</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { category: "Getting Started", count: 12, icon: "🚀" },
              { category: "Design Process", count: 15, icon: "✏️" },
              { category: "Costs & Payments", count: 18, icon: "💰" },
              { category: "Construction", count: 14, icon: "🏗️" },
              { category: "Approvals & Permits", count: 10, icon: "📋" },
              { category: "After Completion", count: 8, icon: "🎉" }
            ].map((cat, index) => (
              <button
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 text-left group"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                  <div>
                    <h3 className="font-bold text-lg">{cat.category}</h3>
                    <p className="text-sm text-gray-600">{cat.count} questions</p>
                  </div>
                </div>
                <div className="text-blue-600 font-semibold text-sm flex items-center gap-2">
                  View all
                  <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Most Asked Questions:</h3>

            {[
              {
                q: "How much does it cost to build a 3-bedroom house in Nairobi?",
                a: "Construction costs vary significantly based on location, quality, and finishes. For a standard 3-bedroom house (180-220 sqm) in Nairobi suburbs:\n\n• Basic quality: KES 35,000-45,000 per sqm (Total: KES 7-10M)\n• Standard quality: KES 45,000-60,000 per sqm (Total: KES 9-13M)\n• High-end quality: KES 60,000-85,000 per sqm (Total: KES 12-18M)\n\nThese figures include:\n- Foundation and structure\n- Roofing and finishes\n- Plumbing and electrical\n- Kitchen and bathroom fixtures\n\nNOT included:\n- Land cost\n- Architectural and engineering fees (10-15% additional)\n- External works (fencing, driveway, landscaping)\n- Furniture and appliances\n\nFor an accurate estimate for your specific project, schedule a free consultation where we'll review your requirements, site conditions, and preferences."
              },
              {
                q: "Do I need an architect if I already have a contractor?",
                a: "Yes, absolutely! While contractors execute the construction, architects provide critical services that contractors typically don't:\n\n**What Architects Do:**\n• Design your space for optimal functionality and aesthetics\n• Ensure compliance with building codes and regulations\n• Coordinate structural, electrical, and plumbing engineering\n• Process all county approvals and building permits\n• Create detailed construction drawings contractors need to build correctly\n• Supervise construction to ensure quality and design intent\n• Protect your interests with professional liability insurance\n\n**What Contractors Do:**\n• Execute the actual construction work\n• Manage laborers and subcontractors\n• Source and purchase materials\n• Follow the architect's drawings and specifications\n\n**The Ideal Team:**\nArchitect (design + approvals + supervision) + Contractor (construction execution) = Successful Project\n\nMany problems arise when clients skip the architect and rely only on contractors who may lack design expertise, regulatory knowledge, or professional accountability."
              },
              {
                q: "How long does the approval process take in Nairobi County?",
                a: "The approval timeline in Nairobi County typically ranges from 4-12 weeks, depending on project complexity:\n\n**Standard Residential (Single House):**\n• Document submission: Week 1\n• Initial review: 2-3 weeks\n• Revisions (if needed): 1-2 weeks\n• Final approval: 1-2 weeks\nTotal: 4-8 weeks\n\n**Commercial/Multi-Unit Buildings:**\n• Additional stakeholder consultations required\n• Environmental impact assessment (if applicable)\n• Fire safety review\n• Traffic impact study (for large projects)\nTotal: 8-12 weeks\n\n**Documents Required:**\n1. Approved architectural drawings (signed by registered architect)\n2. Structural drawings (signed by registered engineer)\n3. Plumbing and electrical drawings\n4. Title deed copy\n5. Site plan\n6. Environmental audit (for commercial)\n7. Professional indemnity insurance\n\n**Our Service:**\nWe handle the entire approval process as part of our architectural services:\n• Prepare all required documents\n• Submit application on your behalf\n• Follow up with county offices\n• Address any queries or revision requests\n• Collect approved permit\n\nMost delays occur due to incomplete documents or errors - our experience ensures smooth, efficient approvals."
              },
              {
                q: "What's the difference between 2D drawings and 3D renderings?",
                a: "Both are essential but serve very different purposes in architectural design:\n\n**2D Drawings (Construction Documents):**\n*Purpose:* Technical instructions for builders\n*What they show:*\n• Floor plans (room layouts, dimensions, door/window placement)\n• Elevations (exterior views from all sides)\n• Sections (cut-through views showing heights and levels)\n• Details (close-up construction methods)\n\n*Who uses them:*\nContractors, engineers, county approvers, quantity surveyors\n\n*Characteristics:*\n- Precise measurements and specifications\n- Technical symbols and notations\n- Black and white or minimal color\n- Not easy for non-professionals to visualize\n\n**3D Renderings (Visualizations):**\n*Purpose:* Show how the finished building will actually look\n*What they show:*\n• Photorealistic images with materials, colors, lighting\n• Different views (exterior, interior, aerial)\n• Landscaping and surroundings\n• Day/night scenes\n\n*Who uses them:*\nClients (for decision-making), marketing, presentations\n\n*Characteristics:*\n- Easy to understand for everyone\n- Help visualize final result before construction\n- Enable material and color decisions\n- Great for presentations to investors/lenders\n\n**What We Provide:**\n• Essential Package: Complete 2D drawings + basic 3D exteriors (2 views)\n• Premium Package: 2D drawings + photorealistic 3D (6+ views interior & exterior)\n• Executive Package: 2D drawings + 3D renderings + VR walkthrough\n\nThink of it this way: 2D drawings are the recipe, 3D renderings are the picture of the finished dish!"
              },
              {
                q: "Can you work with my budget constraints?",
                a: "Absolutely! Budget-conscious design is one of our specialties. Here's how we help maximize value:\n\n**Our Budget-Friendly Approach:**\n\n1. **Transparent Cost Planning**\n• Free preliminary budget estimate during consultation\n• Detailed cost breakdown before design begins\n• Value engineering to optimize every shilling\n• Clear explanation of cost implications for design decisions\n\n2. **Smart Design Strategies**\n• Efficient space planning (reduce wasted square meters)\n• Simple building shapes (complex shapes cost 15-25% more)\n• Standard material sizes (minimize cutting waste)\n• Strategic splurging (invest in visible areas, economize on hidden ones)\n• Local material sourcing (reduce transport costs)\n• Design for future expansion (start small, add later)\n\n3. **Phased Construction**\nBuild in stages if budget is limited:\n• Phase 1: Main structure + essential rooms\n• Phase 2: Additional rooms when funds available\n• Phase 3: Finishing touches and landscaping\n\n4. **Material Alternatives**\nWe present options at different price points:\n• Good: Functional, durable, budget-friendly\n• Better: Enhanced aesthetics and longevity\n• Best: Premium quality and finishes\nYou decide where to invest based on priorities!\n\n5. **Cost-Saving Examples**\n• Use ceramic tiles instead of marble (save 60%)\n• Paint instead of wallpaper (save 70%)\n• Concrete tiles vs clay tiles for roof (save 30%)\n• Standard windows vs custom designs (save 40%)\n\n**What We DON'T Compromise:**\n✗ Structural integrity\n✗ Safety standards\n✗ Building code compliance\n✗ Waterproofing and drainage\n✗ Foundation quality\n\n**Budget Range We Work With:**\n• Small renovations: From KES 500K\n• New residential: From KES 4M\n• Commercial projects: From KES 8M\n\nSchedule a consultation to discuss your specific budget - we'll design the best possible solution within your means!"
              },
              {
                q: "What happens if I want to make changes during construction?",
                a: "Design changes during construction are common, but they need proper management to avoid chaos. Here's our structured change process:\n\n**Minor Changes (No Structural Impact)**\nExamples: Paint colors, tile selection, fixture brands, cabinet layouts\n\nProcess:\n1. Client requests change via portal or email\n2. We assess cost and timeline impact (usually 1-2 days)\n3. Issue change order document with revised cost\n4. Client approves in writing\n5. Contractor implements change\n6. Update as-built drawings\n\nCost Impact: Usually 5-15% markup on materials/labor for disruption\nTimeline Impact: Minimal (1-3 days typically)\n\n**Major Changes (Structural/Layout)**\nExamples: Moving walls, adding rooms, changing roof design, relocating plumbing\n\nProcess:\n1. Formal change request submission\n2. Architect redesigns affected areas (3-7 days)\n3. Structural engineer review if needed\n4. Detailed cost estimate from contractor\n5. Timeline impact assessment\n6. Formal approval meeting\n7. Revised drawings issued\n8. County notification (if required)\n9. Construction proceeds\n\nCost Impact: 15-40% markup plus redesign fees\nTimeline Impact: 1-4 weeks depending on complexity\n\n**Change Order Fees:**\n• Architect redesign: KES 20,000-100,000 (based on scope)\n• Contractor markup: 15-25% for schedule disruption\n• Demolition of completed work: Full cost of removal + rebuild\n\n**Best Practices to Minimize Changes:**\n✓ Take time during design phase - unlimited revisions included!\n✓ Visit material showrooms before finalizing drawings\n✓ Review 3D renderings carefully\n✓ Build mock-ups of critical areas if uncertain\n✓ Finalize all decisions before construction starts\n\n**When Changes Make Sense:**\n✓ Better product becomes available\n✓ Discover cost savings opportunity\n✓ Correct unforeseen site condition\n✓ Client's needs genuinely change\n\n**When to Avoid Changes:**\n✗ Simple preference shifts\n✗ Lack of initial planning\n✗ Impulsive decisions\n✗ Trying to match neighbor's design\n\n**Our Commitment:**\nWe document every change meticulously to avoid disputes. You receive updated drawings reflecting all changes, ensuring smooth final inspections and future renovations."
              }
            ].map((faq, index) => (
              <details key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                <summary className="flex justify-between items-center cursor-pointer p-6 font-bold text-lg hover:bg-blue-50 transition-colors duration-300">
                  <span className="flex-1 pr-4">{faq.q}</span>
                  <svg className="w-6 h-6 text-blue-600 transform group-open:rotate-180 transition-transform duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-gray-700 leading-relaxed whitespace-pre-line border-t-2 border-gray-100 pt-6">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
            <p className="text-gray-600 mb-6">Can't find what you're looking for? Our team is ready to help!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
                Ask a Question
              </Link>
              <Link href="/meet" className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-xl font-bold border-2 border-blue-600 transition">
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Dashboard Features Deep Dive */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Your Personal Project Portal</h2>
            <p className="text-xl text-blue-200">Track every detail of your project in real-time</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="sticky top-24">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <h3 className="text-3xl font-bold mb-6">Dashboard Features</h3>

                <div className="space-y-6">
                  {[
                    {
                      feature: "Live Progress Tracking",
                      description: "See exactly what's happening at your site right now. Updated weekly with photos, completion percentages, and milestone tracking.",
                      icon: "📊",
                      benefits: ["Real-time status updates", "Photo documentation", "Milestone alerts", "Progress charts"]
                    },
                    {
                      feature: "Document Library",
                      description: "Access all project documents 24/7 from anywhere. Every drawing, contract, and report in one organized location.",
                      icon: "📁",
                      benefits: ["All drawings & plans", "Signed contracts", "Site reports", "Approval certificates"]
                    },
                    {
                      feature: "Budget Management",
                      description: "Complete transparency on every shilling spent. See invoices, payment schedules, and budget vs actual costs.",
                      icon: "💰",
                      benefits: ["Cost breakdown", "Payment tracking", "Invoice history", "Budget alerts"]
                    },
                    {
                      feature: "Direct Messaging",
                      description: "Chat directly with your architect and project manager. No more lost emails or phone tag.",
                      icon: "💬",
                      benefits: ["Instant messaging", "File sharing", "Read receipts", "Message history"]
                    },
                    {
                      feature: "Design Approval System",
                      description: "Review and approve designs digitally. Mark-up drawings, request changes, and sign-off with digital signatures.",
                      icon: "✅",
                      benefits: ["Digital approvals", "Drawing markup", "Revision tracking", "Approval history"]
                    },
                    {
                      feature: "Schedule Calendar",
                      description: "Know exactly what's happening when. Automated reminders for important milestones and decision points.",
                      icon: "📅",
                      benefits: ["Project timeline", "Milestone dates", "Inspection schedules", "Reminder notifications"]
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-white/5 p-6 rounded-xl hover:bg-white/10 transition-all duration-300 cursor-pointer group">
                      <div className="flex items-start gap-4 mb-3">
                        <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                        <div>
                          <h4 className="text-xl font-bold mb-2">{item.feature}</h4>
                          <p className="text-blue-200 text-sm mb-3">{item.description}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 ml-16">
                        {item.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs">
                            <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">Sample Dashboard View</h3>

                <div className="space-y-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-bold text-lg">Karen Residence Project</h4>
                      <span className="bg-green-500 px-3 py-1 rounded-full text-sm font-bold">On Track</span>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Overall Completion</span>
                          <span className="font-bold">67%</span>
                        </div>
                        <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                          <div className="bg-green-400 h-3 rounded-full transition-all duration-1000" style={{ width: '67%' }}></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/20 p-4 rounded-lg">
                          <div className="text-xs text-blue-200 mb-1">Budget Used</div>
                          <div className="font-bold">KES 6.8M / 10M</div>
                        </div>
                        <div className="bg-white/20 p-4 rounded-lg">
                          <div className="text-xs text-blue-200 mb-1">Days Remaining</div>
                          <div className="font-bold">45 days</div>
                        </div>
                      </div>

                      <div className="bg-white/20 p-4 rounded-lg">
                        <div className="text-xs text-blue-200 mb-2">Current Phase</div>
                        <div className="font-bold mb-2">MEP Installation</div>
                        <div className="flex gap-2 text-xs">
                          <span className="bg-blue-500 px-2 py-1 rounded">Plumbing: 80%</span>
                          <span className="bg-yellow-500 px-2 py-1 rounded">Electrical: 60%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white/10 p-4 rounded-xl text-center hover:bg-white/20 transition-colors duration-300 cursor-pointer">
                      <div className="text-3xl mb-2">📸</div>
                      <div className="text-xs text-blue-200">Site Photos</div>
                      <div className="font-bold text-lg">156</div>
                    </div>
                    <div className="bg-white/10 p-4 rounded-xl text-center hover:bg-white/20 transition-colors duration-300 cursor-pointer">
                      <div className="text-3xl mb-2">📋</div>
                      <div className="text-xs text-blue-200">Documents</div>
                      <div className="font-bold text-lg">24</div>
                    </div>
                    <div className="bg-white/10 p-4 rounded-xl text-center hover:bg-white/20 transition-colors duration-300 cursor-pointer">
                      <div className="text-3xl mb-2">💬</div>
                      <div className="text-xs text-blue-200">Messages</div>
                      <div className="font-bold text-lg">3</div>
                    </div>
                  </div>

                  <div className="bg-white/10 p-4 rounded-xl">
                    <h5 className="font-bold mb-3 flex items-center gap-2">
                      <span className="text-yellow-400">⚠️</span>
                      Action Required
                    </h5>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        Approve tile selection for bathrooms
                      </li>
                      <li className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        Review updated electrical plan
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Mobile App Available</h3>
                <p className="text-blue-200 mb-6">Access your project dashboard on the go. Available for iOS and Android.</p>

                <div className="flex gap-4 mb-6">
                  <button className="flex-1 bg-black hover:bg-gray-900 px-6 py-3 rounded-xl font-bold transition flex items-center justify-center gap-2">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    App Store
                  </button>
                  <button className="flex-1 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold transition flex items-center justify-center gap-2">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    Google Play
                  </button>
                </div>

                <Link href="/dashboard" className="block w-full bg-white text-blue-600 text-center py-4 rounded-xl font-bold hover:bg-blue-50 transition">
                  View Demo Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Certification Guide */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Green Building Certifications</h2>
            <p className="text-xl text-gray-600">Understand your options for sustainable building certification</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "LEED Certification",
                fullName: "Leadership in Energy and Environmental Design",
                levels: ["Certified", "Silver", "Gold", "Platinum"],
                cost: "KES 500K - 2M",
                timeline: "6-12 months",
                benefits: [
                  "20-30% energy savings",
                  "15-25% water savings",
                  "Higher property value (+10-15%)",
                  "Lower operating costs",
                  "Marketing advantage",
                  "Tax incentives available"
                ],
                requirements: [
                  "Minimum energy performance",
                  "Indoor air quality standards",
                  "Sustainable site development",
                  "Water efficiency",
                  "Materials and resources",
                  "Innovation in design"
                ],
                icon: "🌟",
                color: "green",
                projects: "5 LEED projects completed"
              },
              {
                name: "EDGE Certification",
                fullName: "Excellence in Design for Greater Efficiencies",
                levels: ["EDGE Certified", "EDGE Advanced"],
                cost: "KES 200K - 600K",
                timeline: "3-6 months",
                benefits: [
                  "20% reduction in energy",
                  "20% reduction in water",
                  "20% reduction in embodied energy",
                  "Lower certification cost vs LEED",
                  "IFC recognition",
                  "Green financing access"
                ],
                requirements: [
                  "20% improvement in 3 areas",
                  "Energy modeling",
                  "Water efficiency measures",
                  "Material selection",
                  "Third-party verification",
                  "As-built documentation"
                ],
                icon: "⚡",
                color: "blue",
                projects: "8 EDGE projects completed"
              },
              {
                name: "Green Star Africa",
                fullName: "Green Building Council Rating System",
                levels: ["4 Star", "5 Star", "6 Star"],
                cost: "KES 400K - 1.5M",
                timeline: "6-10 months",
                benefits: [
                  "Comprehensive sustainability",
                  "Africa-specific standards",
                  "International recognition",
                  "Operational cost savings",
                  "Tenant attraction",
                  "CSR credentials"
                ],
                requirements: [
                  "Management practices",
                  "Indoor environment quality",
                  "Energy efficiency",
                  "Transport access",
                  "Water conservation",
                  "Materials selection"
                ],
                icon: "⭐",
                color: "purple",
                projects: "3 Green Star projects"
              }
            ].map((cert, index) => (
              <div key={index} className={`bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 border-t-8 border-${cert.color}-500`}>
                <div className={`bg-gradient-to-r from-${cert.color}-600 to-${cert.color}-700 text-white p-6 text-center`}>
                  <div className="text-6xl mb-3">{cert.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{cert.name}</h3>
                  <p className="text-sm text-${cert.color}-100">{cert.fullName}</p>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="font-bold mb-3">Certification Levels:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.levels.map((level, idx) => (
                        <span key={idx} className={`bg-${cert.color}-100 text-${cert.color}-700 px-3 py-1 rounded-full text-xs font-semibold`}>
                          {level}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="text-xs text-gray-600 mb-1">Investment</div>
                      <div className="font-bold text-sm">{cert.cost}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="text-xs text-gray-600 mb-1">Timeline</div>
                      <div className="font-bold text-sm">{cert.timeline}</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-bold mb-3 text-sm">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {cert.benefits.slice(0, 4).map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                          <svg className={`w-4 h-4 text-${cert.color}-600 flex-shrink-0 mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`bg-${cert.color}-50 p-4 rounded-xl mb-4`}>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Our Experience:</div>
                    <div className={`text-sm font-bold text-${cert.color}-700`}>{cert.projects}</div>
                  </div>

                  <Link href="/services" className={`block w-full bg-gradient-to-r from-${cert.color}-600 to-${cert.color}-700 text-white text-center py-3 rounded-xl font-bold hover:from-${cert.color}-700 hover:to-${cert.color}-800 transition`}>
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <h3 className="text-3xl font-bold mb-8 text-center">Certification Comparison</h3>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left p-4 font-bold">Feature</th>
                    <th className="p-4 text-center font-bold text-green-700">LEED</th>
                    <th className="p-4 text-center font-bold text-blue-700">EDGE</th>
                    <th className="p-4 text-center font-bold text-purple-700">Green Star</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Global Recognition", leed: "✓✓✓", edge: "✓✓", greenstar: "✓✓✓" },
                    { feature: "Cost", leed: "High", edge: "Low-Medium", greenstar: "Medium-High" },
                    { feature: "Complexity", leed: "High", edge: "Medium", greenstar: "High" },
                    { feature: "Timeline", leed: "Long", edge: "Short", greenstar: "Medium-Long" },
                    { feature: "ROI Period", leed: "4-7 years", edge: "3-5 years", greenstar: "5-8 years" },
                    { feature: "Best For", leed: "High-end commercial", edge: "Residential & affordable", greenstar: "Large commercial" }
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                      <td className="p-4 font-semibold">{row.feature}</td>
                      <td className="p-4 text-center">{row.leed}</td>
                      <td className="p-4 text-center">{row.edge}</td>
                      <td className="p-4 text-center">{row.greenstar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl p-8 text-center">
              <h4 className="text-2xl font-bold mb-4">Ready to Go Green?</h4>
              <p className="mb-6">Our LEED Accredited Professionals will guide you through the entire certification process</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold hover:bg-green-50 transition">
                  Discuss Certification
                </Link>
                <Link href="/services" className="bg-green-700 border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-green-800 transition">
                  View Sustainable Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Handover & Post-Completion Support */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">After Construction: What Happens Next</h2>
            <p className="text-xl text-gray-600">Comprehensive handover process and ongoing support</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-3xl font-bold mb-8">Handover Process (Final 2 Weeks)</h3>

              <div className="space-y-6">
                {[
                  {
                    day: "Days 1-3",
                    title: "Pre-Final Inspection",
                    tasks: [
                      "Architect conducts detailed walkthrough",
                      "Create comprehensive punch list of all incomplete/defective items",
                      "Photograph all issues for documentation",
                      "Issue formal punch list to contractor"
                    ],
                    icon: "🔍"
                  },
                  {
                    day: "Days 4-10",
                    title: "Defects Correction",
                    tasks: [
                      "Contractor addresses all punch list items",
                      "Architect verifies completion of corrections",
                      "Re-inspect corrected items",
                      "Update punch list status"
                    ],
                    icon: "🔨"
                  },
                  {
                    day: "Day 11",
                    title: "Systems Testing",
                    tasks: [
                      "Test all electrical systems and fixtures",
                      "Verify plumbing - no leaks, proper pressure",
                      "Check HVAC functionality",
                      "Test security systems, gates, intercoms"
                    ],
                    icon: "⚡"
                  },
                  {
                    day: "Day 12",
                    title: "Deep Cleaning",
                    tasks: [
                      "Professional cleaning of entire property",
                      "Remove all construction debris",
                      "Clean windows, floors, fixtures",
                      "Final touch-ups on paint and finishes"
                    ],
                    icon: "✨"
                  },
                  {
                    day: "Day 13",
                    title: "Final Walkthrough with Client",
                    tasks: [
                      "Guided tour of completed project",
                      "Demonstrate how everything works",
                      "Answer all questions",
                      "Note any remaining concerns"
                    ],
                    icon: "🚶"
                  },
                  {
                    day: "Day 14",
                    title: "Official Handover",
                    tasks: [
                      "Transfer all keys, remotes, access codes",
                      "Provide all warranties and manuals",
                      "Issue Certificate of Completion",
                      "Final payment processing"
                    ],
                    icon: "🎉"
                  }
                ].map((phase, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border-l-4 border-blue-600 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-4xl">{phase.icon}</div>
                      <div>
                        <div className="text-sm font-semibold text-blue-600 mb-1">{phase.day}</div>
                        <h4 className="text-xl font-bold mb-3">{phase.title}</h4>
                      </div>
                    </div>
                    <ul className="space-y-2 ml-16">
                      {phase.tasks.map((task, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-8">What You Receive at Handover</h3>

              <div className="space-y-4 mb-8">
                {[
                  {
                    category: "Documentation Package",
                    items: [
                      "As-built architectural drawings (showing actual construction)",
                      "As-built structural drawings",
                      "As-built MEP drawings",
                      "Approved building permit & occupancy certificate",
                      "All approval letters from county",
                      "Material warranties (roofing, waterproofing, etc.)",
                      "Equipment manuals (HVAC, water heater, etc.)"
                    ],
                    color: "blue"
                  },
                  {
                    category: "Operational Information",
                    items: [
                      "Electrical panel diagram with circuit labels",
                      "Plumbing system layout with shut-off valve locations",
                      "Water tank capacity and pump specifications",
                      "Generator operation manual (if applicable)",
                      "Security system codes and user manual",
                      "Gate/door remote controls",
                      "Contact list for all systems (electrician, plumber, etc.)"
                    ],
                    color: "green"
                  },
                  {
                    category: "Maintenance Guidelines",
                    items: [
                      "Recommended maintenance schedule",
                      "Cleaning instructions for special finishes",
                      "Filter replacement schedule (HVAC, water)",
                      "Warranty claim procedures",
                      "Emergency contact numbers",
                      "Seasonal maintenance checklist"
                    ],
                    color: "purple"
                  }
                ].map((pkg, index) => (
                  <div key={index} className={`bg-${pkg.color}-50 rounded-2xl p-6 border-2 border-${pkg.color}-200`}>
                    <h4 className={`text-xl font-bold mb-4 text-${pkg.color}-900`}>{pkg.category}</h4>
                    <ul className="space-y-2">
                      {pkg.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <svg className={`w-4 h-4 text-${pkg.color}-600 flex-shrink-0 mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">1-Year Warranty Coverage</h3>
                <p className="mb-6">We stand behind our work with comprehensive warranty protection:</p>

                <div className="space-y-3 mb-6">
                  {[
                    "Structural defects: Full coverage",
                    "Waterproofing failures: Complete repair",
                    "Electrical/plumbing defects: Parts & labor",
                    "Finishing defects: Touch-ups & corrections",
                    "Door/window operation: Adjustment & repair",
                    "Paint defects: Repainting affected areas"
                  ].map((coverage, index) => (
                    <div key={index} className="flex items-center gap-3 bg-white/20 p-3 rounded-lg">
                      <svg className="w-5 h-5 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-sm">{coverage}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white/20 p-4 rounded-lg">
                  <p className="text-sm"><strong>Exclusions:</strong> Normal wear & tear, client-caused damage, modifications by others, and issues from lack of maintenance are not covered.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">Ongoing Support Services</h3>
                <p className="text-blue-100 mb-6">Our relationship doesn't end at handover. We're here for the life of your building.</p>

                <div className="space-y-4">
                  {[
                    {
                      service: "Quarterly Check-ins (Year 1)",
                      description: "We schedule follow-up visits at 3, 6, 9, and 12 months to ensure everything is working perfectly."
                    },
                    {
                      service: "Warranty Support",
                      description: "Fast response to any warranty claims. Most issues resolved within 48-72 hours."
                    },
                    {
                      service: "Future Renovation Planning",
                      description: "Planning an addition or renovation? We already know your building inside-out."
                    },
                    {
                      service: "Priority Service",
                      description: "Past clients get priority scheduling for any new projects or consultations."
                    }
                  ].map((service, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm p-5 rounded-xl">
                      <h4 className="font-bold text-lg mb-2">{service.service}</h4>
                      <p className="text-blue-100 text-sm">{service.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h4 className="text-2xl font-bold mb-6">Need Help After Handover?</h4>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
                    <div className="text-4xl">📞</div>
                    <div>
                      <div className="font-bold">Emergency Hotline</div>
                      <a href="tel:+254700999888" className="text-yellow-300 font-bold">+254 700 999 888</a>
                      <div className="text-xs text-blue-200">24/7 for urgent issues</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
                    <div className="text-4xl">📧</div>
                    <div>
                      <div className="font-bold">Support Email</div>
                      <a href="mailto:support@apteconsolutions.com" className="text-yellow-300">support@apteconsolutions.com</a>
                      <div className="text-xs text-blue-200">Response within 24 hours</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
                    <div className="text-4xl">💬</div>
                    <div>
                      <div className="font-bold">Client Portal</div>
                      <div className="text-blue-200 text-sm">Log in to submit maintenance requests and track warranty claims</div>
                    </div>
                  </div>
                </div>

                <Link href="/dashboard" className="block w-full bg-white text-blue-600 text-center py-4 rounded-xl font-bold hover:bg-blue-50 transition">
                  Access Support Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Contact Information Hub */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">Multiple ways to reach our team across East Africa</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                office: "Nairobi Headquarters",
                address: "Ring Road Parklands, Westlands",
                city: "Nairobi, Kenya",
                phone: "+254 700 123 456",
                email: "nairobi@apteconsolutions.com",
                hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-2PM",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
                services: ["Full architectural design", "Construction management", "BIM services", "Sustainability consulting"]
              },
              {
                office: "Mombasa Office",
                address: "Links Road, Nyali",
                city: "Mombasa, Kenya",
                phone: "+254 711 234 567",
                email: "mombasa@apteconsolutions.com",
                hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-1PM",
                image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
                services: ["Residential design", "Coastal architecture", "Site visits", "Client consultations"]
              },
              {
                office: "Kisumu Office",
                address: "Oginga Odinga Road, Milimani",
                city: "Kisumu, Kenya",
                phone: "+254 722 345 678",
                email: "kisumu@apteconsolutions.com",
                hours: "Mon-Fri: 8AM-5PM",
                image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&h=400&fit=crop",
                services: ["Design consultation", "Project supervision", "Permit processing", "Local expertise"]
              }
            ].map((office, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={office.image}
                    alt={office.office}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold">{office.office}</h3>
                    <p className="text-sm text-blue-200">{office.city}</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <div>
                        <div className="font-semibold text-sm">{office.address}</div>
                        <div className="text-xs text-gray-600">{office.city}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition">
                        {office.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <a href={`mailto:${office.email}`} className="text-sm text-gray-700 hover:text-blue-600 transition break-all">
                        {office.email}
                      </a>
                    </div>

                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div className="text-sm text-gray-600">{office.hours}</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-bold text-sm mb-3">Services Available:</h4>
                    <div className="flex flex-wrap gap-2">
                      {office.services.map((service, idx) => (
                        <span key={idx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-semibold">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Link href="/contact" className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-bold transition">
                      Schedule Visit
                    </Link>
                    <a href={`https://maps.google.com/?q=${office.address}, ${office.city}`} target="_blank" rel="noopener noreferrer" className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 text-center py-3 rounded-xl font-bold transition">
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6">Department Contacts</h3>
              <div className="space-y-4">
                {[
                  { dept: "General Inquiries", email: "info@apteconsolutions.com", phone: "+254 700 123 456" },
                  { dept: "New Projects", email: "sales@apteconsolutions.com", phone: "+254 711 234 567" },
                  { dept: "Existing Clients", email: "support@apteconsolutions.com", phone: "+254 722 345 678" },
                  { dept: "Careers", email: "careers@apteconsolutions.com", phone: "+254 733 456 789" },
                  { dept: "Media & Press", email: "media@apteconsolutions.com", phone: "+254 744 567 890" },
                  { dept: "Emergency Support", email: "emergency@apteconsolutions.com", phone: "+254 700 999 888" }
                ].map((contact, index) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors duration-300">
                    <div>
                      <div className="font-bold text-sm mb-1">{contact.dept}</div>
                      <a href={`mailto:${contact.email}`} className="text-xs text-blue-600 hover:underline">{contact.email}</a>
                    </div>
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
                      Call
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6">Connect on Social Media</h3>
              <p className="text-blue-100 mb-6">Follow us for design inspiration, project updates, and architectural insights</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { platform: "Facebook", icon: "📘", handle: "@AptecconSolutions", followers: "12.5K" },
                  { platform: "Instagram", icon: "📷", handle: "@apteconsolutions", followers: "18.2K" },
                  { platform: "LinkedIn", icon: "💼", handle: "Aptecon Solutions", followers: "8.3K" },
                  { platform: "Twitter", icon: "🐦", handle: "@Aptecon_KE", followers: "5.7K" }
                ].map((social, index) => (
                  <a key={index} href="#" className="bg-white/10 backdrop-blur-sm p-4 rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                    <div className="text-4xl mb-2">{social.icon}</div>
                    <div className="font-bold">{social.platform}</div>
                    <div className="text-xs text-blue-200 mb-1">{social.handle}</div>
                    <div className="text-xs font-semibold">{social.followers} followers</div>
                  </a>
                ))}
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold mb-4">Subscribe to Our Newsletter</h4>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition">
                    Subscribe
                  </button>
                </div>
                <p className="text-xs text-blue-200 mt-3">Monthly updates on projects, tips, and industry news</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Comprehensive CTA */}
      <section></section>
      {/* Final Comprehensive CTA */}
      <section className="relative py-32 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>
      </section>

      <div></div> className="relative max-w-6xl mx-auto px-4"
      <div className="text-center mb-12">
        <div className="inline-block bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full mb-6 animate-bounce">
          <span className="font-bold text-lg">🎉 Start Your Project Today</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          Transform Your Vision Into<br />
          <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
            Architectural Reality
          </span>
        </h2>

        <p className="text-2xl md:text-3xl text-blue-100 mb-6 leading-relaxed max-w-4xl mx-auto">
          Join 300+ satisfied clients who trusted Aptecon Solutions to design and build their dream spaces
        </p>

        <p className="text-xl text-purple-200 mb-12 max-w-3xl mx-auto">
          From initial consultation to final handover - we're with you every step of the way
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
        <Link href="/contact" className="group bg-white text-blue-600 px-12 py-6 rounded-2xl text-xl font-bold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Start Free Consultation
          <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>

        <Link href="/meet" className="bg-purple-700 border-3 border-white text-white px-12 py-6 rounded-2xl text-xl font-bold hover:bg-purple-800 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Book Virtual Meeting
        </Link>

        <Link href="/projects" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-12 py-6 rounded-2xl text-xl font-bold hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-3">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          View Portfolio
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {[
          { icon: "✅", label: "Free Consultation", desc: "No obligation, no cost" },
          { icon: "📋", label: "Custom Quote", desc: "Tailored to your budget" },
          { icon: "🏆", label: "Award-Winning", desc: "15+ industry awards" },
          { icon: "🛡️", label: "1-Year Warranty", desc: "Complete protection" }
        ].map((benefit, index) => (
          <div key={index} className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-5xl mb-3">{benefit.icon}</div>
            <div className="font-bold text-lg mb-1">{benefit.label}</div>
            <div className="text-sm text-blue-200">{benefit.desc}</div>
          </div>
        ))}
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 mb-12">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-6xl font-bold bg-gradient-to-r from-yellow-200 to-orange-200 bg-clip-text text-transparent">
              500+
            </div>
            <div className="text-sm text-blue-200">Projects Completed</div>
            <div className="text-xs text-gray-400">Across East Africa</div>
          </div>
        </div>
      </div>


      <div className="space-y-2">
        <div className="text-6xl font-bold bg-gradient-to-r from-green-200 to-emerald-200 bg-clip-text text-transparent">
          {/* You can put a number or text here */}
        </div>
        <div className="text-sm text-blue-200">Another Metric</div>
        <div className="text-xs text-gray-400">Supporting detail</div>
      </div>


      {/* Final CTA with Image */}
      <section className="relative py-32 bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop"
            alt="Background"
            fill
            className="object-cover opacity-20"
          />
        </div>
      </section>

      <section className="relative py-32 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Your Dream Space Awaits
          </h2>
          <p className="text-2xl text-gray-300 mb-12">
            Let's transform your vision into architectural reality
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 rounded-xl text-xl font-bold transition transform hover:scale-105 shadow-2xl">
              Get Started Today
            </Link>
            <Link href="/projects" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white px-12 py-6 rounded-xl text-xl font-bold transition">
              Explore Our Work
            </Link>
          </div>
          <p className="text-gray-400 mt-8">
            Join 300+ satisfied clients who trusted Aptecon with their projects
          </p>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">
              Trusted by hundreds of satisfied clients
            </p>
          </div>

          <div className="relative bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-opacity duration-500 ${index === currentTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0 p-8 md:p-12'
                  }`}
              >
                <div className="flex flex-col items-center text-center">
                  <svg className="w-16 h-16 text-blue-600 mb-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>

                  <p className="text-xl md:text-2xl text-gray-700 mb-8 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-lg">{testimonial.author}</p>
                      <p className="text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition transform hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition transform hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition ${index === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-300'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8">
            Let's discuss how we can bring your architectural vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
            >
              Get in Touch
            </Link>
            <Link
              href="/meet"
              className="bg-blue-700 hover:bg-blue-800 text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
            >
              Schedule Virtual Meeting
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
} {/* Comprehensive Site Search Hub */ }
<section className="py-20 bg-gradient-to-br from-slate-100 to-blue-100">
  <div className="max-w-7xl mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-6xl font-bold mb-4">Search Our Website</h2>
      <p className="text-xl text-gray-600">Find projects, services, resources, and information instantly</p>
    </div>

    <div className="max-w-4xl mx-auto">
      {/* Main Search Box */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4 text-center">What are you looking for?</h3>

          {/* Google Custom Search */}
          <div className="gcse-search-wrapper">
            <script async src="https://cse.google.com/cse.js?cx=1469d72168991404d"></script>
            <div className="gcse-search"></div>
          </div>
        </div>

        {/* Quick Search Categories */}
        <div className="mt-8 pt-8 border-t-2 border-gray-200">
          <h4 className="font-bold mb-4 text-center text-gray-700">Popular Searches:</h4>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "House Designs",
              "Construction Costs",
              "Floor Plans",
              "Sustainable Building",
              "LEED Certification",
              "Portfolio",
              "Contact Us",
              "Building Permits",
              "3D Renderings",
              "Payment Plans"
            ].map((term, index) => (
              <button
                key={index}
                onClick={() => {
                  const searchBox = document.querySelector('.gsc-input input');
                  if (searchBox && searchBox instanceof HTMLInputElement) {
                    searchBox.value = term;
                    searchBox.dispatchEvent(new Event('input', { bubbles: true }));
                  }
                }}
                className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search Tips & Categories */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <div className="text-4xl mb-4">🏠</div>
          <h3 className="text-xl font-bold mb-3">Design & Projects</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/projects">View All Projects</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/services">Design Services</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/dashboard">Floor Plan Designer</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/dashboard">3D Viewer</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/projects">Before & After Gallery</Link>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <div className="text-4xl mb-4">💰</div>
          <h3 className="text-xl font-bold mb-3">Cost & Planning</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/dashboard">Cost Calculator</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/services">Service Packages</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/contact">Get a Quote</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/services">Payment Plans</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/services">Budget Templates</Link>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <div className="text-4xl mb-4">📚</div>
          <h3 className="text-xl font-bold mb-3">Resources & Help</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/blog">Blog & Articles</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/services">Building Guide</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/contact">FAQ</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/services">Download Resources</Link>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition">
              <Link href="/contact">Contact Support</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Search Tips */}
      <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8">
        <h3 className="text-2xl font-bold mb-4">Search Tips</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Get Better Results:
            </h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>• Use specific terms: "3-bedroom house Karen" instead of just "house"</li>
              <li>• Search by service: "construction management", "LEED certification"</li>
              <li>• Look for locations: "Nairobi office", "Mombasa projects"</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Can't Find Something?
            </h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>• Try different keywords or synonyms</li>
              <li>• Use our quick category buttons above</li>
              <li>• <Link href="/contact" className="underline font-semibold hover:text-yellow-200">Contact us directly</Link> for personalized help</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Add custom CSS for Google Search styling */ }
<style jsx global>{`
  /* Google Custom Search Styling */
  .gcse-search-wrapper {
    background: #f8fafc;
    border-radius: 16px;
    padding: 20px;
  }

  .gsc-control-cse {
    background: transparent !important;
    border: none !important;
    padding: 0 !important;
  }

  .gsc-search-box {
    margin-bottom: 0 !important;
  }

  .gsc-input-box {
    border: 3px solid #3b82f6 !important;
    border-radius: 12px !important;
    background: white !important;
    padding: 12px 20px !important;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1) !important;
  }

  .gsc-input-box:focus-within {
    border-color: #8b5cf6 !important;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1) !important;
  }

  .gsc-input input {
    font-size: 16px !important;
    font-weight: 500 !important;
    color: #1f2937 !important;
  }

  .gsc-search-button {
    background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%) !important;
    border: none !important;
    border-radius: 10px !important;
    padding: 12px 24px !important;
    margin-left: 8px !important;
    transition: all 0.3s ease !important;
  }

  .gsc-search-button:hover {
    transform: scale(1.05) !important;
    box-shadow: 0 8px 16px rgba(59, 130, 246, 0.3) !important;
  }

  .gsc-search-button svg {
    fill: white !important;
  }

  .gsc-results-wrapper-overlay {
    border-radius: 16px !important;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1) !important;
    margin-top: 16px !important;
  }

  .gsc-result {
    padding: 20px !important;
    border-bottom: 1px solid #e5e7eb !important;
    transition: background 0.2s ease !important;
  }

  .gsc-result:hover {
    background: #f9fafb !important;
  }

  .gs-title {
    font-size: 18px !important;
    font-weight: 700 !important;
    color: #2563eb !important;
    text-decoration: none !important;
  }

  .gs-title:hover {
    color: #8b5cf6 !important;
    text-decoration: underline !important;
  }

  .gs-snippet {
    color: #4b5563 !important;
    line-height: 1.6 !important;
    margin-top: 8px !important;
  }

  .gsc-url-top {
    color: #059669 !important;
    font-size: 14px !important;
  }

  .gsc-completion-container {
    border-radius: 12px !important;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1) !important;
    margin-top: 8px !important;
  }

  .gsc-completion-snippet {
    padding: 12px 16px !important;
    transition: background 0.2s ease !important;
  }

  .gsc-completion-snippet:hover {
    background: #eff6ff !important;
  }

  /* Mobile responsive */
  @media (max-width: 768px) {
    .gsc-input-box {
      padding: 10px 16px !important;
    }

    .gsc-search-button {
      padding: 10px 20px !important;
      margin-top: 8px !important;
      margin-left: 0 !important;
      width: 100% !important;
    }
  }

  /* Loading animation */
  .gsc-loading-fade {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`}</style>