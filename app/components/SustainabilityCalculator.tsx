'use client'

import { useState } from 'react'

export default function SustainabilityCalculator() {
    const [inputs, setInputs] = useState({
        solarPanels: true,
        rainwaterHarvesting: true,
        greywater: false,
        greenRoof: false,
        ledLighting: true,
        highEfficiencyHVAC: true,
        insulationUpgrade: true,
        tripleGlazingWindows: true,
        recycledMaterials: false,
        localMaterials: true
    })

    const calculateSavings = () => {
        let annualSavings = 0
        let co2Reduction = 0
        let waterSaving = 0

        if (inputs.solarPanels) {
            annualSavings += 2500
            co2Reduction += 4.5
        }
        if (inputs.rainwaterHarvesting) {
            annualSavings += 400
            waterSaving += 50000
        }
        if (inputs.greywater) {
            annualSavings += 300
            waterSaving += 30000
        }
        if (inputs.greenRoof) {
            annualSavings += 350
            co2Reduction += 1.2
        }
        if (inputs.ledLighting) {
            annualSavings += 600
            co2Reduction += 0.8
        }
        if (inputs.highEfficiencyHVAC) {
            annualSavings += 1200
            co2Reduction += 2.1
        }
        if (inputs.insulationUpgrade) {
            annualSavings += 800
            co2Reduction += 1.5
        }
        if (inputs.tripleGlazingWindows) {
            annualSavings += 450
            co2Reduction += 0.9
        }
        if (inputs.recycledMaterials) {
            co2Reduction += 2.0
        }
        if (inputs.localMaterials) {
            co2Reduction += 1.0
        }

        return {
            annual: annualSavings,
            lifetime: annualSavings * 20,
            co2: co2Reduction,
            water: waterSaving,
            payback: Math.round((annualSavings * 0.3 * 100) / annualSavings * 12) // months
        }
    }

    const results = calculateSavings()

    const features = [
        { id: 'solarPanels', name: 'Solar Panels', icon: '☀️', category: 'Energy' },
        { id: 'rainwaterHarvesting', name: 'Rainwater Harvesting', icon: '💧', category: 'Water' },
        { id: 'greywater', name: 'Greywater System', icon: '♻️', category: 'Water' },
        { id: 'greenRoof', name: 'Green Roof', icon: '🌱', category: 'Building' },
        { id: 'ledLighting', name: 'LED Lighting', icon: '💡', category: 'Energy' },
        { id: 'highEfficiencyHVAC', name: 'High-Efficiency HVAC', icon: '❄️', category: 'Energy' },
        { id: 'insulationUpgrade', name: 'Premium Insulation', icon: '🧱', category: 'Building' },
        { id: 'tripleGlazingWindows', name: 'Triple-Glazed Windows', icon: '🪟', category: 'Building' },
        { id: 'recycledMaterials', name: 'Recycled Materials', icon: '♻️', category: 'Materials' },
        { id: 'localMaterials', name: 'Local Materials', icon: '🏗️', category: 'Materials' }
    ]

    return (
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl shadow-2xl p-8 max-w-7xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Sustainability Impact Calculator</h2>
                <p className="text-gray-600">See how green features save money and help the planet</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Feature Selection */}
                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-xl font-bold mb-4">Select Sustainable Features</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                        {features.map(feature => (
                            <label
                                key={feature.id}
                                className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition ${inputs[feature.id as keyof typeof inputs]
                                        ? 'border-green-500 bg-green-50'
                                        : 'border-gray-200 bg-white hover:border-green-300'
                                    }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={inputs[feature.id as keyof typeof inputs]}
                                    onChange={(e) => setInputs({ ...inputs, [feature.id]: e.target.checked })}
                                    className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-600"
                                />
                                <span className="text-2xl mx-3">{feature.icon}</span>
                                <div className="flex-1">
                                    <p className="font-semibold">{feature.name}</p>
                                    <p className="text-xs text-gray-500">{feature.category}</p>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Results */}
                <div className="space-y-4">
                    <h3 className="text-xl font-bold mb-4">Impact Summary</h3>

                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                <span className="text-2xl">💰</span>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Annual Savings</p>
                                <p className="text-2xl font-bold text-green-600">${results.annual.toLocaleString()}</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500">20-year savings: ${results.lifetime.toLocaleString()}</p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-2xl">🌍</span>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">CO₂ Reduction</p>
                                <p className="text-2xl font-bold text-blue-600">{results.co2.toFixed(1)} tons/year</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500">Equivalent to planting {Math.round(results.co2 * 50)} trees</p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center">
                                <span className="text-2xl">💧</span>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Water Saved</p>
                                <p className="text-2xl font-bold text-cyan-600">{(results.water / 1000).toFixed(0)}K L/year</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500">{Math.round(results.water / 200)} average household years</p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                        <p className="text-sm text-gray-700 mb-2">
                            <strong>Estimated Payback Period</strong>
                        </p>
                        <p className="text-3xl font-bold text-purple-600">{results.payback} months</p>
                    </div>

                    <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold transition">
                        Get Detailed Report
                    </button>
                </div>
            </div>
        </div>
    )
}