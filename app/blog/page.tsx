import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Decision Making Blog - Tips, Guides & Strategies",
  description: "Expert articles on decision making, life choices, career guidance, and business strategies. Learn proven techniques to make better decisions in all areas of life.",
  keywords: [
    "decision making blog",
    "decision making tips",
    "how to make better decisions",
    "decision making strategies",
    "life choices guide",
    "career decision advice",
    "business decision making"
  ],
};

const blogPosts = [
  {
    id: 1,
    title: "10 Proven Strategies for Making Better Life Decisions",
    excerpt: "Discover evidence-based techniques that successful people use to make important life decisions with confidence and clarity.",
    category: "Life Decisions",
    date: "May 15, 2026",
    readTime: "8 min read",
    slug: "proven-strategies-better-life-decisions"
  },
  {
    id: 2,
    title: "The Complete Guide to Career Decision Making",
    excerpt: "Navigate career changes, job offers, and professional growth with our comprehensive framework for career-related decisions.",
    category: "Career",
    date: "May 12, 2026",
    readTime: "12 min read",
    slug: "complete-guide-career-decision-making"
  },
  {
    id: 3,
    title: "How to Use the Pros and Cons Method Effectively",
    excerpt: "Learn the right way to create and evaluate pros and cons lists for better decision outcomes.",
    category: "Decision Tools",
    date: "May 10, 2026",
    readTime: "6 min read",
    slug: "pros-cons-method-effectively"
  },
  {
    id: 4,
    title: "Decision Making Under Pressure: A Practical Guide",
    excerpt: "Master the art of making sound decisions when time is limited and stakes are high.",
    category: "Business",
    date: "May 8, 2026",
    readTime: "10 min read",
    slug: "decision-making-under-pressure"
  },
  {
    id: 5,
    title: "The Psychology Behind Better Choices",
    excerpt: "Understand cognitive biases and psychological factors that influence your decisions and how to overcome them.",
    category: "Psychology",
    date: "May 5, 2026",
    readTime: "9 min read",
    slug: "psychology-behind-better-choices"
  },
  {
    id: 6,
    title: "Financial Decisions: A Step-by-Step Framework",
    excerpt: "Make smarter financial choices with our proven framework for evaluating investments, purchases, and money matters.",
    category: "Finance",
    date: "May 3, 2026",
    readTime: "11 min read",
    slug: "financial-decisions-framework"
  },
];

const categories = ["All", "Life Decisions", "Career", "Business", "Finance", "Psychology", "Decision Tools"];

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Decision Making Blog</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Expert insights, practical guides, and proven strategies to help you make better decisions in every area of your life.
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {categories.map((category) => (
          <button
            key={category}
            className="px-4 py-2 rounded-full bg-white border-2 border-primary-200 hover:border-primary-500 hover:bg-primary-50 transition"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Blog Posts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {blogPosts.map((post) => (
          <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600"></div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500">{post.readTime}</span>
              </div>
              <h2 className="text-xl font-bold mb-3 hover:text-primary-600 transition">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{post.date}</span>
                <Link 
                  href={`/blog/${post.slug}`}
                  className="text-primary-600 font-semibold hover:text-primary-700 transition"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Get Decision-Making Tips in Your Inbox</h2>
        <p className="text-lg mb-6 opacity-90">
          Subscribe to our newsletter for weekly insights on making better decisions
        </p>
        <div className="max-w-md mx-auto flex gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg text-gray-900"
          />
          <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}
