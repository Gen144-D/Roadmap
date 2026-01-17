'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, loading } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-blue-600">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg"></div>
            TradeMap
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/roadmaps" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition font-medium">
              Roadmaps
            </Link>
            <Link href="/resources" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition">
              Resources
            </Link>
            <Link href="#features" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition">
              Features
            </Link>
            <div className="flex items-center gap-2 cursor-not-allowed opacity-60">
              <span className="text-gray-600 dark:text-gray-400">Community</span>
              <span className="text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 rounded-full font-medium">Coming Soon</span>
            </div>

            {/* Auth Buttons */}
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 font-semibold">
                      Dashboard
                    </Link>
                    <button
                      onClick={logout}
                      className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-slate-800 rounded-lg transition"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                ) : (
                  <>
                    <Link
                      href="/signin"
                      className="px-4 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition font-semibold"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-600 dark:text-gray-400 hover:text-blue-600 transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200 dark:border-slate-700"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                <Link href="/roadmaps" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition font-medium">
                  Roadmaps
                </Link>
                <Link href="#features" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition">
                  Features
                </Link>
                <div className="flex items-center gap-2 cursor-not-allowed opacity-60">
                  <span className="text-gray-600 dark:text-gray-400">Community</span>
                  <span className="text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 rounded-full font-medium">Coming Soon</span>
                </div>

                {!loading && (
                  <>
                    {user ? (
                      <>
                        <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 font-semibold">
                          Dashboard
                        </Link>
                        <button
                          onClick={logout}
                          className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-slate-800 rounded-lg transition text-left"
                        >
                          <LogOut size={18} />
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link href="/signin" className="text-blue-600 hover:text-blue-700 font-semibold">
                          Sign In
                        </Link>
                        <Link href="/signup" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-center">
                          Sign Up
                        </Link>
                      </>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
