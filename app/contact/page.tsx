import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch with Decision Helper",
  description: "Have questions about decision making? Contact Decision Helper team for support, feedback, or partnership inquiries. We're here to help you make better choices.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Contact Us</h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Have questions or feedback? We'd love to hear from you!
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Tell us more about your inquiry..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-primary-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">📧</span>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-gray-600">support@decisionhelper.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">💬</span>
                  <div>
                    <h4 className="font-semibold">Response Time</h4>
                    <p className="text-gray-600">We typically respond within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="/blog" className="text-primary-600 hover:underline">
                    How do I use the decision tool?
                  </a>
                </li>
                <li>
                  <a href="/blog" className="text-primary-600 hover:underline">
                    Is Decision Helper really free?
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="text-primary-600 hover:underline">
                    How is my data protected?
                  </a>
                </li>
                <li>
                  <a href="/blog" className="text-primary-600 hover:underline">
                    Can I save my decisions?
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">Partnership Inquiries</h3>
              <p className="text-sm opacity-90 mb-4">
                Interested in partnering with Decision Helper? We'd love to explore collaboration opportunities.
              </p>
              <a 
                href="mailto:partnerships@decisionhelper.com"
                className="text-white underline hover:no-underline"
              >
                partnerships@decisionhelper.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
