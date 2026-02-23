export default function Timeline() {
    const milestones = [
        { year: '2000', title: 'Company Founded', description: 'James Wahome establishes Aptecon Solutions with a vision for sustainable architecture' },
        { year: '2005', title: 'First Major Award', description: 'Won Best Residential Design for the Muthaiga Villa project' },
        { year: '2010', title: 'Regional Expansion', description: 'Opened offices in Mombasa and Kisumu, serving all of Kenya' },
        { year: '2015', title: 'LEED Certification', description: 'Became LEED Accredited Professionals, pioneering green building in East Africa' },
        { year: '2020', title: '500th Project', description: 'Completed our 500th project - the Nairobi Corporate Tower' },
        { year: '2025', title: '25 Years of Excellence', description: 'Celebrating a quarter century of architectural innovation' }
    ]

    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
                    <p className="text-xl text-gray-600">25 years of innovation and excellence</p>
                </div>

                <div className="relative">
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>

                    {milestones.map((milestone, index) => (
                        <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                            <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                                    <h3 className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</h3>
                                    <h4 className="text-xl font-semibold mb-2">{milestone.title}</h4>
                                    <p className="text-gray-600">{milestone.description}</p>
                                </div>
                            </div>

                            <div className="w-2/12 flex justify-center">
                                <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                            </div>

                            <div className="w-5/12"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}