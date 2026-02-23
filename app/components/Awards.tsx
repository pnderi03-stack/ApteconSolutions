import Image from 'next/image'

export default function Awards() {
    const awards = [
        { year: '2025', title: 'Best Sustainable Design', org: 'Kenya Architecture Awards', icon: '🏆' },
        { year: '2024', title: 'Excellence in Commercial Architecture', org: 'East Africa Design Awards', icon: '⭐' },
        { year: '2024', title: 'LEED Gold Certification', org: 'Multiple Projects', icon: '🌿' },
        { year: '2023', title: 'Innovation in Green Building', org: 'Sustainable Architecture Society', icon: '💡' },
        { year: '2023', title: 'Architect of the Year', org: 'Kenya Institute of Architects', icon: '👑' },
        { year: '2022', title: 'Best Residential Project', org: 'Design Excellence Awards', icon: '🏠' }
    ]

    return (
        <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Awards & Recognition</h2>
                    <p className="text-xl text-gray-600">50+ prestigious awards for design excellence</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {awards.map((award, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                            <div className="flex items-start gap-4">
                                <div className="text-5xl">{award.icon}</div>
                                <div>
                                    <div className="text-blue-600 font-bold text-sm mb-1">{award.year}</div>
                                    <h3 className="font-bold text-lg mb-1">{award.title}</h3>
                                    <p className="text-sm text-gray-600">{award.org}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <div className="inline-block bg-white px-8 py-4 rounded-xl shadow-lg">
                        <p className="text-4xl font-bold text-blue-600 mb-2">50+</p>
                        <p className="text-gray-600">Total Awards Won</p>
                    </div>
                </div>
            </div>
        </section>
    )
}