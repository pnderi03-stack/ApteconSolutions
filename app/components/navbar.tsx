'use client'

import Link from 'next/link'
import { useState } from 'react'
import Search from './Search'
import Logo from './Logo'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="fixed w-full bg-white shadow-md z-50">
            <div className="w-full px-6 lg:px-12">
                <div className="flex justify-between items-center h-20 gap-8">
                    {/* Logo - Far Left */}
                    <div className="flex-shrink-0">
                        <Logo size="md" showText={true} variant="default" />
                    </div>

                    {/* Desktop Navigation - Center Spread */}
                    <div className="hidden lg:flex items-center justify-center space-x-12 md:space-x-16 lg:space-x-20">
                        <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium transition whitespace-nowrap px-3 py-2">
                            Home
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium transition whitespace-nowrap px-3 py-2">
                            About
                        </Link>
                        <Link href="/projects" className="text-gray-700 hover:text-blue-600 font-medium transition whitespace-nowrap px-3 py-2">
                            Projects
                        </Link>
                        <Link href="/services" className="text-gray-700 hover:text-blue-600 font-medium transition whitespace-nowrap px-3 py-2">
                            Services
                        </Link>
                        <Link href="/careers" className="text-gray-700 hover:text-blue-600 font-medium transition whitespace-nowrap px-3 py-2">
                            Careers
                        </Link>
                        <Link href="/blog" className="text-gray-700 hover:text-blue-600 font-medium transition whitespace-nowrap px-3 py-2">
                            Blog
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition whitespace-nowrap px-3 py-2">
                            Contact
                        </Link>
                    </div>

                    {/* Right Side Actions - Far Right */}
                    <div className="hidden lg:flex items-center gap-4 flex-shrink-0 ml-4">
                        <Search />
                        <Link
                            href="/meet"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition transform hover:scale-105 whitespace-nowrap"
                        >
                            Virtual Meet
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-gray-700 hover:text-blue-600 focus:outline-none flex-shrink-0"
                    >
                        <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                            {isOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="lg:hidden pb-4 border-t border-gray-100 mt-2 pt-4">
                        <div className="flex flex-col space-y-4 px-6">
                            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium py-2 transition">
                                Home
                            </Link>
                            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium py-2 transition">
                                About
                            </Link>
                            <Link href="/projects" className="text-gray-700 hover:text-blue-600 font-medium py-2 transition">
                                Projects
                            </Link>
                            <Link href="/services" className="text-gray-700 hover:text-blue-600 font-medium py-2 transition">
                                Services
                            </Link>
                            <Link href="/careers" className="text-gray-700 hover:text-blue-600 font-medium py-2 transition">
                                Careers
                            </Link>
                            <Link href="/blog" className="text-gray-700 hover:text-blue-600 font-medium py-2 transition">
                                Blog
                            </Link>
                            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium py-2 transition">
                                Contact
                            </Link>
                            <Link
                                href="/meet"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-center transition"
                            >
                                Virtual Meet
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}