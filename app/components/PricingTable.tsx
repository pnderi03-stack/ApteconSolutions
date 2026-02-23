export default function PricingTable() {
    const plans = [
        {
            name: 'Design Package',
            price: '500K',
            description: 'Perfect for simple projects',
            features: [
                'Initial consultation',
                'Concept designs (3 options)',
                'Basic 3D visualization',
                '2D floor plans',
                'Material suggestions',
                'Email support'
            ],
            cta: 'Get Started',
            popular: false
        },
        {
            name: 'Full Service',
            price: '1.5M',
            description: 'Our most popular package',
            features: [
                'Everything in Design Package',
                'Complete construction documents',
                'Permit assistance',
                'Project management',
                'Site supervision',
                'Multiple design revisions',
                'Photorealistic 3D renderings',
                'Priority support'
            ],
            cta: 'Most Popular',
            popular: true
        },
        {
            name: 'Premium',
            price: 'Custom',
            description: 'For complex projects',
            features: [
                'Everything in Full Service',
                'Dedicated project architect',
                'Interior design services',
                'Smart home integration',
                'Green building certification',
                'VR walkthroughs',
                'Post-completion support',
                '24/7 support'
            ],
            cta: 'Contact Us',
            popular: false
        }
    ]

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Transparent Pricing</h2>
                    <p className="text-xl text-gray-600">Choose the package that fits your needs</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-2xl shadow-lg overflow-hidden ${plan.popular ? 'ring-4 ring-blue-600 transform scale-105' : ''
                                }`}
                        >
                            {plan.popular && (
                                <div className="bg-blue-600 text-white text-center py-2 font-bold text-sm">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                                <p className="text-gray-600 mb-4">{plan.description}</p>

                                <div className="mb-6">
                                    <span className="text-5xl font-bold">KES {plan.price}</span>
                                    {plan.price !== 'Custom' && <span className="text-gray-500"> starting</span>}
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    className={`w-full py-4 rounded-lg font-bold transition ${plan.popular
                                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                            : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                                        }`}
                                >
                                    {plan.cta}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-center text-gray-600 mt-12">
                    All packages include a free initial consultation. Custom quotes available for unique projects.
                </p>
            </div>
        </section>
    )
}