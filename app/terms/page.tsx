import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - Decision Helper Usage Terms",
  description: "Read Decision Helper's terms of service to understand the rules and guidelines for using our decision-making tools and resources.",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last Updated: May 18, 2026</p>

        <div className="prose prose-lg max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700">
              By accessing and using Decision Helper, you accept and agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Use of Services</h2>
            <p className="text-gray-700 mb-4">
              Decision Helper provides decision-making tools and resources for informational purposes. You agree to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Use our services only for lawful purposes</li>
              <li>Not misuse or attempt to harm our platform</li>
              <li>Not copy, modify, or distribute our content without permission</li>
              <li>Respect intellectual property rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Disclaimer</h2>
            <p className="text-gray-700">
              Decision Helper provides tools and information to assist with decision-making. However, we do not 
              provide professional advice. Our services are not a substitute for professional consultation in legal, 
              financial, medical, or other specialized areas. You are solely responsible for your decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Intellectual Property</h2>
            <p className="text-gray-700">
              All content on Decision Helper, including text, graphics, logos, and software, is our property or 
              licensed to us and is protected by copyright and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Limitation of Liability</h2>
            <p className="text-gray-700">
              Decision Helper and its operators shall not be liable for any direct, indirect, incidental, or 
              consequential damages arising from your use of our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Changes to Terms</h2>
            <p className="text-gray-700">
              We reserve the right to modify these terms at any time. Continued use of our services after changes 
              constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Contact</h2>
            <p className="text-gray-700">
              For questions about these terms, contact us at{" "}
              <a href="mailto:legal@decisionhelper.com" className="text-primary-600 hover:underline">
                legal@decisionhelper.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
