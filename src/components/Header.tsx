'use client';

import Link from 'next/link';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-6">
      <nav className="glass-card mx-auto max-w-7xl px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2 text-xl font-bold transition-colors hover:text-purple-400"
            aria-label="Video Creator Home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="hidden sm:inline">VideoForge AI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link 
              href="#features" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Features
            </Link>
            <Link 
              href="#how-it-works" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              How It Works
            </Link>
            <Link 
              href="#examples" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Examples
            </Link>
            <Link 
              href="#pricing" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Pricing
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden items-center gap-4 md:flex">
            <Link 
              href="/signin" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Sign In
            </Link>
            <Link 
              href="/signup" 
              className="rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-4 md:hidden">
            <Link 
              href="#features" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <Link 
              href="#how-it-works" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link 
              href="#examples" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Examples
            </Link>
            <Link 
              href="#pricing" 
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
              <Link 
                href="/signin" 
                className="text-center text-sm font-medium text-slate-300 transition-colors hover:text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link 
                href="/signup" 
                className="rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-2.5 text-center text-sm font-semibold text-white transition-all hover:scale-105"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
