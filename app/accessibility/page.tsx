import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
    title: 'Accessibility Statement',
    description: 'Our commitment to digital accessibility',
}

export default function AccessibilityStatement() {
    return (
        <main className="min-h-screen pt-24 pb-16 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    <h1 className="text-4xl font-bold mb-4">Accessibility Statement</h1>
                    <p className="text-gray-600 mb-8">Last updated: February 8, 2026</p>

                    <div className="prose prose-lg max-w-none space-y-6">
                        <section>
                            <h2 className="text-2xl font-bold mb-3">Our Commitment</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Aptecon Solutions is committed to ensuring digital accessibility for people with disabilities.
                                We continually improve the user experience for everyone and apply relevant accessibility standards.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Conformance Status</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                This website strives to conform to Level AA of the Web Content Accessibility Guidelines (WCAG) 2.1.
                                These guidelines explain how to make web content more accessible for people with disabilities.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Conformance with these guidelines helps make the website usable for all people, regardless of ability.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Accessibility Features</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                Our website includes the following accessibility features:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Keyboard navigation support throughout the site</li>
                                <li>Alternative text for images and graphics</li>
                                <li>Proper heading structure for screen readers</li>
                                <li>Sufficient color contrast ratios</li>
                                <li>Responsive design that works on various devices</li>
                                <li>Clear and consistent navigation</li>
                                <li>Form labels and error messages</li>
                                <li>Skip to main content link</li>
                                <li>ARIA landmarks for screen readers</li>
                                <li>Resizable text without loss of functionality</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Known Limitations</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                Despite our efforts, some content may not yet be fully accessible. We are actively working to address these issues:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Some third-party embedded content may not be fully accessible</li>
                                <li>Older PDF documents may not meet current accessibility standards</li>
                                <li>Some complex interactive features are being enhanced</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Assistive Technologies</h2>
                            <p className="text-gray-700 leading-relaxed">
                                This website is designed to be compatible with:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-3">
                                <li>Screen readers (JAWS, NVDA, VoiceOver)</li>
                                <li>Screen magnification software</li>
                                <li>Speech recognition software</li>
                                <li>Keyboard-only navigation</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Feedback and Contact</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers,
                                please contact us:
                            </p>
                            <div className="bg-blue-50 p-6 rounded-lg">
                                <p className="text-gray-700 mb-2">
                                    <strong>Email:</strong> accessibility@apteconsolutions.com
                                </p>
                                <p className="text-gray-700 mb-2">
                                    <strong>Phone:</strong> +254 700 123 456
                                </p>
                                <p className="text-gray-700">
                                    <strong>Address:</strong> Westlands, Nairobi, Kenya
                                </p>
                            </div>
                            <p className="text-gray-700 leading-relaxed mt-4">
                                We aim to respond to accessibility feedback within 2 business days and to propose a solution within 10 business days.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Technical Specifications</h2>
                            <p className="text-gray-700 leading-relaxed">
                                The accessibility of this website relies on the following technologies:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-3">
                                <li>HTML5</li>
                                <li>WAI-ARIA</li>
                                <li>CSS3</li>
                                <li>JavaScript (with graceful degradation)</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Assessment Methods</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We assess the accessibility of our website through:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Self-evaluation using automated tools</li>
                                <li>Manual testing with keyboard navigation</li>
                                <li>Screen reader testing</li>
                                <li>User testing with people with disabilities</li>
                                <li>Third-party accessibility audits</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3">Continuous Improvement</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Accessibility is an ongoing effort. We regularly review and update our website to improve accessibility.
                                This statement will be updated as we make improvements and as standards evolve.
                            </p>
                        </section>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-200">
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link href="/privacy-policy" className="text-blue-600 hover:text-blue-700 font-semibold">
                                Privacy Policy
                            </Link>
                            <span className="text-gray-400">•</span>
                            <Link href="/terms" className="text-blue-600 hover:text-blue-700 font-semibold">
                                Terms of Service
                            </Link>
                            <span className="text-gray-400">•</span>
                            <Link href="/contact" className="text-blue-600 hover:text-blue-700 font-semibold">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}