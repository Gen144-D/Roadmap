'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Navigation } from '@/components/Navigation';
import { TrendingUp, BookOpen, Trophy, Zap, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading, userProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/signin');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <Navigation />
        <div className="flex items-center justify-center h-[600px]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
          />
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = [
    {
      label: 'Modules Completed',
      value: '0',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600'
    },
    {
      label: 'Learning Streak',
      value: '0 days',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'bg-green-50 dark:bg-green-900/20 text-green-600'
    },
    {
      label: 'Points Earned',
      value: '0',
      icon: <Trophy className="w-6 h-6" />,
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600'
    }
  ];

  const roadmaps = [
    {
      id: 'pse-trader',
      title: 'PSE Trader Path',
      description: 'Master Philippine Stock Exchange trading',
      progress: 0,
      category: 'stocks',
      modules: 15
    },
    {
      id: 'forex',
      title: 'Forex Trading Path',
      description: 'Currency trading fundamentals to advanced',
      progress: 0,
      category: 'forex',
      modules: 15
    },
    {
      id: 'crypto',
      title: 'Crypto Trading Path',
      description: 'Bitcoin, altcoins, and DeFi strategies',
      progress: 0,
      category: 'crypto',
      modules: 15
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {userProfile?.displayName}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Continue your trading education journey
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`${stat.color} rounded-xl p-6 shadow-sm border border-opacity-20`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium opacity-75 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                {stat.icon}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-900 dark:to-blue-800 rounded-xl p-8 text-white shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <Zap className="w-8 h-8" />
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">Recommended</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Start PSE Trader Path</h3>
            <p className="opacity-90 mb-4">
              Begin your journey with the Philippine Stock Exchange fundamentals
            </p>
            <button className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition">
              Get Started
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 dark:from-indigo-900 dark:to-indigo-800 rounded-xl p-8 text-white shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <Calendar className="w-8 h-8" />
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">Daily Goal</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">30 Minutes Learning</h3>
            <p className="opacity-90 mb-4">
              Complete one small module today to build your learning streak
            </p>
            <button className="inline-flex items-center gap-2 bg-white text-indigo-600 font-semibold px-4 py-2 rounded-lg hover:bg-indigo-50 transition">
              Learn Now
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Roadmaps Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Your Roadmaps</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {roadmaps.map((roadmap, index) => (
              <motion.div
                key={roadmap.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition"
              >
                {/* Header */}
                <div className={`h-24 bg-gradient-to-br ${
                  roadmap.category === 'stocks' ? 'from-green-400 to-green-600' :
                  roadmap.category === 'forex' ? 'from-blue-400 to-blue-600' :
                  'from-orange-400 to-orange-600'
                }`}></div>

                {/* Content */}
                <div className="p-6 -mt-12 relative">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {roadmap.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {roadmap.description}
                    </p>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Progress
                      </span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        0 / {roadmap.modules}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${roadmap.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href={`/roadmap/${roadmap.id}`}
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition"
                  >
                    View Roadmap
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center p-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 rounded-xl"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Explore More Trading Paths
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Join our community to discover more trading strategies, connect with other traders, and access premium content.
          </p>
          <Link
            href="/community"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Join Community
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
