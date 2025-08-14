import Head from "next/head";

export default function Privacy() {
    return (
        <section
            aria-labelledby="author-name"
            className="relative max-w-6xl mx-auto px-8 my-5"
        >
            <article className="sm:px-6 lg:px-5 py-5 text-gray-900">
                <h1 className="text-3xl font-extrabold mb-5 text-gray-900">
                    Privacy Policy for Gotokal.com
                </h1>

                <p className="mb-8 text-gray-700">
                    <strong>Effective Date:</strong> August 12, 2025
                </p>

                <section className="mb-8" id="information-we-collect">
                    <h2 className="text-2xl font-semibold mb-3">1. Information We Collect</h2>
                    <p>We collect the following types of information:</p>
                    <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700">
                        <li>
                            <strong>Personal Information:</strong> When you register, contact
                            us, or use our services, we may collect your name, email address,
                            phone number, and other information you voluntarily provide.
                        </li>
                        <li>
                            <strong>Usage Data:</strong> We automatically collect information
                            about how you use our website, including IP address, browser
                            type, pages visited, and duration of visits.
                        </li>
                        <li>
                            <strong>Cookies and Tracking Technologies:</strong> We use cookies
                            and similar technologies to personalize your experience, analyze
                            site traffic, and enhance security.
                        </li>
                    </ul>
                </section>

                <section className="mb-8" id="how-we-use-your-information">
                    <h2 className="text-2xl font-semibold mb-3">2. How We Use Your Information</h2>
                    <p>Your data helps us:</p>
                    <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700">
                        <li>Provide and maintain our services effectively.</li>
                        <li>Respond to your inquiries and customer support requests.</li>
                        <li>Improve our website’s content, layout, and services.</li>
                        <li>Send you important updates, newsletters, or promotional materials (with your consent).</li>
                        <li>Monitor and prevent fraudulent or unauthorized activities.</li>
                    </ul>
                </section>

                <section className="mb-8" id="cookies-and-tracking">
                    <h2 className="text-2xl font-semibold mb-3">3. Cookies and Tracking</h2>
                    <p className="text-gray-700">
                        Gotokal.com uses cookies to remember your preferences, understand usage
                        patterns for analytics, and enhance security features. You can control
                        cookie preferences via your browser settings, but disabling cookies
                        may affect some site features.
                    </p>
                </section>

                <section className="mb-8" id="sharing-your-information">
                    <h2 className="text-2xl font-semibold mb-3">4. Sharing Your Information</h2>
                    <p className="text-gray-700">
                        We do <strong>not</strong> sell or rent your personal information.
                    </p>
                    <p className="mt-2 text-gray-700">
                        We may share data with trusted third-party service providers who help us
                        operate the website or provide services to you, under strict confidentiality
                        agreements.
                    </p>
                    <p className="mt-2 text-gray-700">
                        We may also disclose your information if required by law or to protect our rights.
                    </p>
                </section>

                <section className="mb-8" id="data-security">
                    <h2 className="text-2xl font-semibold mb-3">5. Data Security</h2>
                    <p className="text-gray-700">
                        We implement reasonable security measures to protect your data from unauthorized
                        access, disclosure, alteration, or destruction. However, no online transmission
                        or storage method is 100% secure. Please use caution when sharing sensitive information.
                    </p>
                </section>

                <section className="mb-8" id="your-rights">
                    <h2 className="text-2xl font-semibold mb-3">6. Your Rights</h2>
                    <p className="text-gray-700">
                        Depending on your location, you may have rights regarding your personal data, including:
                    </p>
                    <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700">
                        <li>Accessing and obtaining copies of your data.</li>
                        <li>Requesting corrections or deletions.</li>
                        <li>Objecting to or restricting processing.</li>
                        <li>Withdrawing consent where applicable.</li>
                    </ul>
                    <p className="mt-2 text-gray-700">
                        To exercise your rights, please contact us at the email below.
                    </p>
                </section>

                <section className="mb-8" id="childrens-privacy">
                    <h2 className="text-2xl font-semibold mb-3">7. Children’s Privacy</h2>
                    <p className="text-gray-700">
                        Gotokal.com is <strong>not</strong> directed at children under 13 years old. We do not knowingly collect personal data from children without parental consent.
                    </p>
                </section>

                <section className="mb-8" id="changes-to-policy">
                    <h2 className="text-2xl font-semibold mb-3">8. Changes to This Policy</h2>
                    <p className="text-gray-700">
                        We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The effective date will be updated accordingly.
                    </p>
                </section>

                <section id="contact-us">
                    <h2 className="text-2xl font-semibold mb-3">9. Contact Us</h2>
                    <p className="text-gray-700">
                        For questions, concerns, or to exercise your privacy rights, please contact:
                    </p>
                    <p className="text-indigo-600 underline mt-1">
                        <a href="mailto:privacy@gotokal.com">privacy@gotokal.com</a>
                    </p>
                </section>
            </article>
        </section>
    );
}
