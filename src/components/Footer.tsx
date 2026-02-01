import Link from 'next/link';
import { Sparkles, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950/50 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-xl font-bold"
              aria-label="VideoForge AI Home"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <span>VideoForge AI</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Transform your ideas into stunning animated videos with AI-powered character creation and scenario generation.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="mailto:hello@videoforge.ai" 
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Product</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#features" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#examples" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Examples
                </Link>
              </li>
              <li>
                <Link href="/api" className="text-sm text-slate-400 transition-colors hover:text-white">
                  API
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-slate-400 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/licenses" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Licenses
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-400">
              © {currentYear} VideoForge AI. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/sitemap" className="text-sm text-slate-400 transition-colors hover:text-white">
                Sitemap
              </Link>
              <Link href="/accessibility" className="text-sm text-slate-400 transition-colors hover:text-white">
                Accessibility
              </Link>
              <Link href="/status" className="text-sm text-slate-400 transition-colors hover:text-white">
                Status
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
