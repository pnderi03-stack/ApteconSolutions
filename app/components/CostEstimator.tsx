'use client'

import { useState } from 'react'

export default function CostEstimator() {
    const [inputs, setInputs] = useState({
        projectType: 'residential',
        buildingType: 'new',
        floors: 1,
        totalArea: 200,
        finishQuality: 'standard',
        location: 'nairobi',
        includeDesign: true,
        includePermits: true,
        includeManagement: false,
        sustainable: false
    })

    const [showBreakdown, setShowBreakdown] = useState(false)

    const calculateCosts = () => {
        // Base construction cost per sqm
        const baseCosts: any = {
            residential: 45000,
            commercial: 55000,
            industrial: 40000,
            renovation: 30000
        }

        let constructionCost = baseCosts[inputs.projectType] * inputs.totalArea

        // Building type multiplier
        if (inputs.buildingType === 'new') {
            constructionCost *= 1.0
        } else if (inputs.buildingType === 'extension') {
            constructionCost *= 0.8
        } else {
            constructionCost *= 0.7 // renovation
        }

        // Floors multiplier
        if (inputs.floors > 2) {
            constructionCost *= 1 + ((inputs.floors - 2) * 0.05)
        }

        // Finish quality
        const qualityMultipliers: any = {
            basic: 0.8,
            standard: 1.0,
            premium: 1.3,
            luxury: 1.6
        }
        constructionCost *= qualityMultipliers[inputs.finishQuality]

        // Location adjustment
        const locationMultipliers: any = {
            nairobi: 1.0,
            mombasa: 0.95,
            kisumu: 0.85,
            nakuru: 0.9,
            other: 0.8
        }
        constructionCost *= locationMultipliers[inputs.location]

        // Sustainable features
        if (inputs.sustainable) {
            constructionCost *= 1.12
        }

        // Design fees
        const designFees = inputs.includeDesign ? constructionCost * 0.10 : 0

        // Permits and approvals
        const permitFees = inputs.includePermits ? constructionCost * 0.03 : 0

        // Project management
        const managementFees = inputs.includeManagement ? constructionCost * 0.05 : 0

        // Contingency
        const contingency = constructionCost * 0.10

        const total = constructionCost + designFees + permitFees + managementFees + contingency

        return {
            construction: Math.round(constructionCost),
            design: Math.round(designFees),
            permits: Math.round(permitFees),
            management: Math.round(managementFees),
            contingency: Math.round(contingency),
            total: Math.round(total),
            perSqm: Math.round(total / inputs.totalArea),
            timeline: Math.ceil(inputs.totalArea / 20) + (inputs.floors > 1 ? 2 : 0)
        }
    }

    const costs = calculateCosts()

    return (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-2xl p-8 max-w-7xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Construction Cost Estimator</h2>
                <p className="text-gray-600">Get an instant estimate for your construction project (KES)</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Input Form */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h3 className="text-xl font-bold mb-4">Project Details</h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Project Type</label>
                                <select
                                    value={inputs.projectType}
                                    onChange={(e) => setInputs({ ...inputs, projectType: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                                >
                                    <option value="residential">Residential</option>
                                    <option value="commercial">Commercial</option>
                                    <option value="industrial">Industrial</option>
                                    <option value="renovation">Renovation</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Building Type</label>
                                <select
                                    value={inputs.buildingType}
                                    onChange={(e) => setInputs({ ...inputs, buildingType: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                                >
                                    <option value="new">New Construction</option>
                                    <option value="extension">Extension</option>
                                    <option value="renovation">Renovation</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Total Area: {inputs.totalArea} sqm
                                </label>
                                <input
                                    type="range"
                                    min="50"
                                    max="2000"
                                    step="10"
                                    value={inputs.totalArea}
                                    onChange={(e) => setInputs({ ...inputs, totalArea: Number(e.target.value) })}
                                    className="w-full h-3 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                                />
                                <div className="flex justify-between text-xs text-gray-500 mt-1">
                                    <span>50 sqm</span>
                                    <span>2000 sqm</span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Number of Floors: {inputs.floors}
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={inputs.floors}
                                    onChange={(e) => setInputs({ ...inputs, floors: Number(e.target.value) })}
                                    className="w-full h-3 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                                />
                                <div className="flex justify-between text-xs text-gray-500 mt-1">
                                    <span>1 floor</span>
                                    <span>10 floors</span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Finish Quality</label>
                                <select
                                    value={inputs.finishQuality}
                                    onChange={(e) => setInputs({ ...inputs, finishQuality: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                                >
                                    <option value="basic">Basic</option>
                                    <option value="standard">Standard</option>
                                    <option value="premium">Premium</option>
                                    <option value="luxury">Luxury</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Location</label>
                                <select
                                    value={inputs.location}
                                    onChange={(e) => setInputs({ ...inputs, location: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                                >
                                    <option value="nairobi">Nairobi</option>
                                    <option value="mombasa">Mombasa</option>
                                    <option value="kisumu">Kisumu</option>
                                    <option value="nakuru">Nakuru</option>
                                    <option value="other">Other Location</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h3 className="text-xl font-bold mb-4">Additional Services</h3>

                        <div className="space-y-3">
                            <label className="flex items-center p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition">
                                <input
                                    type="checkbox"
                                    checked={inputs.includeDesign}
                                    onChange={(e) => setInputs({ ...inputs, includeDesign: e.target.checked })}
                                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-600"
                                />
                                <div className="ml-3 flex-1">
                                    <p className="font-semibold">Architectural Design (10%)</p>
                                    <p className="text-sm text-gray-600">Complete design and drawings</p>
                                </div>
                                <p className="text-blue-600 font-bold">+KES {costs.design.toLocaleString()}</p>
                            </label>

                            <label className="flex items-center p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition">
                                <input
                                    type="checkbox"
                                    checked={inputs.includePermits}
                                    onChange={(e) => setInputs({ ...inputs, includePermits: e.target.checked })}
                                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-600"
                                />
                                <div className="ml-3 flex-1">
                                    <p className="font-semibold">Permits & Approvals (3%)</p>
                                    <p className="text-sm text-gray-600">All necessary permits and approvals</p>
                                </div>
                                <p className="text-blue-600 font-bold">+KES {costs.permits.toLocaleString()}</p>
                            </label>

                            <label className="flex items-center p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition">
                                <input
                                    type="checkbox"
                                    checked={inputs.includeManagement}
                                    onChange={(e) => setInputs({ ...inputs, includeManagement: e.target.checked })}
                                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-600"
                                />
                                <div className="ml-3 flex-1">
                                    <p className="font-semibold">Project Management (5%)</p>
                                    <p className="text-sm text-gray-600">Full construction oversight</p>
                                </div>
                                <p className="text-blue-600 font-bold">+KES {costs.management.toLocaleString()}</p>
                            </label>

                            <label className="flex items-center p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition border-2 border-green-200">
                                <input
                                    type="checkbox"
                                    checked={inputs.sustainable}
                                    onChange={(e) => setInputs({ ...inputs, sustainable: e.target.checked })}
                                    className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-600"
                                />
                                <div className="ml-3 flex-1">
                                    <p className="font-semibold flex items-center gap-2">
                                        🌿 Sustainable Features (+12%)
                                    </p>
                                    <p className="text-sm text-gray-600">Solar, rainwater, green materials</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl p-6 shadow-2xl sticky top-24">
                        <h3 className="text-xl font-bold mb-6">Cost Estimate</h3>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                                <span className="text-blue-100">Construction</span>
                                <span className="font-bold">KES {costs.construction.toLocaleString()}</span>
                            </div>

                            {inputs.includeDesign && (
                                <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                                    <span className="text-blue-100">Design Fees</span>
                                    <span className="font-bold">KES {costs.design.toLocaleString()}</span>
                                </div>
                            )}

                            {inputs.includePermits && (
                                <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                                    <span className="text-blue-100">Permits</span>
                                    <span className="font-bold">KES {costs.permits.toLocaleString()}</span>
                                </div>
                            )}

                            {inputs.includeManagement && (
                                <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                                    <span className="text-blue-100">Management</span>
                                    <span className="font-bold">KES {costs.management.toLocaleString()}</span>
                                </div>
                            )}

                            <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                                <span className="text-blue-100">Contingency (10%)</span>
                                <span className="font-bold">KES {costs.contingency.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-6">
                            <p className="text-blue-100 text-sm mb-1">Total Estimated Cost</p>
                            <p className="text-4xl font-bold">KES {costs.total.toLocaleString()}</p>
                            <p className="text-blue-100 text-sm mt-2">KES {costs.perSqm.toLocaleString()} per sqm</p>
                        </div>

                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-6">
                            <p className="text-blue-100 text-sm mb-1">Estimated Timeline</p>
                            <p className="text-3xl font-bold">{costs.timeline} months</p>
                        </div>

                        <button
                            onClick={() => setShowBreakdown(!showBreakdown)}
                            className="w-full bg-white text-blue-600 hover:bg-blue-50 py-3 rounded-lg font-bold transition mb-3"
                        >
                            {showBreakdown ? 'Hide' : 'Show'} Detailed Breakdown
                        </button>

                        <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold transition">
                            Request Official Quote
                        </button>

                        <p className="text-xs text-blue-100 text-center mt-4">
                            *Estimates are approximate. Final costs depend on specific requirements and site conditions.
                        </p>
                    </div>

                    {showBreakdown && (
                        <div className="bg-white rounded-xl p-6 shadow-lg">
                            <h4 className="font-bold mb-4">Cost Breakdown</h4>
                            <div className="space-y-3 text-sm">
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-gray-600">Materials (40%)</span>
                                        <span className="font-semibold">KES {Math.round(costs.construction * 0.4).toLocaleString()}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-gray-600">Labor (35%)</span>
                                        <span className="font-semibold">KES {Math.round(costs.construction * 0.35).toLocaleString()}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-gray-600">Equipment (15%)</span>
                                        <span className="font-semibold">KES {Math.round(costs.construction * 0.15).toLocaleString()}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-gray-600">Overhead (10%)</span>
                                        <span className="font-semibold">KES {Math.round(costs.construction * 0.10).toLocaleString()}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}