'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: 'Roadmaps', href: '/roadmaps' },
      { label: 'Resources', href: '/resources' },
      { label: 'Guides', href: '/guides' },
      { label: 'API', href: '/api/docs' },
    ],
    Community: [
      { label: 'Discord', href: 'https://discord.gg/trademap' },
      { label: 'GitHub', href: 'https://github.com/trademap' },
      { label: 'Twitter', href: 'https://twitter.com/trademap' },
      { label: 'Blog', href: '/blog' },
    ],
    Company: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
    Resources: [
      { label: 'Documentation', href: '/docs' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Status', href: 'https://status.trademap.com' },
      { label: 'Support', href: 'mailto:support@trademap.com' },
    ],
  };

  return (
    <footer className={`bg-slate-900 dark:bg-slate-950 text-slate-100 ${className}`}>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">TM</span>
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                TradeMap
              </span>
            </Link>
            <p className="text-slate-400 text-sm mb-4">
              Learn trading roadmaps from fundamentals to mastery. Community-driven, open-source.
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com"
                className="p-2 hover:bg-slate-800 rounded-lg transition"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                className="p-2 hover:bg-slate-800 rounded-lg transition"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                className="p-2 hover:bg-slate-800 rounded-lg transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@trademap.com"
                className="p-2 hover:bg-slate-800 rounded-lg transition"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Sections */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="font-semibold text-white mb-4">{section}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith('http') ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-blue-400 transition text-sm"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-slate-400 hover:text-blue-400 transition text-sm"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-slate-400 text-sm">
              © {currentYear} TradeMap. Built with{' '}
              <Heart className="w-4 h-4 text-red-500 inline" /> by the community.
            </p>

            {/* Additional Links */}
            <div className="flex gap-6 text-slate-400 text-sm">
              <a href="/privacy" className="hover:text-blue-400 transition">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-blue-400 transition">
                Terms of Service
              </a>
              <a href="/cookie-policy" className="hover:text-blue-400 transition">
                Cookie Policy
              </a>
            </div>
          </div>

          {/* Powered By */}
          <p className="text-slate-500 text-xs mt-4 text-center">
            Powered by Next.js 14 • Inspired by roadmap.sh • Open Source
          </p>
        </div>
      </div>
    </footer>
  );
}
