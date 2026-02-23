'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Search() {
    const [isOpen, setIsOpen] = useState(false)
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<any[]>([])
    const router = useRouter()

    // Sample searchable content
    const searchableContent = [
        { title: 'Home', url: '/', type: 'Page' },
        { title: 'About Us', url: '/about', type: 'Page' },
        { title: 'Our Projects', url: '/projects', type: 'Page' },
        { title: 'Services', url: '/services', type: 'Page' },
        { title: 'Careers', url: '/careers', type: 'Page' },
        { title: 'Blog', url: '/blog', type: 'Page' },
        { title: 'Contact', url: '/contact', type: 'Page' },
        { title: 'Virtual Meet', url: '/meet', type: 'Page' },
        { title: 'Modern Villa Residence', url: '/projects/1', type: 'Project' },
        { title: 'Corporate Headquarters', url: '/projects/2', type: 'Project' },
        { title: 'Eco-Friendly Home', url: '/projects/3', type: 'Project' },
        { title: 'Architectural Design', url: '/services', type: 'Service' },
        { title: 'Residential Architecture', url: '/services', type: 'Service' },
        { title: 'Commercial Buildings', url: '/services', type: 'Service' },
        { title: 'Sustainable Design', url: '/services', type: 'Service' },
        { title: 'Interior Design', url: '/services', type: 'Service' },
        { title: 'Project Management', url: '/services', type: 'Service' },
    ]

    // Search on query change
    useEffect(() => {
        if (query.length > 0) {
            const filtered = searchableContent.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase())
            )
            setResults(filtered)
        } else {
            setResults([])
        }
    }, [query])

    // Keyboard shortcut (Cmd+K or Ctrl+K)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault()
                setIsOpen(true)
            }
            if (e.key === 'Escape') {
                setIsOpen(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    const handleSelect = (url: string) => {
        setIsOpen(false)
        setQuery('')
        router.push(url)
    }

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-gray-600 text-sm">Search...</span>
                <kbd className="px-2 py-1 text-xs bg-white border border-gray-300 rounded">⌘K</kbd>
            </button>
        )
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
            <div className="max-w-2xl mx-auto mt-20 px-4">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                    {/* Search Input */}
                    <div className="flex items-center px-6 py-4 border-b">
                        <svg className="w-6 h-6 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search pages, projects, services..."
                            className="flex-1 text-lg outline-none"
                            autoFocus
                        />
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                            <kbd className="px-3 py-1 text-sm bg-gray-100 border border-gray-300 rounded">ESC</kbd>
                        </button>
                    </div>

                    {/* Results */}
                    <div className="max-h-96 overflow-y-auto">
                        {results.length > 0 ? (
                            <div className="py-2">
                                {results.map((result, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleSelect(result.url)}
                                        className="w-full flex items-center justify-between px-6 py-3 hover:bg-gray-50 transition"
                                    >
                                        <div className="flex items-center">
                                            <span className="text-left">{result.title}</span>
                                        </div>
                                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                            {result.type}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        ) : query.length > 0 ? (
                            <div className="px-6 py-12 text-center text-gray-500">
                                No results found for "{query}"
                            </div>
                        ) : (
                            <div className="px-6 py-8">
                                <p className="text-sm text-gray-500 mb-4">Quick Links</p>
                                <div className="space-y-2">
                                    {searchableContent.slice(0, 5).map((item, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleSelect(item.url)}
                                            className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg transition"
                                        >
                                            {item.title}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}