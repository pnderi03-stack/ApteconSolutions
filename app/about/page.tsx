'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function AboutPage() {
    const [activeTimeline, setActiveTimeline] = useState(2024)
    const [selectedTeamMember, setSelectedTeamMember] = useState<any>(null)
    const [showVideoModal, setShowVideoModal] = useState(false)
    const [showContactModal, setShowContactModal] = useState(false)
    const [showPartnershipForm, setShowPartnershipForm] = useState(false)
    const [showNewsletterForm, setShowNewsletterForm] = useState(false)
    const [activeOffice, setActiveOffice] = useState('nairobi')
    const [activeCertification, setActiveCertification] = useState('all')
    const [activeService, setActiveService] = useState('all')
    const [activeProjectType, setActiveProjectType] = useState('all')
    const [activeValue, setActiveValue] = useState('all')
    const [activeTechnology, setActiveTechnology] = useState('all')
    const [activeAwardCategory, setActiveAwardCategory] = useState('all')
    const [activeCommunityInitiative, setActiveCommunityInitiative] = useState('all')
    const [activeTrainingProgram, setActiveTrainingProgram] = useState('all')
    const [activeInnovationArea, setActiveInnovationArea] = useState('all')
    const [activeSustainabilityMetric, setActiveSustainabilityMetric] = useState('all')
    const [activeDesignPhilosophy, setActiveDesignPhilosophy] = useState('all')
    const [activeClientSector, setActiveClientSector] = useState('all')
    const [activeQualityStandard, setActiveQualityStandard] = useState('all')
    const [activeSafetyProtocol, setActiveSafetyProtocol] = useState('all')
    const [activeDiversityInitiative, setActiveDiversityInitiative] = useState('all')

    const [contactData, setContactData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })

    const [partnershipData, setPartnershipData] = useState({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        partnershipType: '',
        description: ''
    })

    const [newsletterEmail, setNewsletterEmail] = useState('')

    const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setContactData({ ...contactData, [e.target.name]: e.target.value })
    }

    const handlePartnershipChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setPartnershipData({ ...partnershipData, [e.target.name]: e.target.value })
    }

    const handleContactSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        alert('✅ Message sent! We will contact you within 24 hours.')
        setShowContactModal(false)
        setContactData({ name: '', email: '', phone: '', subject: '', message: '' })
    }

    const handlePartnershipSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        alert('✅ Partnership inquiry submitted! Our business development team will contact you within 48 hours.')
        setShowPartnershipForm(false)
        setPartnershipData({ companyName: '', contactPerson: '', email: '', phone: '', partnershipType: '', description: '' })
    }

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        alert('✅ Subscribed! Check your email for confirmation.')
        setShowNewsletterForm(false)
        setNewsletterEmail('')
    }

    return (
        <main className="min-h-screen bg-white pt-20">

            {/* ==================== SECTION 1: HERO ==================== */}
            <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-32 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full filter blur-3xl animate-pulse"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 text-center">
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full mb-8 border-2 border-white/30 animate-fadeIn">
                        <span className="font-black text-2xl">✨ Transforming Africa's Skyline Since 2009</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight animate-slideUp">We Are Aptecon Solutions</h1>
                    <p className="text-3xl mb-12 font-bold opacity-95 max-w-5xl mx-auto animate-slideUp delay-200">
                        Kenya's Premier Architectural Firm • Award-Winning Designs • 500+ Projects • Sustainable Innovation
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slideUp delay-300">
                        <button onClick={() => setShowVideoModal(true)} className="bg-white text-blue-600 px-12 py-7 rounded-3xl font-black text-2xl hover:bg-blue-50 transition transform hover:scale-110 shadow-2xl flex items-center justify-center gap-4">
                            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            Watch Our Story
                        </button>
                        <button onClick={() => document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white/10 backdrop-blur-sm border-3 border-white text-white px-12 py-7 rounded-3xl font-black text-2xl hover:bg-white/20 transition transform hover:scale-110">
                            Discover More ↓
                        </button>
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 2: STATS ==================== */}
            <section className="max-w-7xl mx-auto px-4 -mt-20 relative z-10 mb-32">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {[
                        { number: '15+', label: 'Years Excellence', icon: '⭐', color: 'from-blue-500 to-blue-600' },
                        { number: '500+', label: 'Projects Completed', icon: '🏗️', color: 'from-green-500 to-green-600' },
                        { number: '120+', label: 'Team Members', icon: '👥', color: 'from-purple-500 to-purple-600' },
                        { number: '50+', label: 'Awards Won', icon: '🏆', color: 'from-yellow-500 to-yellow-600' },
                        { number: '98%', label: 'Client Satisfaction', icon: '💯', color: 'from-pink-500 to-pink-600' }
                    ].map((stat, index) => (
                        <div key={index} className={`bg-gradient-to-br ${stat.color} text-white rounded-3xl shadow-2xl p-10 text-center transform hover:scale-110 transition animate-fadeIn delay-${index * 100}ms`}>
                            <div className="text-6xl mb-4 animate-bounce">{stat.icon}</div>
                            <div className="text-5xl font-black mb-3">{stat.number}</div>
                            <div className="text-lg font-bold">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== SECTION 3: OUR STORY ==================== */}
            <section id="our-story" className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">📖 Our Story</h2>
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl animate-fadeIn">
                        <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop" alt="Story" fill className="object-cover" />
                    </div>
                    <div className="space-y-8 animate-slideUp delay-200">
                        {[
                            { year: '2009', title: 'The Beginning', desc: 'Founded by Dr. James Mwangi with 3 passionate architects in a small Nairobi office, driven by a vision to transform East African architecture.', color: 'blue' },
                            { year: '2015', title: 'Sustainable Pioneer', desc: 'Achieved Kenya\'s first LEED Platinum certification. Expanded operations to Mombasa and Kisumu, establishing regional presence.', color: 'green' },
                            { year: '2024', title: 'Regional Leader', desc: '120+ professionals across 6 countries. 500+ completed projects. Recognized as East Africa\'s most innovative architectural firm.', color: 'purple' }
                        ].map((item, index) => (
                            <div key={index} className={`bg-${item.color}-50 border-l-8 border-${item.color}-600 p-8 rounded-r-3xl hover:scale-105 transition animate-fadeIn delay-${(index + 3) * 100}ms`}>
                                <h3 className="text-3xl font-black text-gray-900 mb-4">{item.year} - {item.title}</h3>
                                <p className="text-gray-800 font-bold text-xl">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 4: MISSION & VALUES ==================== */}
            <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🎯 Mission, Vision & Core Values</h2>
                    <div className="grid md:grid-cols-3 gap-10 mb-20">
                        {[
                            { icon: '🎯', title: 'Our Mission', text: 'To deliver innovative, sustainable architectural solutions that enhance communities, respect the environment, and create lasting value across Africa.' },
                            { icon: '🔭', title: 'Our Vision', text: 'To be Africa\'s most respected and influential architectural firm by 2030, recognized globally for excellence, sustainability, and transformative design.' },
                            { icon: '💡', title: 'Our Purpose', text: 'Creating spaces where people thrive, communities flourish, and the environment is protected. Building legacies of sustainable, beautiful architecture.' }
                        ].map((item, index) => (
                            <div key={index} className="bg-white rounded-3xl p-10 shadow-2xl hover:scale-105 transition animate-fadeIn delay-${index * 100}ms">
                                <div className="text-7xl mb-6 text-center animate-bounce">{item.icon}</div>
                                <h3 className="text-3xl font-black text-center mb-6">{item.title}</h3>
                                <p className="text-gray-800 font-bold text-xl text-center">{item.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mb-12 animate-slideUp delay-300">
                        <h3 className="text-4xl font-black mb-6 text-gray-900">Our Core Values</h3>
                        <p className="text-gray-700 font-bold text-xl max-w-3xl mx-auto">
                            These principles guide every decision we make and every project we undertake
                        </p>
                    </div>
                    <div className="grid md:grid-cols-5 gap-8">
                        {[
                            { value: 'Integrity', icon: '🛡️', desc: 'Unwavering honesty and ethical conduct in all our work' },
                            { value: 'Innovation', icon: '💡', desc: 'Pushing boundaries with creative, forward-thinking solutions' },
                            { value: 'Excellence', icon: '⭐', desc: 'Uncompromising quality in design, execution, and service' },
                            { value: 'Sustainability', icon: '🌍', desc: 'Environmental stewardship and sustainable practices' },
                            { value: 'Collaboration', icon: '🤝', desc: 'Partnership with clients, communities, and team members' }
                        ].map((item, index) => (
                            <div key={index} className="bg-white rounded-3xl p-8 text-center shadow-xl hover:scale-110 transition animate-fadeIn delay-${(index + 3) * 100}ms">
                                <div className="text-6xl mb-6 animate-bounce">{item.icon}</div>
                                <h3 className="text-2xl font-black mb-3">{item.value}</h3>
                                <p className="text-gray-700 font-bold">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 5: TIMELINE ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">📅 Our 15-Year Journey</h2>
                <div className="flex justify-center gap-4 mb-16 flex-wrap animate-fadeIn">
                    {[2009, 2012, 2015, 2018, 2020, 2022, 2024].map(year => (
                        <button key={year} onClick={() => setActiveTimeline(year)} className={`px-8 py-4 rounded-2xl font-black text-xl transition transform hover:scale-110 ${activeTimeline === year ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl scale-110' : 'bg-gray-100 text-gray-700'}`}>
                            {year}
                        </button>
                    ))}
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-16 shadow-2xl animate-fadeIn">
                    {activeTimeline === 2009 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-5xl font-black mb-8">🌟 2009 - The Foundation</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {[
                                    'Company founded January 15, 2009 by Dr. James Mwangi',
                                    'First office established in Westlands, Nairobi (500 sq ft)',
                                    'Original team of 3 passionate architects',
                                    'First project: Karen residential home (won local design award)',
                                    'Vision: Transform East African architecture through innovation'
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-blue-600">
                                        <p className="text-gray-800 font-bold text-xl">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {activeTimeline === 2012 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-5xl font-black mb-8">🏢 2012 - First Major Expansion</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {[
                                    'Moved to larger office in Westlands (2,000 sq ft)',
                                    'Team expanded to 15 professionals',
                                    'First commercial project: Nairobi Business Center',
                                    'Introduced 3D visualization services',
                                    'Won "Emerging Architectural Firm" award'
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-green-600">
                                        <p className="text-gray-800 font-bold text-xl">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {activeTimeline === 2015 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-5xl font-black mb-8">🌱 2015 - Sustainability Pioneer</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {[
                                    'Achieved Kenya\'s first LEED Platinum building certification',
                                    'Expanded operations to Mombasa and Kisumu',
                                    'Won "Best Architecture Firm" award at Kenya Property Awards',
                                    'Team grew to 50+ professionals',
                                    'Launched sustainability consulting division'
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-purple-600">
                                        <p className="text-gray-800 font-bold text-xl">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {activeTimeline === 2018 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-5xl font-black mb-8">🌍 2018 - Regional Expansion</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {[
                                    'Opened offices in Dar es Salaam and Kampala',
                                    'Completed 200th project milestone',
                                    'Launched Aptecon Academy for architectural training',
                                    'Introduced VR design studio for client presentations',
                                    'Won international design competition in Dubai'
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-yellow-600">
                                        <p className="text-gray-800 font-bold text-xl">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {activeTimeline === 2020 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-5xl font-black mb-8">💻 2020 - Digital Transformation</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {[
                                    'Pioneered AI integration in architectural design process',
                                    'Launched VR/AR design studio for immersive client experiences',
                                    'Designed and built COVID-19 isolation centers across Kenya',
                                    'Team reached 100+ members despite pandemic challenges',
                                    'Won "Digital Innovation in Architecture" award'
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-pink-600">
                                        <p className="text-gray-800 font-bold text-xl">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {activeTimeline === 2022 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-5xl font-black mb-8">🏆 2022 - Industry Leadership</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {[
                                    'Celebrated 400th completed project',
                                    'Opened office in Kigali, Rwanda (6th country)',
                                    'Launched Aptecon Foundation for community development',
                                    'Achieved carbon-neutral operations target',
                                    'Named "Employer of Choice" in East Africa'
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-blue-600">
                                        <p className="text-gray-800 font-bold text-xl">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {activeTimeline === 2024 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-5xl font-black mb-8">🚀 2024 - Present Day Excellence</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {[
                                    '500+ projects completed across 6 countries',
                                    '120+ professional team including 45 licensed architects',
                                    'Operating in Kenya, Tanzania, Uganda, Rwanda, Ethiopia, South Sudan',
                                    'Vision 2030: Becoming Africa\'s leading architectural firm',
                                    'Pioneering smart city developments and sustainable urban planning'
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-purple-600">
                                        <p className="text-gray-800 font-bold text-xl">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* ==================== SECTION 6: LEADERSHIP TEAM ==================== */}
            <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">👥 Our Leadership Team</h2>
                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            { name: 'Dr. James Mwangi', role: 'CEO & Founder', exp: '20+ years', edu: 'PhD in Architecture, MIT', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', bio: 'Visionary leader who founded Aptecon in 2009 with a mission to transform East African architecture through sustainable innovation.' },
                            { name: 'Eng. Sarah Kamau', role: 'Chief Architect', exp: '15+ years', edu: 'MSc Architecture, University of Nairobi', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', bio: 'Award-winning architect specializing in sustainable residential design and LEED certification.' },
                            { name: 'David Ochieng', role: 'Chief Operating Officer', exp: '12+ years', edu: 'MBA, Strathmore Business School', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop', bio: 'Operations expert who ensures seamless project execution and client satisfaction across all projects.' },
                            { name: 'Mary Wanjiru', role: 'Sustainability Director', exp: '10+ years', edu: 'MSc Sustainable Design, UCL London', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop', bio: 'Pioneer in green building practices, leading our sustainability initiatives and LEED certifications.' },
                            { name: 'John Kimani', role: 'Chief Technology Officer', exp: '8+ years', edu: 'MSc Computer Science, Stanford University', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop', bio: 'Technology innovator integrating AI, VR, and cutting-edge tools into our design processes.' },
                            { name: 'Grace Mutua', role: 'Chief Financial Officer', exp: '14+ years', edu: 'CPA, MBA Finance', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop', bio: 'Financial strategist ensuring sustainable growth and optimal resource allocation across projects.' }
                        ].map((leader, index) => (
                            <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition cursor-pointer animate-fadeIn delay-${index * 100}ms" onClick={() => setSelectedTeamMember(leader)}>
                                <div className="relative h-96">
                                    <Image src={leader.img} alt={leader.name} fill className="object-cover" />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-3xl font-black mb-2">{leader.name}</h3>
                                    <p className="text-blue-600 font-bold text-xl mb-4">{leader.role}</p>
                                    <p className="text-gray-700 font-bold">📊 {leader.exp} experience</p>
                                    <p className="text-gray-700 font-bold">🎓 {leader.edu}</p>
                                    <p className="text-gray-600 mt-4">{leader.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 7: AWARDS & RECOGNITION ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🏆 50+ Awards & Recognitions</h2>
                <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                    {['all', 'design', 'sustainability', 'innovation', 'employer'].map(category => (
                        <button key={category} onClick={() => setActiveAwardCategory(category)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeAwardCategory === category ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </button>
                    ))}
                </div>
                <div className="grid md:grid-cols-4 gap-8">
                    {[
                        { year: '2024', award: 'Best Architectural Firm', org: 'Kenya Property Awards', category: 'design' },
                        { year: '2024', award: 'Best Employer', org: 'Great Places to Work', category: 'employer' },
                        { year: '2023', award: 'Sustainability Leadership', org: 'Green Building Council', category: 'sustainability' },
                        { year: '2023', award: 'Design Innovation', org: 'African Architecture Awards', category: 'innovation' },
                        { year: '2022', award: 'LEED Platinum Project', org: 'USGBC', category: 'sustainability' },
                        { year: '2022', award: 'Community Impact', org: 'Nairobi County', category: 'design' },
                        { year: '2021', award: 'Digital Innovation', org: 'East Africa Tech Summit', category: 'innovation' },
                        { year: '2020', award: 'Hospitality Design', org: 'Kenya Tourism Awards', category: 'design' }
                    ].map((award, index) => (
                        <div key={index} className="bg-white rounded-3xl p-8 shadow-2xl text-center hover:scale-110 transition animate-fadeIn delay-${index * 100}ms">
                            <div className="text-7xl mb-4 animate-bounce">🏆</div>
                            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-black mb-4">{award.year}</div>
                            <h3 className="text-xl font-black mb-2">{award.award}</h3>
                            <p className="text-gray-600 font-bold text-sm">{award.org}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== SECTION 8: COMPANY CULTURE ==================== */}
            <section className="bg-gray-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🎨 Our Company Culture</h2>
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl animate-fadeIn">
                            <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" alt="Culture" fill className="object-cover" />
                        </div>
                        <div className="space-y-6 animate-slideUp delay-200">
                            {[
                                { title: 'Collaborative Workspace', desc: 'Open-plan offices designed to foster teamwork, creativity, and spontaneous collaboration among our diverse team.' },
                                { title: 'Work-Life Balance', desc: 'Flexible working hours, remote work options, and generous leave policies to support our team\'s wellbeing and productivity.' },
                                { title: 'Innovation Labs', desc: 'Dedicated spaces with VR equipment, 3D printers, and prototyping tools for experimentation and cutting-edge design development.' },
                                { title: 'Continuous Learning', desc: 'Weekly workshops, KES 150,000 annual training budget per employee, and partnerships with leading architectural institutions.' },
                                { title: 'Wellness Programs', desc: 'On-site gym, yoga classes, mental health support, and regular health check-ups for all team members.' },
                                { title: 'Social Events', desc: 'Monthly team building activities, quarterly retreats, annual gala, and celebration of diverse cultural festivals.' }
                            ].map((item, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:scale-105 transition animate-fadeIn delay-${(index + 2) * 100}ms">
                                    <h3 className="text-2xl font-black mb-2">{item.title}</h3>
                                    <p className="text-gray-700 font-bold text-lg">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 9: OUR OFFICES ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">📍 Our Global Presence</h2>
                <div className="flex justify-center gap-6 mb-16 flex-wrap animate-fadeIn">
                    {['nairobi', 'mombasa', 'kisumu', 'dar', 'kampala', 'kigali'].map(office => (
                        <button key={office} onClick={() => setActiveOffice(office)} className={`px-10 py-5 rounded-3xl font-black text-2xl transition transform hover:scale-110 ${activeOffice === office ? 'bg-blue-600 text-white shadow-2xl' : 'bg-gray-100 text-gray-700'}`}>
                            {office === 'dar' ? 'Dar es Salaam' : office.charAt(0).toUpperCase() + office.slice(1)}
                        </button>
                    ))}
                </div>
                {activeOffice === 'nairobi' && (
                    <div className="bg-white rounded-3xl p-16 shadow-2xl animate-fadeIn">
                        <h3 className="text-5xl font-black mb-8">🏢 Nairobi Headquarters</h3>
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📍 Ring Road Parklands, Westlands, Nairobi, Kenya</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📞 +254 700 123 456</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📧 nairobi@apteconsolutions.com</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">🕐 Monday-Friday: 8:00 AM - 6:00 PM, Saturday: 9:00 AM - 2:00 PM</p>
                                <p className="text-gray-700 text-lg mb-8">
                                    Our flagship office houses our executive team, design studio, and innovation lab.
                                    Features state-of-the-art VR equipment, collaborative workspaces, and sustainable design showcase.
                                </p>
                                <button onClick={() => setShowContactModal(true)} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105">
                                    Contact This Office
                                </button>
                            </div>
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop" alt="Nairobi Office" fill className="object-cover" />
                            </div>
                        </div>
                    </div>
                )}
                {activeOffice === 'mombasa' && (
                    <div className="bg-white rounded-3xl p-16 shadow-2xl animate-fadeIn">
                        <h3 className="text-5xl font-black mb-8">🏖️ Mombasa Coast Office</h3>
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📍 Links Road, Nyali, Mombasa, Kenya</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📞 +254 711 234 567</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📧 mombasa@apteconsolutions.com</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">🕐 Monday-Friday: 8:00 AM - 6:00 PM, Saturday: 9:00 AM - 1:00 PM</p>
                                <p className="text-gray-700 text-lg mb-8">
                                    Specializing in coastal architecture, resort design, and sustainable tourism developments.
                                    Our team excels in designing structures that withstand coastal conditions while maximizing ocean views.
                                </p>
                                <button onClick={() => setShowContactModal(true)} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105">
                                    Contact This Office
                                </button>
                            </div>
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop" alt="Mombasa Office" fill className="object-cover" />
                            </div>
                        </div>
                    </div>
                )}
                {activeOffice === 'kisumu' && (
                    <div className="bg-white rounded-3xl p-16 shadow-2xl animate-fadeIn">
                        <h3 className="text-5xl font-black mb-8">🌊 Kisumu Lakeside Office</h3>
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📍 Oginga Odinga Road, Milimani, Kisumu, Kenya</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📞 +254 722 345 678</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📧 kisumu@apteconsolutions.com</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">🕐 Monday-Friday: 8:00 AM - 5:00 PM</p>
                                <p className="text-gray-700 text-lg mb-8">
                                    Focused on lakeside developments, community projects, and sustainable urban planning for Western Kenya.
                                    Our team specializes in water-sensitive design and community-centric architecture.
                                </p>
                                <button onClick={() => setShowContactModal(true)} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105">
                                    Contact This Office
                                </button>
                            </div>
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800&h=600&fit=crop" alt="Kisumu Office" fill className="object-cover" />
                            </div>
                        </div>
                    </div>
                )}
                {activeOffice === 'dar' && (
                    <div className="bg-white rounded-3xl p-16 shadow-2xl animate-fadeIn">
                        <h3 className="text-5xl font-black mb-8">🏝️ Dar es Salaam Office</h3>
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📍 Samora Avenue, Dar es Salaam, Tanzania</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📞 +255 714 567 890</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📧 dar@apteconsolutions.com</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">🕐 Monday-Friday: 8:00 AM - 5:30 PM</p>
                                <p className="text-gray-700 text-lg mb-8">
                                    Serving Tanzania with expertise in commercial developments, mixed-use projects, and sustainable urban design.
                                    Our team brings international standards while respecting local architectural traditions.
                                </p>
                                <button onClick={() => setShowContactModal(true)} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105">
                                    Contact This Office
                                </button>
                            </div>
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop" alt="Dar Office" fill className="object-cover" />
                            </div>
                        </div>
                    </div>
                )}
                {activeOffice === 'kampala' && (
                    <div className="bg-white rounded-3xl p-16 shadow-2xl animate-fadeIn">
                        <h3 className="text-5xl font-black mb-8">🏔️ Kampala Office</h3>
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📍 Nakasero Road, Kampala, Uganda</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📞 +256 772 345 678</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📧 kampala@apteconsolutions.com</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">🕐 Monday-Friday: 8:00 AM - 5:00 PM</p>
                                <p className="text-gray-700 text-lg mb-8">
                                    Specializing in institutional buildings, educational facilities, and sustainable community development across Uganda.
                                    Our team combines modern design with cultural sensitivity and environmental responsibility.
                                </p>
                                <button onClick={() => setShowContactModal(true)} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105">
                                    Contact This Office
                                </button>
                            </div>
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" alt="Kampala Office" fill className="object-cover" />
                            </div>
                        </div>
                    </div>
                )}
                {activeOffice === 'kigali' && (
                    <div className="bg-white rounded-3xl p-16 shadow-2xl animate-fadeIn">
                        <h3 className="text-5xl font-black mb-8">🌿 Kigali Office</h3>
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📍 KG 560 St, Kigali, Rwanda</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📞 +250 788 123 456</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">📧 kigali@apteconsolutions.com</p>
                                <p className="text-2xl font-bold text-gray-800 mb-6">🕐 Monday-Friday: 8:00 AM - 5:00 PM</p>
                                <p className="text-gray-700 text-lg mb-8">
                                    Focused on Rwanda's rapid urban development, smart city initiatives, and green building innovations.
                                    Our team is at the forefront of sustainable urban planning and community-focused architecture.
                                </p>
                                <button onClick={() => setShowContactModal(true)} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105">
                                    Contact This Office
                                </button>
                            </div>
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop" alt="Kigali Office" fill className="object-cover" />
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* ==================== SECTION 10: SUSTAINABILITY COMMITMENT ==================== */}
            <section className="bg-green-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🌱 Our Sustainability Commitment</h2>
                    <div className="text-center mb-12 animate-fadeIn">
                        <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                            We believe sustainable architecture is not just about environmental responsibility—it's about creating healthier, more efficient, and more enjoyable spaces for people and communities.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { title: 'Carbon Neutral by 2028', desc: 'Committed to achieving net-zero carbon emissions across all operations and projects by 2028.', icon: '🌿' },
                            { title: '100% LEED Certified Projects', desc: 'Every project we design achieves at least LEED Silver certification, with 60% achieving Gold or Platinum.', icon: '🏆' },
                            { title: 'Sustainable Material Sourcing', desc: 'We prioritize locally-sourced, recycled, and low-VOC materials to reduce environmental impact and support local economies.', icon: '♻️' },
                            { title: 'Green Office Operations', desc: 'Our offices run on 100% solar power, implement zero-waste policies, and use energy-efficient systems throughout.', icon: '☀️' },
                            { title: 'Community Green Initiatives', desc: 'We plant 10 trees for every project completed and support urban farming and community garden projects.', icon: '🌳' },
                            { title: 'Sustainability Training', desc: 'All team members complete annual green building certification and ongoing sustainability education programs.', icon: '🎓' }
                        ].map((item, index) => (
                            <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:scale-105 transition animate-fadeIn delay-${index * 100}ms">
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-black mb-4">{item.title}</h3>
                                <p className="text-gray-700 font-bold text-lg">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 11: TECHNOLOGY & INNOVATION ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">💻 Technology & Innovation</h2>
                <div className="text-center mb-12 animate-fadeIn">
                    <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                        We leverage cutting-edge technology to enhance our design process, improve collaboration, and deliver superior results for our clients.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-16">
                    <div className="space-y-6 animate-slideUp delay-200">
                        {[
                            { tool: 'Revit & BIM 360', desc: 'Advanced 3D modeling and Building Information Modeling for precise coordination and clash detection.', category: 'design' },
                            { tool: 'AutoCAD & Civil 3D', desc: 'Industry-standard drafting and civil engineering design software for detailed technical drawings.', category: 'design' },
                            { tool: 'SketchUp & V-Ray', desc: 'Intuitive 3D modeling and photorealistic rendering for stunning visualizations and client presentations.', category: 'visualization' },
                            { tool: 'Lumion & Enscape', desc: 'Real-time rendering engines that create immersive walkthroughs and interactive design experiences.', category: 'visualization' },
                            { tool: 'AI Design Optimization', desc: 'Machine learning algorithms that optimize building layouts, energy efficiency, and material usage.', category: 'ai' },
                            { tool: 'VR/AR Design Studios', desc: 'Virtual and augmented reality platforms for immersive client walkthroughs and design validation.', category: 'vr' }
                        ].map((item, index) => (
                            <div key={index} className="bg-blue-50 rounded-2xl p-6 border-l-4 border-blue-600 hover:bg-blue-100 transition animate-fadeIn delay-${(index + 2) * 100}ms">
                                <h3 className="text-2xl font-black mb-2">{item.tool}</h3>
                                <p className="text-gray-700 font-bold">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl animate-fadeIn delay-300">
                        <Image src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop" alt="Technology" fill className="object-cover" />
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 12: CERTIFICATIONS & ACCREDITATIONS ==================== */}
            <section className="bg-gradient-to-br from-yellow-50 to-orange-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">📜 Certifications & Professional Accreditations</h2>
                    <div className="text-center mb-12 animate-fadeIn">
                        <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                            Our team holds the highest professional certifications and our firm maintains rigorous quality standards.
                        </p>
                    </div>
                    <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                        {['all', 'design', 'quality', 'safety', 'project'].map(cert => (
                            <button key={cert} onClick={() => setActiveCertification(cert)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeCertification === cert ? 'bg-yellow-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                                {cert.charAt(0).toUpperCase() + cert.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { cert: 'LEED AP', org: 'US Green Building Council', icon: '🌟', category: 'design' },
                            { cert: 'ISO 9001:2015', org: 'Quality Management', icon: '✓', category: 'quality' },
                            { cert: 'AAK Registered', org: 'Architectural Association of Kenya', icon: '🏛️', category: 'design' },
                            { cert: 'EDGE Expert', org: 'Green Building Certification', icon: '🌿', category: 'design' },
                            { cert: 'RIBA Chartered', org: 'Royal Institute of British Architects', icon: '🇬🇧', category: 'design' },
                            { cert: 'PMP Certified', org: 'Project Management Professional', icon: '📊', category: 'project' },
                            { cert: 'BIM Level 2', org: 'UK BIM Framework', icon: '🏗️', category: 'design' },
                            { cert: 'OSHA Safety', org: 'Occupational Safety & Health', icon: '🦺', category: 'safety' }
                        ].map((item, index) => (
                            <div key={index} className="bg-white rounded-2xl p-8 shadow-xl text-center hover:scale-110 transition animate-fadeIn delay-${index * 100}ms">
                                <div className="text-6xl mb-4 animate-bounce">{item.icon}</div>
                                <h3 className="text-xl font-black mb-2">{item.cert}</h3>
                                <p className="text-gray-600 font-bold">{item.org}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 13: CLIENT TESTIMONIALS ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">💬 Client Testimonials</h2>
                <div className="text-center mb-12 animate-fadeIn">
                    <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                        Hear from our satisfied clients about their experience working with Aptecon Solutions.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-10">
                    {[
                        { name: 'Peter Kamau', company: 'Kamau Developers', role: 'CEO', text: 'Aptecon delivered our 20-story commercial tower on time and 10% under budget. Their innovative design won us multiple awards and their sustainability features reduced our operational costs by 40%.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
                        { name: 'Jane Wanjiru', company: 'Wanjiru Hotels Group', role: 'Managing Director', text: 'Their LEED expertise and sustainable design approach saved us 40% on energy costs. The ROI was achieved in just 3 years. Their team was professional, responsive, and truly understood our vision.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop' },
                        { name: 'David Otieno', company: 'Otieno Group', role: 'Project Director', text: 'Aptecon\'s innovative designs won us multiple industry awards. They are true partners who go above and beyond. Their use of VR technology allowed us to visualize the final product before construction began.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop' },
                        { name: 'Sarah Muthoni', company: 'Muthoni Family', role: 'Homeowner', text: 'Our sustainable home is everything we dreamed of and more. The passive solar design keeps it comfortable year-round, and our energy bills are 60% lower than our neighbors. Aptecon truly cares about their clients.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop' },
                        { name: 'Michael Omondi', company: 'Omondi Enterprises', role: 'Director', text: 'Working with Aptecon was a game-changer for our business. Their commercial space design increased employee productivity by 25% and reduced our energy consumption by 45%. I can\'t recommend them highly enough.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop' },
                        { name: 'Grace Wambui', company: 'Wambui Foundation', role: 'Executive Director', text: 'Aptecon designed our community center with such care and attention to detail. They incorporated sustainable features that will serve our community for generations. Their commitment to social impact is genuine and inspiring.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop' }
                    ].map((testimonial, index) => (
                        <div key={index} className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition animate-fadeIn delay-${index * 100}ms">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="relative w-20 h-20 rounded-full overflow-hidden">
                                    <Image src={testimonial.img} alt={testimonial.name} fill className="object-cover" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black">{testimonial.name}</h3>
                                    <p className="text-gray-600 font-bold">{testimonial.role}, {testimonial.company}</p>
                                </div>
                            </div>
                            <div className="text-6xl mb-4 text-yellow-400">❝</div>
                            <p className="text-gray-800 font-bold text-lg italic">{testimonial.text}</p>
                            <div className="text-4xl mt-4 text-yellow-400">❞</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== SECTION 14: OUR SERVICES OVERVIEW ==================== */}
            <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">✨ Our Comprehensive Services</h2>
                    <div className="text-center mb-12 animate-fadeIn">
                        <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                            From initial concept to final construction, we provide end-to-end architectural solutions tailored to your unique needs.
                        </p>
                    </div>
                    <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                        {['all', 'residential', 'commercial', 'visualization', 'consulting'].map(service => (
                            <button key={service} onClick={() => setActiveService(service)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeService === service ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                                {service.charAt(0).toUpperCase() + service.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: 'Sustainable Residential Design', desc: 'Eco-friendly homes with passive solar design, energy efficiency, and sustainable materials.', icon: '🏠', category: 'residential' },
                            { name: 'Commercial Space Planning', desc: 'Strategic design of offices, retail spaces, and mixed-use developments for optimal functionality.', icon: '🏢', category: 'commercial' },
                            { name: '3D Visualization & Rendering', desc: 'Photorealistic renderings and virtual walkthroughs to bring your vision to life before construction.', icon: '🎨', category: 'visualization' },
                            { name: 'LEED Certification Consulting', desc: 'Expert guidance through green building certification processes for sustainable projects.', icon: '🌱', category: 'consulting' },
                            { name: 'Interior Design Services', desc: 'Comprehensive interior design that complements architectural vision and enhances functionality.', icon: '🛋️', category: 'residential' },
                            { name: 'Urban Planning & Master Planning', desc: 'Strategic planning for communities, developments, and sustainable urban growth.', icon: '🗺️', category: 'commercial' },
                            { name: 'Renovation & Adaptive Reuse', desc: 'Transforming existing structures with modern design while preserving historical character.', icon: '🔄', category: 'residential' },
                            { name: 'Project Management', desc: 'End-to-end project oversight ensuring quality, timeline, and budget adherence.', icon: '📊', category: 'consulting' }
                        ].map((service, index) => (
                            <div key={index} className="bg-white rounded-3xl p-8 shadow-xl text-center hover:scale-105 transition animate-fadeIn delay-${index * 100}ms">
                                <div className="text-6xl mb-6">{service.icon}</div>
                                <h3 className="text-2xl font-black mb-4">{service.name}</h3>
                                <p className="text-gray-700 font-bold">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 15: DESIGN PHILOSOPHY ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🎨 Our Design Philosophy</h2>
                <div className="text-center mb-12 animate-fadeIn">
                    <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                        We believe architecture should enhance human experience, respect the environment, and create lasting value for communities.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-12">
                    {[
                        { principle: 'Human-Centered Design', desc: 'We design spaces that prioritize human comfort, wellbeing, and functionality. Every decision considers how people will experience and interact with the space.', icon: '👥' },
                        { principle: 'Environmental Harmony', desc: 'Our designs respect and enhance their natural surroundings. We maximize natural light, ventilation, and views while minimizing environmental impact.', icon: '🌍' },
                        { principle: 'Cultural Sensitivity', desc: 'We honor local traditions, materials, and architectural heritage while introducing innovative, contemporary solutions that respect cultural context.', icon: '🏛️' },
                        { principle: 'Sustainable Innovation', desc: 'We integrate cutting-edge sustainable technologies and passive design strategies to create buildings that are energy-efficient and environmentally responsible.', icon: '🌱' },
                        { principle: 'Functional Excellence', desc: 'Form follows function. We create spaces that work beautifully, flow naturally, and serve their intended purpose with elegance and efficiency.', icon: '✨' },
                        { principle: 'Timeless Aesthetics', desc: 'We design buildings that transcend trends and remain beautiful, relevant, and valuable for generations to come.', icon: '💫' }
                    ].map((philosophy, index) => (
                        <div key={index} className="bg-gray-50 rounded-3xl p-10 text-center shadow-lg hover:shadow-2xl transition animate-fadeIn delay-${index * 100}ms">
                            <div className="text-7xl mb-6">{philosophy.icon}</div>
                            <h3 className="text-3xl font-black mb-4">{philosophy.principle}</h3>
                            <p className="text-gray-800 font-bold text-lg">{philosophy.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== SECTION 16: PROJECT PORTFOLIO HIGHLIGHTS ==================== */}
            <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🏗️ Project Portfolio Highlights</h2>
                    <div className="text-center mb-12 animate-fadeIn">
                        <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                            Explore some of our most impactful and award-winning projects across East Africa.
                        </p>
                    </div>
                    <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                        {['all', 'residential', 'commercial', 'institutional', 'sustainable'].map(type => (
                            <button key={type} onClick={() => setActiveProjectType(type)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeProjectType === type ? 'bg-purple-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: 'The Oakwood Residence', type: 'Sustainable Residential', location: 'Nairobi, Kenya', year: 2023, desc: 'Modern sustainable home with passive solar design and rainwater harvesting.', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop' },
                            { name: 'Downtown Plaza', type: 'Mixed-Use Commercial', location: 'Nairobi CBD, Kenya', year: 2022, desc: '12,000 sqm commercial complex with energy-efficient systems and public plaza.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop' },
                            { name: 'Green Haven Apartments', type: 'Eco-Friendly Residential', location: 'Westlands, Nairobi', year: 2024, desc: '85-unit residential development with community gardens and solar water heating.', img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop' },
                            { name: 'Coastal Resort & Spa', type: 'Hospitality', location: 'Diani, Kenya', year: 2023, desc: 'Luxury beachfront resort designed to withstand coastal conditions while maximizing ocean views.', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop' },
                            { name: 'East African University Campus', type: 'Institutional', location: 'Nairobi, Kenya', year: 2021, desc: 'Sustainable campus design with LEED Gold certification and innovative learning spaces.', img: 'https://images.unsplash.com/photo-1523217582562-0669f2a5d5aa?w=600&h=400&fit=crop' },
                            { name: 'Kigali Innovation Hub', type: 'Commercial', location: 'Kigali, Rwanda', year: 2023, desc: 'Smart office building with AI-integrated systems and collaborative workspaces.', img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=400&fit=crop' }
                        ].map((project, index) => (
                            <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition animate-fadeIn delay-${index * 100}ms">
                                <div className="relative h-64">
                                    <Image src={project.img} alt={project.name} fill className="object-cover" />
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-bold">{project.type}</span>
                                        <span className="text-gray-600 font-bold">{project.year}</span>
                                    </div>
                                    <h3 className="text-2xl font-black mb-2">{project.name}</h3>
                                    <p className="text-gray-600 font-bold mb-4">{project.location}</p>
                                    <p className="text-gray-800">{project.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 17: COMMUNITY IMPACT ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🤝 Community Impact & Social Responsibility</h2>
                <div className="text-center mb-12 animate-fadeIn">
                    <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                        We believe in giving back to the communities we serve and creating positive social impact through our work.
                    </p>
                </div>
                <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                    {['all', 'education', 'environment', 'healthcare', 'housing'].map(initiative => (
                        <button key={initiative} onClick={() => setActiveCommunityInitiative(initiative)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeCommunityInitiative === initiative ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                            {initiative.charAt(0).toUpperCase() + initiative.slice(1)}
                        </button>
                    ))}
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                    {[
                        { name: 'Aptecon Foundation', focus: 'Education & Training', impact: 'Provided scholarships to 200+ architecture students and trained 500+ young professionals in sustainable design.', icon: '🎓' },
                        { name: 'Green Schools Initiative', focus: 'Education', impact: 'Designed and built 15 sustainable schools in underserved communities, serving 5,000+ students.', icon: '🏫' },
                        { name: 'Community Health Centers', focus: 'Healthcare', impact: 'Designed 8 healthcare facilities in rural areas, improving access to medical services for 50,000+ people.', icon: '🏥' },
                        { name: 'Affordable Housing Projects', focus: 'Housing', impact: 'Developed 500+ affordable housing units with sustainable features for low-income families.', icon: '🏠' },
                        { name: 'Urban Green Spaces', focus: 'Environment', impact: 'Created 20+ community parks and green spaces in urban areas, enhancing quality of life for residents.', icon: '🌳' },
                        { name: 'Disaster-Resilient Housing', focus: 'Housing', impact: 'Designed flood-resistant and earthquake-safe housing for communities in disaster-prone areas.', icon: '🛡️' }
                    ].map((initiative, index) => (
                        <div key={index} className="bg-green-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition animate-fadeIn delay-${index * 100}ms">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl flex-shrink-0">{initiative.icon}</div>
                                <div>
                                    <h3 className="text-3xl font-black mb-3">{initiative.name}</h3>
                                    <p className="text-purple-600 font-bold text-xl mb-4">{initiative.focus}</p>
                                    <p className="text-gray-800 font-bold text-lg mb-6">{initiative.impact}</p>
                                    <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== SECTION 18: EDUCATION & TRAINING ==================== */}
            <section className="bg-gradient-to-br from-blue-50 to-cyan-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">📚 Education & Professional Development</h2>
                    <div className="text-center mb-12 animate-fadeIn">
                        <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                            We invest in continuous learning and skill development for our team and the broader architectural community.
                        </p>
                    </div>
                    <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                        {['all', 'workshops', 'certifications', 'mentorship', 'research'].map(program => (
                            <button key={program} onClick={() => setActiveTrainingProgram(program)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeTrainingProgram === program ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                                {program.charAt(0).toUpperCase() + program.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="grid md:grid-cols-2 gap-12">
                        {[
                            { name: 'Aptecon Academy', type: 'Professional Training', desc: 'Comprehensive training programs for architects and designers covering sustainable design, BIM, and project management.', participants: '500+ professionals trained annually' },
                            { name: 'University Partnerships', type: 'Academic Collaboration', desc: 'Collaborations with leading universities for research, internships, and curriculum development in sustainable architecture.', partners: '10+ universities across East Africa' },
                            { name: 'Weekly Knowledge Sharing', type: 'Internal Workshops', desc: 'Regular workshops where team members share expertise, case studies, and emerging trends in architecture and design.', frequency: 'Every Friday, 2 hours' },
                            { name: 'Certification Support', type: 'Professional Development', desc: 'Financial and study support for team members pursuing LEED AP, PMP, and other professional certifications.', budget: 'KES 150,000 per employee annually' },
                            { name: 'Mentorship Program', type: 'Career Development', desc: 'Structured mentorship pairing junior architects with senior leaders for guidance, skill development, and career growth.', pairs: '40+ mentor-mentee pairs active' },
                            { name: 'Industry Conferences', type: 'Professional Networking', desc: 'Sponsorship for team members to attend and present at international architecture and sustainability conferences.', events: '20+ conferences annually' }
                        ].map((program, index) => (
                            <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition animate-fadeIn delay-${index * 100}ms">
                                <div className="flex items-start justify-between mb-4">
                                    <h3 className="text-2xl font-black">{program.name}</h3>
                                    <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-bold">{program.type}</span>
                                </div>
                                <p className="text-gray-800 font-bold mb-6">{program.desc}</p>
                                <div className="bg-blue-50 p-4 rounded-xl">
                                    <p className="text-blue-800 font-bold">{program.participants || program.partners || program.frequency || program.budget || program.pairs || program.events}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SECTION 19: RESEARCH & DEVELOPMENT ==================== */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">🔬 Research & Innovation</h2>
                <div className="text-center mb-12 animate-fadeIn">
                    <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                        We invest in cutting-edge research to advance sustainable architecture and develop innovative solutions for the future.
                    </p>
                </div>
                <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                    {['all', 'materials', 'energy', 'ai', 'urban'].map(area => (
                        <button key={area} onClick={() => setActiveInnovationArea(area)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeInnovationArea === area ? 'bg-purple-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                            {area.charAt(0).toUpperCase() + area.slice(1)}
                        </button>
                    ))}
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                    {[
                        { area: 'Sustainable Materials Research', focus: 'Material Innovation', desc: 'Developing and testing locally-sourced, low-carbon building materials including bamboo composites, recycled aggregates, and bio-based insulation.', projects: '15+ active research projects' },
                        { area: 'Energy-Efficient Systems', focus: 'Renewable Energy', desc: 'Researching passive cooling techniques, solar integration strategies, and smart building systems to minimize energy consumption in East African climates.', patents: '3 patents filed' },
                        { area: 'AI in Architectural Design', focus: 'Artificial Intelligence', desc: 'Developing machine learning algorithms for automated design optimization, energy modeling, and construction planning to enhance efficiency and sustainability.', team: 'Dedicated AI research team of 8' },
                        { area: 'Smart City Planning', focus: 'Urban Development', desc: 'Researching data-driven approaches to urban planning, traffic flow optimization, and community-centric design for sustainable city growth.', collaborations: 'Partnerships with 5 universities' },
                        { area: 'Water Conservation Technologies', focus: 'Resource Management', desc: 'Innovating rainwater harvesting systems, greywater recycling, and water-efficient fixtures tailored for East African water scarcity challenges.', impact: '40% water reduction in pilot projects' },
                        { area: 'Biophilic Design Research', focus: 'Human Wellbeing', desc: 'Studying the impact of nature integration, natural light optimization, and indoor air quality on occupant health, productivity, and wellbeing.', studies: '10+ peer-reviewed publications' }
                    ].map((research, index) => (
                        <div key={index} className="bg-purple-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition animate-fadeIn delay-${index * 100}ms">
                            <h3 className="text-2xl font-black mb-3">{research.area}</h3>
                            <p className="text-blue-600 font-bold text-lg mb-4">{research.focus}</p>
                            <p className="text-gray-800 font-bold mb-6">{research.desc}</p>
                            <div className="bg-white p-4 rounded-xl border-l-4 border-purple-600">
                                <p className="text-purple-800 font-bold">
                                    {research.projects || research.patents || research.team || research.collaborations || research.impact || research.studies}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== SECTION 20: QUALITY ASSURANCE ==================== */}
            <section className="bg-gradient-to-br from-yellow-50 to-orange-50 py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-6xl font-black text-center mb-20 text-gray-900 animate-slideUp">✅ Quality Assurance & Standards</h2>
                    <div className="text-center mb-12 animate-fadeIn">
                        <p className="text-gray-700 font-bold text-2xl max-w-4xl mx-auto">
                            We maintain rigorous quality standards and processes to ensure excellence in every project we deliver.
                        </p>
                    </div>
                    <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fadeIn">
                        {['all', 'design', 'construction', 'client', 'sustainability'].map(standard => (
                            <button key={standard} onClick={() => setActiveQualityStandard(standard)} className={`px-6 py-3 rounded-full font-bold text-lg transition ${activeQualityStandard === standard ? 'bg-yellow-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700'}`}>
                                {standard.charAt(0).toUpperCase() + standard.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { standard: 'ISO 9001:2015 Certified', category: 'design', desc: 'Our quality management system is internationally certified, ensuring consistent, high-quality deliverables across all projects.' },
                            { standard: 'Design Review Process', category: 'design', desc: 'Multi-stage design review involving senior architects, engineers, and sustainability experts to ensure technical excellence and innovation.' },
                            { standard: 'Construction Quality Control', category: 'construction', desc: 'On-site quality inspectors and regular progress reviews to ensure construction adheres to design specifications and quality standards.' },
                            { standard: 'Client Satisfaction Surveys', category: 'client', desc: 'Comprehensive feedback collection at project milestones and completion to continuously improve our service delivery.' },
                            { standard: 'Sustainability Audits', category: 'sustainability', desc: 'Independent verification of sustainable features and energy performance to ensure projects meet LEED and other green building standards.' },
                            { standard: 'Continuous Improvement Program', category: 'design', desc: 'Regular analysis of project outcomes and lessons learned to refine our processes and enhance future project delivery.' }
                        ].map((quality, index) => (
                            <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition animate-fadeIn delay-${index * 100}ms">
                                <div className="text-5xl mb-4">✓</div>
                                <h3 className="text-2xl font-black mb-3">{quality.standard}</h3>
                                <p className="text-gray-800 font-bold">{quality.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== MODAL COMPONENTS ==================== */}

            {/* Video Modal */}
            {showVideoModal && (
                <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-white rounded-3xl max-w-4xl w-full relative">
                        <button onClick={() => setShowVideoModal(false)} className="absolute top-4 right-4 text-4xl hover:text-red-600 transition">×</button>
                        <div className="aspect-video bg-gray-200 flex items-center justify-center">
                            <div className="text-center">
                                <svg className="w-24 h-24 mx-auto mb-4 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                                <p className="text-gray-600">Video player would appear here</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Contact Modal */}
            {showContactModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
                        <button onClick={() => setShowContactModal(false)} className="absolute top-4 right-4 text-4xl hover:text-red-600 transition">×</button>
                        <h2 className="text-4xl font-black mb-6 text-center">Contact Us</h2>
                        <form onSubmit={handleContactSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={contactData.name}
                                        onChange={handleContactChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={contactData.email}
                                        onChange={handleContactChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={contactData.phone}
                                    onChange={handleContactChange}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Subject *</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={contactData.subject}
                                    onChange={handleContactChange}
                                    required
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Message *</label>
                                <textarea
                                    name="message"
                                    value={contactData.message}
                                    onChange={handleContactChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Partnership Form Modal */}
            {showPartnershipForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
                        <button onClick={() => setShowPartnershipForm(false)} className="absolute top-4 right-4 text-4xl hover:text-red-600 transition">×</button>
                        <h2 className="text-4xl font-black mb-6 text-center">Partnership Inquiry</h2>
                        <form onSubmit={handlePartnershipSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Company Name *</label>
                                <input
                                    type="text"
                                    name="companyName"
                                    value={partnershipData.companyName}
                                    onChange={handlePartnershipChange}
                                    required
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Contact Person *</label>
                                <input
                                    type="text"
                                    name="contactPerson"
                                    value={partnershipData.contactPerson}
                                    onChange={handlePartnershipChange}
                                    required
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={partnershipData.email}
                                        onChange={handlePartnershipChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Phone *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={partnershipData.phone}
                                        onChange={handlePartnershipChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Partnership Type *</label>
                                <select
                                    name="partnershipType"
                                    value={partnershipData.partnershipType}
                                    onChange={handlePartnershipChange}
                                    required
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                >
                                    <option value="">Select partnership type</option>
                                    <option value="supplier">Supplier/Contractor</option>
                                    <option value="technology">Technology Partner</option>
                                    <option value="academic">Academic/Research</option>
                                    <option value="community">Community Organization</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Description *</label>
                                <textarea
                                    name="description"
                                    value={partnershipData.description}
                                    onChange={handlePartnershipChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    placeholder="Please describe your organization and the type of partnership you're interested in..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105"
                            >
                                Submit Partnership Inquiry
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Newsletter Form Modal */}
            {showNewsletterForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-white rounded-3xl max-w-md w-full p-8 relative">
                        <button onClick={() => setShowNewsletterForm(false)} className="absolute top-4 right-4 text-4xl hover:text-red-600 transition">×</button>
                        <h2 className="text-4xl font-black mb-6 text-center">Subscribe to Our Newsletter</h2>
                        <p className="text-gray-700 text-center mb-6">
                            Stay updated with our latest projects, insights, and industry news.
                        </p>
                        <form onSubmit={handleNewsletterSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email Address *</label>
                                <input
                                    type="email"
                                    value={newsletterEmail}
                                    onChange={(e) => setNewsletterEmail(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xl hover:bg-blue-700 transition transform hover:scale-105"
                            >
                                Subscribe Now
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ==================== FOOTER CTA ==================== */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-24 px-4">
                <div className="max-w-7xl mx-auto text-center animate-fadeIn">
                    <h2 className="text-5xl font-black mb-8">Ready to Transform Your Space?</h2>
                    <p className="text-2xl mb-12 opacity-90 max-w-3xl mx-auto">
                        Let's create something extraordinary together. Contact us today for a free consultation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <button onClick={() => setShowContactModal(true)} className="bg-white text-blue-600 px-12 py-6 rounded-3xl font-black text-2xl hover:bg-blue-50 transition transform hover:scale-110 shadow-2xl">
                            Get Started
                        </button>
                        <button onClick={() => setShowNewsletterForm(true)} className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-12 py-6 rounded-3xl font-black text-2xl hover:bg-white/30 transition transform hover:scale-110">
                            Subscribe to Newsletter
                        </button>
                    </div>
                </div>
            </section>

        </main>
    )
}