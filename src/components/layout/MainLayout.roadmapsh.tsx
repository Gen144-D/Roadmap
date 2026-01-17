'use client';

import React, { ReactNode } from 'react';
import Header from './Header.roadmapsh';
import Footer from './Footer.roadmapsh';

interface MainLayoutProps {
  children: ReactNode;
  className?: string;
  showFooter?: boolean;
  showHeader?: boolean;
}

/**
 * MainLayout Component
 * 
 * Wraps the entire page with:
 * - Sticky Header with navigation
 * - Content area with padding
 * - Footer with links and info
 * 
 * Usage:
 * ```tsx
 * <MainLayout>
 *   <YourPageContent />
 * </MainLayout>
 * ```
 */
export default function MainLayout({
  children,
  className = '',
  showFooter = true,
  showHeader = true,
}: MainLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      {showHeader && <Header />}

      {/* Main Content */}
      <main className={`flex-1 w-full ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
      </main>

      {/* Footer */}
      {showFooter && <Footer />}
    </div>
  );
}
