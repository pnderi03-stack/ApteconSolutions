import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Privacy Policy - Aptecon Solutions',
    description: 'Privacy Policy for Aptecon Solutions. Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white pt-24 pb-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-blue-100 text-lg">Last Updated: February 9, 2026</p>
                </div>
            </section>

            {/* Table of Contents */}
            <section className="max-w-4xl mx-auto px-4 mb-16 bg-gray-50 p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold mb-4">Table of Contents</h2>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="mb-2 font-semibold">1. Introduction</p>
                        <p className="mb-2 font-semibold">2. Information We Collect</p>
                        <p className="mb-2 font-semibold">3. How We Use Your Data</p>
                        <p className="mb-2 font-semibold">4. Data Security & Retention</p>
                        <p className="mb-2 font-semibold">5. Your Rights & Choices</p>
                        <p className="mb-2 font-semibold">6. Cookies & Tracking Technologies</p>
                        <p className="mb-2 font-semibold">7. Third-Party Services & Links</p>
                        <p className="mb-2 font-semibold">8. Children's Privacy</p>
                        <p className="mb-2 font-semibold">9. International Data Transfers</p>
                        <p className="mb-2 font-semibold">10. How to Contact Us</p>
                        <p className="mb-2 font-semibold">11. Updates to this Policy</p>
                        {/* Add more sections as needed */}
                    </div>
                    <div>
                        <p className="mb-2 font-semibold">12. Data Sharing & Disclosures</p>
                        <p className="mb-2 font-semibold">13. Automated Decision-Making & Profiling</p>
                        <p className="mb-2 font-semibold">14. Data Protection & Compliance</p>
                        <p className="mb-2 font-semibold">15. Data Subject Rights</p>
                        <p className="mb-2 font-semibold">16. Data Minimization & Purpose Limitation</p>
                        <p className="mb-2 font-semibold">17. Security Measures</p>
                        <p className="mb-2 font-semibold">18. Incident Response & Breach Notification</p>
                        <p className="mb-2 font-semibold">19. Data Erasure & End-of-Life</p>
                        <p className="mb-2 font-semibold">20. Employee & Vendor Data</p>
                        <p className="mb-2 font-semibold">21. Privacy Governance & Contact</p>
                        <p className="mb-2 font-semibold">22. Regulatory Compliance</p>
                        {/* Add more sections as needed */}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <article className="max-w-4xl mx-auto px-4 prose prose-lg mb-16">
                {/* 1. Introduction */}
                <section id="section-1" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">1. Introduction</h2>
                    <p className="text-gray-700 mb-4">
                        At <strong>Aptecon Solutions</strong>, we value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, process, and safeguard information when you visit our website <a href="https://www.apteconsolutions.com" className="text-blue-600 hover:underline">www.apteconsolutions.com</a>, engage with our architectural and design services, or contact us through other channels. Our goal is to be transparent about our practices and ensure your rights are protected under applicable laws, including Kenya’s Data Protection Act 2019 and international standards.
                    </p>
                    <p className="text-gray-700 mb-4">
                        As a leading architectural firm based in Nairobi, Kenya, with regional operations, we handle a wide range of personal and business data. Protecting this data is fundamental to our reputation and your trust.
                    </p>
                </section>

                {/* 2. Information We Collect */}
                <section id="section-2" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">2. Information We Collect</h2>
                    <p className="text-gray-700 mb-4">
                        We collect information through various means, including directly from you, automatically via your interactions, and from third-party sources. This data helps us deliver quality services, comply with legal obligations, and improve user experience.
                    </p>
                </section>

                {/* 3. Directly Provided Information */}
                <section id="section-3" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">3. Information You Provide Directly</h2>
                    <ul className="list-disc ml-6 space-y-2 text-gray-700">
                        <li>Personal details (name, email, phone, address)</li>
                        <li>Project specifications and requirements</li>
                        <li>Business registration and tax details</li>
                        <li>Payment and invoice information</li>
                        <li>Correspondence, feedback, and inquiries</li>
                        <li>Account credentials and preferences</li>
                    </ul>
                </section>

                {/* 4. Automatically Collected Information */}
                <section id="section-4" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">4. Automatically Collected Information</h2>
                    <ul className="list-disc ml-6 space-y-2 text-gray-700">
                        <li>IP addresses and device identifiers</li>
                        <li>Browser type, language, and operating system</li>
                        <li>Pages visited, time spent, and navigation paths</li>
                        <li>Referrer URLs and interaction data</li>
                        <li>Location information derived from IP addresses</li>
                    </ul>
                </section>

                {/* 5. Data from Third Parties */}
                <section id="section-5" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">5. Data from Third Parties</h2>
                    <p className="text-gray-700 mb-4">
                        We may receive information from trusted partners, social media platforms, or publicly available sources to verify identities, enhance profiles, and improve our services.
                    </p>
                </section>

                {/* 6. How We Use Your Data */}
                <section id="section-6" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">6. How We Use Your Data</h2>
                    <ul className="list-disc ml-6 space-y-2 text-gray-700">
                        <li>Providing and managing architectural and project services</li>
                        <li>Responding to inquiries and customer support</li>
                        <li>Sending updates, newsletters, and marketing (with consent)</li>
                        <li>Processing transactions and payments</li>
                        <li>Improving our website, applications, and services</li>
                        <li>Ensuring security and preventing fraud</li>
                    </ul>
                </section>

                {/* 7. Data Security */}
                <section id="section-7" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">7. Data Security</h2>
                    <p className="text-gray-700 mb-4">
                        We implement robust security measures, including encryption, firewalls, access controls, and staff training, to protect your personal data from unauthorized access, alteration, disclosure, or destruction.
                    </p>
                </section>

                {/* 8. Data Retention */}
                <section id="section-8" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">8. Data Retention</h2>
                    <p className="text-gray-700 mb-4">
                        Your data is retained only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. When no longer needed, data is securely deleted.
                    </p>
                </section>

                {/* 9. Your Privacy Rights */}
                <section id="section-9" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">9. Your Privacy Rights & Choices</h2>
                    <p className="text-gray-700 mb-4">
                        You have rights to access, correct, delete, restrict, or object to the processing of your personal data, as well as the right to data portability. You can exercise these rights by contacting us at <a href="mailto:privacy@apteconsolutions.com" className="text-blue-600 hover:underline">privacy@apteconsolutions.com</a>.
                    </p>
                </section>

                {/* 10. How to Exercise Your Rights */}
                <section id="section-10" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">10. How to Exercise Your Rights</h2>
                    <p className="text-gray-700 mb-4">
                        Submit requests via email to <a href="mailto:privacy@apteconsolutions.com" className="text-blue-600 hover:underline">privacy@apteconsolutions.com</a>. We will respond within 30 days and assist you with your requests, including data access, correction, deletion, or restrictions.
                    </p>
                </section>

                {/* 11. Updates to This Policy */}
                <section id="section-11" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">11. Updates to This Policy</h2>
                    <p className="text-gray-700 mb-4">
                        We periodically update this Privacy Policy to reflect changes in our practices or legal requirements. Updates will be posted on this page with a new effective date. We encourage you to review the policy regularly.
                    </p>
                </section>

                {/* 12. International Data Transfers */}
                <section id="section-12" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">12. International Data Transfers</h2>
                    <p className="text-gray-700 mb-4">
                        Your data may be transferred to, stored, and processed in countries outside Kenya, including regions with different data protection laws. We employ adequate safeguards, including contractual commitments, to ensure your data remains protected.
                    </p>
                </section>

                {/* 13. Kenya Privacy Rights */}
                <section id="section-13" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">13. Kenya Privacy Rights</h2>
                    <p className="text-gray-700 mb-4">
                        Under the Data Protection Act 2019, Kenyan residents have rights including access, correction, deletion, and objection to processing. Complaints can be directed to the Office of the Data Protection Commissioner (ODPC) at <a href="mailto:info@odpc.go.ke" className="text-blue-600 hover:underline">info@odpc.go.ke</a>.
                    </p>
                </section>

                {/* 14. Contact Information */}
                <section id="section-14" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">14. Contact Us</h2>
                    <p className="text-gray-700 mb-4">
                        For questions, concerns, or exercising your rights, contact us at: <br />
                        Email: <a href="mailto:privacy@apteconsolutions.com" className="text-blue-600 hover:underline">privacy@apteconsolutions.com</a> <br />
                        Phone: +254 700 123 456 <br />
                        Address: Aptecon Solutions, Nairobi, Kenya
                    </p>
                </section>

                {/* 15. Legal Basis */}
                <section id="section-15" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">15. Legal Basis for Processing</h2>
                    <p className="text-gray-700 mb-4">
                        We process personal data based on contractual necessity, legal obligations, your consent, or legitimate interests such as improving our services. We only process data for specified, explicit, and legitimate purposes.
                    </p>
                </section>

                {/* 16. Sharing Data */}
                <section id="section-16" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">16. Data Sharing & Disclosures</h2>
                    <p className="text-gray-700 mb-4">
                        We share data with trusted subprocessors, project partners, regulatory authorities, and in compliance with legal obligations. We do not sell personal data to third parties.
                    </p>
                </section>

                {/* 17. Automated Decisions & Profiling */}
                <section id="section-17" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">17. Automated Decision-Making & Profiling</h2>
                    <p className="text-gray-700 mb-4">
                        We may use automated tools for analytics, marketing, and service personalization. You have the right to request human review of automated decisions affecting you.
                    </p>
                </section>

                {/* 18. Data Security & Compliance */}
                <section id="section-18" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">18. Data Security & Compliance</h2>
                    <p className="text-gray-700 mb-4">
                        We follow industry standards including encryption, access controls, and regular audits. We comply with applicable laws such as GDPR, Kenya Data Protection Act, and others.
                    </p>
                </section>

                {/* 19. Rights & Access */}
                <section id="section-19" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">19. Your Rights & Access</h2>
                    <p className="text-gray-700 mb-4">
                        You can request access, correction, or deletion of your data. To do so, contact our privacy team at <a href="mailto:privacy@apteconsolutions.com" className="text-blue-600 hover:underline">privacy@apteconsolutions.com</a>. We respond within 30 days.
                    </p>
                </section>

                {/* 20. Data Minimization & Purpose Limitation */}
                <section id="section-20" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">20. Data Minimization & Purpose</h2>
                    <p className="text-gray-700 mb-4">
                        We only collect data necessary for our services. Data is used solely for the purposes disclosed and not for incompatible activities unless further consent is obtained.
                    </p>
                </section>

                {/* 21. Security Measures */}
                <section id="section-21" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">21. Security Measures</h2>
                    <p className="text-gray-700 mb-4">
                        We employ encryption, secure servers, intrusion detection, and staff training to protect your data from unauthorized access or breaches.
                    </p>
                </section>

                {/* 22. Breach Notification */}
                <section id="section-22" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">22. Breach Notification</h2>
                    <p className="text-gray-700 mb-4">
                        In case of a data breach, we will notify affected individuals and relevant authorities promptly, in accordance with applicable laws, detailing the nature and scope of the breach.
                    </p>
                </section>

                {/* 23. Data Subject Rights */}
                <section id="section-23" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">23. Data Subject Rights</h2>
                    <p className="text-gray-700 mb-4">
                        You have rights to access, correct, delete, restrict, or object to our data processing activities. Exercise rights by contacting us at <a href="mailto:privacy@apteconsolutions.com" className="text-blue-600 hover:underline">privacy@apteconsolutions.com</a>.
                    </p>
                </section>

                {/* 24. Data Erasure & End-of-Life */}
                <section id="section-24" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">24. Data Erasure & End-of-Life</h2>
                    <p className="text-gray-700 mb-4">
                        We securely delete or anonymize data when it is no longer needed, upon your request, or when retention periods expire. Physical documents are shredded, digital data securely erased.
                    </p>
                </section>

                {/* 25. Employee & Vendor Data */}
                <section id="section-25" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">25. Employee & Vendor Data</h2>
                    <p className="text-gray-700 mb-4">
                        Employee and vendor data are stored securely with access limited to authorized personnel. Data retention complies with employment and tax laws.
                    </p>
                </section>

                {/* 26. Privacy Governance & Contact */}
                <section id="section-26" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">26. Privacy Governance & Contact</h2>
                    <p className="text-gray-700 mb-4">
                        Our Data Protection Officer (DPO) oversees privacy compliance. Contact the DPO at <a href="mailto:dpo@apteconsolutions.com" className="text-blue-600 hover:underline">dpo@apteconsolutions.com</a> for privacy questions or concerns.
                    </p>
                </section>

                {/* 27. Regulatory Compliance */}
                <section id="section-27" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">27. Regulatory Compliance</h2>
                    <p className="text-gray-700 mb-4">
                        We adhere to laws including Kenya’s Data Protection Act, GDPR, CCPA, and others where applicable. We conduct periodic reviews to ensure ongoing compliance.
                    </p>
                </section>

                {/* 28. Data Processing & Security Audits */}
                <section id="section-28" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">28. Data Processing & Security Audits</h2>
                    <p className="text-gray-700 mb-4">
                        Regular audits and assessments verify security controls and compliance. We document processing activities and conduct privacy impact assessments for high-risk activities.
                    </p>
                </section>

                {/* 29. Staff Training & Awareness */}
                <section id="section-29" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">29. Staff Training & Awareness</h2>
                    <p className="text-gray-700 mb-4">
                        All staff handling personal data undergo annual privacy and security training. We foster a privacy-aware culture through ongoing education.
                    </p>
                </section>

                {/* 30. Data Breach Response */}
                <section id="section-30" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">30. Data Breach Response & Management</h2>
                    <p className="text-gray-700 mb-4">
                        Our breach response team acts swiftly to contain, investigate, and notify affected parties. Breach reports are maintained and reviewed regularly.
                    </p>
                </section>

                {/* 31. Data Subject Rights Management */}
                <section id="section-31" className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">31. Managing Data Subject Rights</h2>
                    <p className="text-gray-700 mb-4">
                        Requests are tracked from receipt to resolution. We respond within legal timeframes, ensuring your rights are respected and fulfilled.
                    </p>
                </section>

                {/* Final Summary & Call to Action */}
                <div className="bg-blue-100 border-l-4 border-blue-600 p-6 rounded mb-8">
                    <h3 className="font-bold mb-2">Last Updated: February 9, 2026</h3>
                    <p className="text-gray-800 mb-4">
                        This Privacy Policy details our commitment to safeguarding your data and ensuring transparency in all our practices. For questions or concerns, contact us at <a href="mailto:privacy@apteconsolutions.com" className="text-blue-600 hover:underline">privacy@apteconsolutions.com</a>.
                    </p>
                </div>
                {/* CTA */}
                <section className="max-w-4xl mx-auto px-4 mb-16">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-12 text-center shadow-lg">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Privacy Is Our Priority</h2>
                        <p className="text-xl mb-6">Trust us to handle your personal data with care, transparency, and compliance.</p>
                        <a
                            href="mailto:privacy@apteconsolutions.com"
                            className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg font-bold text-lg inline-block transition"
                        >
                            Contact Our Privacy Team
                        </a>
                    </div>
                </section>
            </article>
        </main>
    )
}