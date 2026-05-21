"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Decision Helper
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition">
              Home
            </Link>
            <Link href="/decision-tool" className="text-gray-700 hover:text-primary-600 transition">
              Decision Tool
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-primary-600 transition">
              Blog
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary-600 transition">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary-600 transition">
              Contact
            </Link>
            <Link href="/privacy" className="text-gray-700 hover:text-primary-600 transition">
              Privacy
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link href="/" className="block text-gray-700 hover:text-primary-600 transition">
              Home
            </Link>
            <Link href="/decision-tool" className="block text-gray-700 hover:text-primary-600 transition">
              Decision Tool
            </Link>
            <Link href="/blog" className="block text-gray-700 hover:text-primary-600 transition">
              Blog
            </Link>
            <Link href="/about" className="block text-gray-700 hover:text-primary-600 transition">
              About
            </Link>
            <Link href="/contact" className="block text-gray-700 hover:text-primary-600 transition">
              Contact
            </Link>
            <Link href="/privacy" className="block text-gray-700 hover:text-primary-600 transition">
              Privacy
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
