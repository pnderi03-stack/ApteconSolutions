'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const faqs = [
        {
            question: 'What is the cost of hiring an architect?',
            answer: 'Our fees range from 8% to 15% of the total construction cost, depending on project complexity. Contact us for a detailed quote.',
        },
        {
            question: 'How long does the design process take?',
            answer: 'Design typically takes 2-6 months based on project size. Residential projects are faster, while commercial ones may take longer.',
        },
        {
            question: 'Will you handle permits and approvals?',
            answer: 'Yes, we manage all permits including NCA, NEMA, and local approvals, ensuring compliance with Kenyan regulations.',
        },
        {
            question: 'Can you work within my budget?',
            answer: 'Absolutely. We tailor designs to your budget, offering cost-saving strategies like phased construction and value engineering.',
        },
        {
            question: 'What makes your firm different?',
            answer: 'With 25+ years of experience, 500+ projects, awards, and LEED accreditation, we combine expertise with sustainable practices.',
        },
        {
            question: 'Do you offer project management?',
            answer: 'Yes, from site supervision to contractor coordination, we ensure your project stays on schedule and within budget.',
        },
        {
            question: 'Can I see your project portfolio?',
            answer: 'Certainly! Visit our Projects page or schedule a consultation to view diverse case studies and testimonials.',
        },
        {
            question: 'How do I start my project?',
            answer: 'Contact us via phone, email, or online booking. We’ll discuss your needs and prepare a detailed proposal.',
        },
        {
            question: 'What is your approach to green building?',
            answer: 'We prioritize energy efficiency, eco-friendly materials, and LEED standards to promote sustainable development.',
        },
        {
            question: 'Do you work on international projects?',
            answer: 'Yes! We serve clients globally, adhering to international standards and collaborating with local partners.',
        },
        {
            question: 'How do you ensure timely delivery?',
            answer: 'Through detailed planning, regular site checks, and proactive risk management, we keep projects on track.',
        },
        {
            question: 'Can I request changes after approval?',
            answer: 'Yes, but changes after approval may incur extra costs and affect timelines. We review and approve all modifications.',
        },
        {
            question: 'Do you provide post-construction support?',
            answer: 'Yes, including maintenance advice, performance evaluation, and ongoing consultation if needed.',
        },
        {
            question: 'What is your cancellation policy?',
            answer: 'Projects can be canceled with written notice. Paid deposits are non-refundable, and payments are due for work completed.',
        },
    ]

    return (
        <section className="max-w-6xl mx-auto px-4 py-20">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                <p className="text-xl text-gray-600">Find answers to common questions about our services</p>
            </div>

            {/* Use grid layout for two-column arrangement */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-lg overflow-hidden"
                    >
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition"
                        >
                            {/* Smaller font size for questions */}
                            <span className="text-sm font-semibold text-gray-800">{faq.question}</span>
                            <svg
                                className={`w-4 h-4 text-blue-600 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        {openIndex === index && (
                            <div className="px-4 pb-4">
                                {/* Larger font size for answers */}
                                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Contact section */}
            <div className="text-center mt-12">
                <p className="text-gray-600 mb-4">Still have questions?</p>
                <Link
                    href="/contact"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                    Contact Us
                </Link>
            </div>
        </section>
    )
}