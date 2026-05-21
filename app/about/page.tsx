import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Decision Helper Mission & Team",
  description: "Learn about Decision Helper's mission to help people make better decisions. Discover our story, values, and commitment to providing free decision-making tools and resources.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">About Decision Helper</h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Empowering people to make better decisions through structured frameworks and expert guidance
        </p>

        {/* Mission Section */}
        <section className="mb-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-gray-700 mb-4">
            At Decision Helper, we believe that better decisions lead to better lives. Our mission is to provide 
            accessible, free tools and resources that help people make confident, well-informed decisions in all 
            areas of their lives.
          </p>
          <p className="text-lg text-gray-700">
            Whether you're facing a career change, financial decision, personal dilemma, or business challenge, 
            we're here to provide the frameworks, guidance, and support you need to choose wisely.
          </p>
        </section>

        {/* Story Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Decision Helper was founded in 2026 with a simple observation: people often struggle with important 
            decisions not because they lack intelligence, but because they lack structured approaches to evaluate 
            their options.
          </p>
          <p className="text-gray-700 mb-4">
            We've combined insights from psychology, behavioral economics, and decision science to create practical 
            tools that anyone can use. Our platform has helped thousands of people make better choices in their 
            careers, finances, relationships, and personal growth.
          </p>
        </section>

        {/* Values Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">🎯 Clarity</h3>
              <p className="text-gray-700">
                We believe in making complex decisions simple through clear frameworks and actionable guidance.
              </p>
            </div>
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">🤝 Accessibility</h3>
              <p className="text-gray-700">
                Quality decision-making tools should be free and available to everyone, regardless of background.
              </p>
            </div>
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">📚 Education</h3>
              <p className="text-gray-700">
                We're committed to teaching people how to make better decisions, not just what to decide.
              </p>
            </div>
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">🔬 Evidence-Based</h3>
              <p className="text-gray-700">
                Our methods are grounded in research from psychology, economics, and decision science.
              </p>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="mb-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold mb-6">What We Offer</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <strong className="text-lg">Free Decision-Making Tools</strong>
                <p className="text-gray-700">Interactive frameworks to evaluate options and make confident choices</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <strong className="text-lg">Expert Articles & Guides</strong>
                <p className="text-gray-700">In-depth content on decision-making strategies for various life situations</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <strong className="text-lg">Decision Templates</strong>
                <p className="text-gray-700">Pre-built frameworks for common decisions like career changes and investments</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <strong className="text-lg">Community Support</strong>
                <p className="text-gray-700">Connect with others facing similar decisions and share experiences</p>
              </div>
            </li>
          </ul>
        </section>

        {/* CTA */}
        <section className="text-center bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Join Our Community</h2>
          <p className="mb-6">
            Start making better decisions today with our free tools and resources
          </p>
          <a 
            href="/decision-tool" 
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Get Started
          </a>
        </section>
      </div>
    </div>
  );
}
