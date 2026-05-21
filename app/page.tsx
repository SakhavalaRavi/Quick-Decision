import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home - Decision Helper Tool",
  description: "Welcome to Decision Helper - Your comprehensive platform for making better decisions in life, career, and business. Access free decision-making tools, expert guides, and helpful resources.",
};

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Make Better Decisions with Confidence
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
          Your free decision-making companion for life, career, and business choices. 
          Get expert guidance and structured frameworks to make confident decisions.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link 
            href="/decision-tool" 
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            Start Making Decisions
          </Link>
          <Link 
            href="/blog" 
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold border-2 border-primary-600 hover:bg-primary-50 transition"
          >
            Read Our Blog
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Quick Decision Tools - Save Your Time!</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-4">🎲</div>
            <h3 className="text-xl font-semibold mb-3">Yes or No</h3>
            <p className="text-gray-600 mb-4">
              Quick yes/no decisions for everyday choices. Should I go out? What to wear?
            </p>
            <Link href="/decision-tool" className="text-primary-600 font-semibold hover:underline">
              Try Now →
            </Link>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-4">🎡</div>
            <h3 className="text-xl font-semibold mb-3">Spin Wheel</h3>
            <p className="text-gray-600 mb-4">
              Add options and spin! Perfect for choosing what to eat, play, or watch.
            </p>
            <Link href="/decision-tool" className="text-primary-600 font-semibold hover:underline">
              Try Now →
            </Link>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-3">Random Picker</h3>
            <p className="text-gray-600 mb-4">
              Fair random selection from multiple choices. Fast and unbiased!
            </p>
            <Link href="/decision-tool" className="text-primary-600 font-semibold hover:underline">
              Try Now →
            </Link>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-3">Pros & Cons</h3>
            <p className="text-gray-600 mb-4">
              Detailed comparison for important decisions with multiple options.
            </p>
            <Link href="/decision-tool" className="text-primary-600 font-semibold hover:underline">
              Try Now →
            </Link>
          </div>
        </div>
      </section>

      {/* Advanced Decisions Section */}
      <section className="mb-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">💼 Need Help with Big Decisions?</h2>
          <p className="text-xl text-gray-700 mb-6 max-w-3xl mx-auto">
            For complex decisions like career changes, financial planning, or investments - 
            email us your situation and get personalized expert guidance within 24-48 hours!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a 
              href="mailto:decisions@decisionhelper.com?subject=Advanced Decision Consultation"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
            >
              📧 Email Us Your Decision
            </a>
            <Link 
              href="/decision-tool" 
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold border-2 border-purple-600 hover:bg-purple-50 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Recent Decision-Making Activities</h2>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="space-y-4">
            <div className="border-l-4 border-primary-500 pl-4 py-2">
              <h3 className="font-semibold text-lg">Career Change Decision</h3>
              <p className="text-gray-600 text-sm">Evaluating job offers and career paths</p>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
            <div className="border-l-4 border-green-500 pl-4 py-2">
              <h3 className="font-semibold text-lg">Investment Decision</h3>
              <p className="text-gray-600 text-sm">Comparing investment opportunities</p>
              <span className="text-xs text-gray-500">5 hours ago</span>
            </div>
            <div className="border-l-4 border-blue-500 pl-4 py-2">
              <h3 className="font-semibold text-lg">Education Choice</h3>
              <p className="text-gray-600 text-sm">Selecting the right course or degree</p>
              <span className="text-xs text-gray-500">1 day ago</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white rounded-lg p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Make Better Decisions?</h2>
        <p className="text-xl mb-8">
          Join thousands of users who have improved their decision-making process
        </p>
        <Link 
          href="/decision-tool" 
          className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
        >
          Get Started Now - It's Free
        </Link>
      </section>
    </div>
  );
}
