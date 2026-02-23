import type { Metadata } from 'next'
import Link from 'next/link'
import DarkModeToggle from '../components/DarkModeToggle' // Adjust path as needed

export const metadata: Metadata = {
    title: 'Terms of Service',
    description: 'Terms and conditions for using Aptecon Solutions services',
}

export default function TermsOfService() {
    return (
        <main className="min-h-screen pt-24 pb-16 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    {/* Title and Last Updated */}
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
                    <p className="text-gray-600 mb-8">Last updated: February 8, 2026</p>

                    {/* Content Sections */}
                    <div className="prose prose-lg max-w-none space-y-8">
                        {/* 1. Acceptance of Terms */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">1. Acceptance of Terms</h2>
                            <p className="text-gray-700 leading-relaxed">
                                By accessing or using the services provided by <strong>Aptecon Solutions</strong>, you agree to be bound by these Terms of Service, including all policies, guidelines, and additional terms referenced herein. If you do not agree to these terms, please refrain from using our services. These terms create a legal agreement between you (the user or client) and Aptecon Solutions, governing your use of our architectural, consulting, and related services.
                            </p>
                            <p className="text-gray-700 leading-relaxed mt-2">
                                We reserve the right to update or modify these terms at any time, with updates posted on our website. Continued use of our services signifies your acceptance of any changes.
                            </p>
                        </section>

                        {/* 2. Services Description */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">2. Services Description</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Aptecon Solutions offers a wide range of professional architectural and design services, including but not limited to:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Conceptual and detailed architectural design for residential, commercial, institutional, and public projects</li>
                                <li>Project management, supervision, and oversight throughout construction phases</li>
                                <li>Interior design and space planning with modern aesthetics</li>
                                <li>3D visualization, rendering, and virtual walkthroughs for client review</li>
                                <li>Sustainable and green building consulting to promote eco-friendly designs</li>
                                <li>Permitting, approval, and regulatory compliance assistance with local authorities</li>
                                <li>Post-occupancy evaluation and maintenance planning</li>
                            </ul>
                        </section>

                        {/* 3. Client Obligations */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">3. Client Obligations</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Clients are expected to actively participate and cooperate to ensure successful project delivery:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Provide accurate, complete, and timely information, including site data, preferences, and requirements</li>
                                <li>Make prompt decisions during design iterations and approvals</li>
                                <li>Ensure timely payments according to the agreed schedule</li>
                                <li>Grant access to the project site and relevant facilities when needed</li>
                                <li>Comply with all applicable laws, permits, and regulations</li>
                                <li>Respond to communication within reasonable timeframes to prevent delays</li>
                            </ul>
                        </section>

                        {/* 4. Fees and Payment */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">4. Fees and Payment</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Our fees are determined based on the scope and complexity of each project. Specific payment milestones are outlined in individual contracts:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                                <li>Initial consultation: Complimentary or fixed fee</li>
                                <li>Design phase: 40% upon signing the contract</li>
                                <li>Development phase: 30% after design approval</li>
                                <li>Construction documentation: 20% after completion of detailed drawings</li>
                                <li>Project completion and handover: 10% after final delivery</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                Late payments may incur interest charges, and all fees are exclusive of applicable taxes, including VAT or other levies.
                            </p>
                        </section>

                        {/* 5. Intellectual Property */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">5. Intellectual Property</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                All designs, drawings, reports, and related intellectual property created by Aptecon Solutions remain our property until full payment is received. Upon receipt of full payment, clients are granted a non-exclusive license to use the deliverables solely for the agreed project. Reproduction, modification, or sharing of our designs for other projects or purposes is prohibited without our prior written consent.
                            </p>
                        </section>

                        {/* 6. Project Changes */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">6. Project Changes</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Any modifications or scope changes after the initial approval may incur additional charges. We will communicate the costs and timelines associated with changes before proceeding. Clients shall approve or reject change proposals in writing.
                            </p>
                        </section>

                        {/* 7. Timeline and Delays */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">7. Timeline and Delays</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We aim to meet project schedules, but delays may happen due to factors beyond our control, such as permit approvals, client delays, weather, or force majeure events. We will communicate any expected delays promptly and work with clients to adjust timelines accordingly.
                            </p>
                        </section>

                        {/* 8. Warranties and Liability */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">8. Warranties and Liability</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We perform our services with professional care and skill. However, we do not guarantee:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                                <li>Approval of permits or future regulatory changes</li>
                                <li>Construction costs or contractor performance</li>
                                <li>Site conditions or unforeseen issues during construction</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                Our liability is limited to the value of our services. We are not liable for indirect damages or costs incurred outside our scope.
                            </p>
                        </section>

                        {/* 9. Termination */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">9. Termination</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Either party may terminate the agreement with 30 days written notice. Upon termination, clients shall pay all outstanding fees for work completed. We will provide all deliverables in progress and transfer ownership of the designs that have been paid for.
                            </p>
                        </section>

                        {/* 10. Confidentiality */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">10. Confidentiality</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We commit to maintaining the confidentiality of all client information, project details, and proprietary data. Confidential information will only be shared with team members and contractors involved in the project, and not disclosed to third parties without your explicit consent.
                            </p>
                        </section>

                        {/* 11. Dispute Resolution */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">11. Dispute Resolution</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                In case of disagreements, both parties agree to first seek resolution through good-faith negotiations. If unresolved, disputes will be submitted to mediation or arbitration in Nairobi, Kenya, under Kenyan law.
                            </p>
                        </section>

                        {/* 12. Modifications to Terms */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">12. Modifications to Terms</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We reserve the right to update these Terms of Service at any time. Changes will be posted on our website, with a revised effective date. Continued use of our services indicates acceptance of the new terms.
                            </p>
                        </section>

                        {/* 13. Governing Law */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">13. Governing Law</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                These Terms of Service shall be governed by and construed in accordance with the laws of Kenya. Any legal actions or disputes shall be filed in the courts located in Nairobi.
                            </p>
                        </section>

                        {/* 14. Force Majeure */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">14. Force Majeure</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We shall not be liable for failure or delay in performance due to causes beyond our control, including natural disasters, war, strikes, or government restrictions.
                            </p>
                        </section>

                        {/* 15. Entire Agreement */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">15. Entire Agreement</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                These Terms of Service, along with any other legal notices or policies posted on our website, constitute the entire agreement between you and Aptecon Solutions regarding our services.
                            </p>
                        </section>

                        {/* 16. Severability */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">16. Severability</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                If any provision of these terms is found invalid or unenforceable, the remaining provisions shall remain in full force and effect.
                            </p>
                        </section>

                        {/* 17. No Waiver */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">17. No Waiver</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                No failure or delay by either party in exercising any right under these terms shall operate as a waiver of that right.
                            </p>
                        </section>

                        {/* 18. Assignment */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">18. Assignment</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                You may not assign or transfer these terms without our prior written consent. We may freely assign these terms without restriction.
                            </p>
                        </section>

                        {/* 19. Contact & Support */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">19. Contact & Support</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                For questions or support regarding these Terms of Service, please contact us:
                            </p>
                            <div className="bg-gray-50 p-4 rounded-lg mb-4">
                                <p className="text-gray-700">
                                    <strong>Aptecon Solutions</strong><br />
                                    Westlands, Nairobi, Kenya<br />
                                    Email: <a href="mailto:legal@apteconsolutions.com" className="text-blue-600 hover:underline">legal@apteconsolutions.com</a><br />
                                    Phone: +254 700 123 456
                                </p>
                            </div>
                        </section>

                        {/* 20. Entire Agreement */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">20. Entire Agreement</h2>
                            <p className="text-gray-700 leading-relaxed">
                                These Terms of Service, together with our Privacy Policy and other legal notices, constitute the complete agreement between you and Aptecon Solutions regarding your use of our services. They supersede any prior agreements or communications.
                            </p>
                        </section>
                    </div>

                    {/* Accessibility & Footer Links */}
                    <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row gap-4 justify-center items-center text-center text-sm text-gray-600">
                        <a href="/privacy-policy" className="hover:underline text-blue-600">Privacy Policy</a>
                        <span className="mx-2">|</span>
                        <a href="/cookie-policy" className="hover:underline text-blue-600">Cookie Policy</a>
                        <span className="mx-2">|</span>
                        <a href="/contact" className="hover:underline text-blue-600">Contact Us</a>
                        {/* Accessibility link */}
                        <span className="mx-2">|</span>
                        <a href="#main" className="hover:underline text-blue-600">Skip to Main Content</a>
                        <span className="mx-2">|</span>
                        {/* Dark Mode Toggle */}
                        <DarkModeToggle />
                    </div>
                </div>
            </div>
        </main>
    )
}