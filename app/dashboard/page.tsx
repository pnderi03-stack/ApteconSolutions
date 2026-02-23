'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ClientDashboard() {
    const [activeTab, setActiveTab] = useState('overview')

    const project = {
        name: 'Modern Villa Construction',
        status: 'In Progress',
        completion: 65,
        startDate: '2025-09-15',
        expectedCompletion: '2026-03-15',
        budget: 350000,
        spent: 227500
    }

    const milestones = [
        { name: 'Design Approval', status: 'completed', date: '2025-10-01' },
        { name: 'Permits Obtained', status: 'completed', date: '2025-11-15' },
        { name: 'Foundation Complete', status: 'completed', date: '2025-12-20' },
        { name: 'Framing Complete', status: 'in-progress', date: '2026-01-30' },
        { name: 'MEP Installation', status: 'upcoming', date: '2026-02-15' },
        { name: 'Final Inspection', status: 'upcoming', date: '2026-03-10' }
    ]

    const documents = [
        { name: 'Architectural Plans.pdf', size: '15.2 MB', date: '2025-09-20' },
        { name: 'Permit Documents.pdf', size: '8.5 MB', date: '2025-11-10' },
        { name: 'Material Specifications.pdf', size: '5.1 MB', date: '2025-10-05' },
        { name: 'Construction Contract.pdf', size: '2.3 MB', date: '2025-09-15' }
    ]

    const updates = [
        { title: 'Framing 80% Complete', date: '2026-02-05', message: 'Excellent progress on second floor framing' },
        { title: 'Plumbing Rough-In Started', date: '2026-02-01', message: 'First floor plumbing installation underway' },
        { title: 'Electrical Inspection Passed', date: '2026-01-28', message: 'First floor electrical approved' }
    ]

    return (
        <main className="min-h-screen pt-24 pb-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
                            <p className="text-gray-600">Here's your project overview</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">
                                Contact Team
                            </button>
                            <button className="bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-lg font-semibold transition">
                                Schedule Visit
                            </button>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-blue-50 p-4 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Completion</p>
                                    <p className="text-2xl font-bold text-blue-600">{project.completion}%</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-green-50 p-4 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Budget Used</p>
                                    <p className="text-2xl font-bold text-green-600">${(project.spent / 1000).toFixed(0)}K</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-purple-50 p-4 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Days Left</p>
                                    <p className="text-2xl font-bold text-purple-600">35</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-orange-50 p-4 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Documents</p>
                                    <p className="text-2xl font-bold text-orange-600">{documents.length}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="md:col-span-2 space-y-8">
                        {/* Progress Timeline */}
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold mb-6">Project Milestones</h2>
                            <div className="space-y-4">
                                {milestones.map((milestone, index) => (
                                    <div key={index} className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${milestone.status === 'completed' ? 'bg-green-500' :
                                            milestone.status === 'in-progress' ? 'bg-blue-500' :
                                                'bg-gray-300'
                                            }`}>
                                            {milestone.status === 'completed' ? (
                                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            ) : milestone.status === 'in-progress' ? (
                                                <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                                            ) : (
                                                <div className="w-3 h-3 bg-white rounded-full" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold">{milestone.name}</p>
                                            <p className="text-sm text-gray-500">{milestone.date}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${milestone.status === 'completed' ? 'bg-green-100 text-green-700' :
                                            milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                                                'bg-gray-100 text-gray-700'
                                            }`}>
                                            {milestone.status === 'completed' ? 'Complete' :
                                                milestone.status === 'in-progress' ? 'In Progress' :
                                                    'Upcoming'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Updates */}
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold mb-6">Recent Updates</h2>
                            <div className="space-y-4">
                                {updates.map((update, index) => (
                                    <div key={index} className="border-l-4 border-blue-600 pl-4 py-2">
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="font-semibold">{update.title}</p>
                                            <span className="text-sm text-gray-500">{update.date}</span>
                                        </div>
                                        <p className="text-gray-600">{update.message}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* Documents */}
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                            <h3 className="text-xl font-bold mb-4">Project Documents</h3>
                            <div className="space-y-3">
                                {documents.map((doc, index) => (
                                    <button
                                        key={index}
                                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition"
                                    >
                                        <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                        </svg>
                                        <div className="flex-1 text-left">
                                            <p className="font-medium text-sm">{doc.name}</p>
                                            <p className="text-xs text-gray-500">{doc.size} • {doc.date}</p>
                                        </div>
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                                    Request Site Visit
                                </button>
                                <button className="w-full bg-gray-100 hover:bg-gray-200 py-3 rounded-lg font-semibold transition">
                                    Upload Documents
                                </button>
                                <button className="w-full bg-gray-100 hover:bg-gray-200 py-3 rounded-lg font-semibold transition">
                                    View 3D Model
                                </button>
                                <button className="w-full bg-gray-100 hover:bg-gray-200 py-3 rounded-lg font-semibold transition">
                                    Message Team
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}