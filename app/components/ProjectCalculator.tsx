'use client'

import { useState } from 'react'

export default function ProjectCalculator() {
    const [projectType, setProjectType] = useState('residential')
    const [squareMeters, setSquareMeters] = useState(200)
    const [complexity, setComplexity] = useState('medium')
    const [sustainable, setSustainable] = useState(false)
    const [showResults, setShowResults] = useState(false)

    const calculateCost = () => {
        let baseCost = 0

        // Base cost per square meter
        const costPerSqm = {
            residential: 800,
            commercial: 1200,
            renovation: 600,
            sustainable: 1000
        }

        baseCost = costPerSqm[projectType as keyof typeof costPerSqm] * squareMeters

        // Complexity multiplier
        const complexityMultiplier = {
            simple: 0.8,
            medium: 1.0,
            complex: 1.3,
            luxury: 1.8
        }

        baseCost *= complexityMultiplier[complexity as keyof typeof complexityMultiplier]

        // Sustainable features add-on
        if (sustainable) {
            baseCost *= 1.15
        }

        // Architecture fees (10%)
        const architectureFees = baseCost * 0.10

        return {
            constructionCost: baseCost,
            architectureFees: architectureFees,
            total: baseCost + architectureFees,
            timeline: Math.ceil(squareMeters / 50) + (complexity === 'luxury' ? 3 : 0)
        }
    }

    const results = calculateCost()

    return (
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Project Cost Calculator</h2>
                <p className="text-gray-600">Get an instant estimate for your architectural project</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="space-y-6">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-3">Project Type</label>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { value: 'residential', label: 'Residential', icon: '🏠' },
                                { value: 'commercial', label: 'Commercial', icon: '🏢' },
                                { value: 'renovation', label: 'Renovation', icon: '🔨' },
                                { value: 'sustainable', label: 'Eco-Friendly', icon: '🌿' }
                            ].map(type => (
                                <button
                                    key={type.value}
                                    onClick={() => setProjectType(type.value)}
                                    className={`p-4 rounded-lg border-2 transition ${projectType === type.value
                                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                                            : 'border-gray-200 hover:border-blue-300'
                                        }`}
                                >
                                    <div className="text-2xl mb-1">{type.icon}</div>
                                    <div className="font-semibold text-sm">{type.label}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-3">
                            Project Size: {squareMeters} sqm
                        </label>
                        <input
                            type="range"
                            min="50"
                            max="1000"
                            step="10"
                            value={squareMeters}
                            onChange={(e) => setSquareMeters(Number(e.target.value))}
                            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>50 sqm</span>
                            <span>1000 sqm</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-3">Complexity Level</label>
                        <select
                            value={complexity}
                            onChange={(e) => setComplexity(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                        >
                            <option value="simple">Simple Design</option>
                            <option value="medium">Medium Complexity</option>
                            <option value="complex">Complex Design</option>
                            <option value="luxury">Luxury/Premium</option>
                        </select>
                    </div>

                    <div>
                        <label className="flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={sustainable}
                                onChange={(e) => setSustainable(e.target.checked)}
                                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-600"
                            />
                            <span className="ml-3 text-gray-700 font-semibold">
                                Include Sustainable Features
                            </span>
                        </label>
                        <p className="text-sm text-gray-500 ml-8 mt-1">
                            Solar panels, rainwater harvesting, green materials
                        </p>
                    </div>

                    <button
                        onClick={() => setShowResults(true)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg transition transform hover:scale-105"
                    >
                        Calculate Estimate
                    </button>
                </div>

                {/* Results Section */}
                <div className={`space-y-4 transition-opacity ${showResults ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">Cost Breakdown</h3>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Construction Cost:</span>
                                <span className="font-bold text-xl">${results.constructionCost.toLocaleString()}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Architecture Fees (10%):</span>
                                <span className="font-bold text-xl">${results.architectureFees.toLocaleString()}</span>
                            </div>

                            <div className="border-t-2 border-blue-200 pt-3 mt-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-800 font-semibold text-lg">Total Estimate:</span>
                                    <span className="font-bold text-3xl text-blue-600">${results.total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                        <h3 className="text-lg font-semibold text-gray-700 mb-3">Timeline</h3>
                        <div className="flex items-center gap-3">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                                <p className="font-bold text-2xl text-green-700">{results.timeline} months</p>
                                <p className="text-sm text-gray-600">Estimated completion time</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
                        <p className="text-xs text-gray-600 leading-relaxed">
                            <strong>Note:</strong> This is an estimated cost based on typical projects.
                            Final pricing depends on site conditions, materials, and specific requirements.
                            Schedule a consultation for an accurate quote.
                        </p>
                    </div>

                    <button
                        onClick={() => window.location.href = '/contact'}
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
                    >
                        Request Detailed Quote
                    </button>
                </div>
            </div>
        </div>
    )
}