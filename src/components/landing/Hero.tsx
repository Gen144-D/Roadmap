'use client';

import React from 'react';
import { TrendingUp, BookOpen, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Learn to Trade Like a Pro
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 font-light">
            TradeMap provides visual, AI-powered learning roadmaps for aspiring traders in the Philippines. Master stocks, forex, and crypto—completely free.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.a
              href="/signup"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition inline-block"
            >
              Start Your Journey
            </motion.a>
            <motion.a
              href="/roadmaps"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-semibold rounded-lg shadow-lg border-2 border-blue-600 hover:bg-blue-50 dark:hover:bg-slate-700 transition inline-block"
            >
              Explore Roadmaps
            </motion.a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { value: '3', label: 'Trading Paths' },
              { value: '45+', label: 'Learning Modules' },
              { value: '100+', label: 'Resources' },
              { value: 'Free', label: 'Forever' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index + 0.2 }}
                className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow"
              >
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stat.value}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Features() {
  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Structured Learning Paths',
      description: 'Clear progression from beginner to advanced trader with visual roadmaps'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'AI-Powered Recommendations',
      description: 'Personalized learning paths based on your experience and goals'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Curated Resources',
      description: '100+ hand-picked courses, articles, and tools from trusted sources'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Community Support',
      description: 'Connect with fellow traders, ask questions, and share progress'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Why Choose TradeMap?</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Everything you need to start your trading journey</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-blue-50 dark:bg-slate-800 p-8 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Roadmaps() {
  const categories = [
    {
      title: 'Trading Paths',
      roadmaps: [
        {
          id: 'pse',
          title: 'PSE Trading',
          description: 'Master the Philippine Stock Exchange',
          difficulty: 'Beginner → Advanced',
          icon: '📈'
        },
        {
          id: 'forex',
          title: 'Forex Trading',
          description: 'Currency trading from fundamentals to strategies',
          difficulty: 'Beginner → Advanced',
          icon: '💱'
        },
        {
          id: 'crypto',
          title: 'Crypto Trading',
          description: 'Bitcoin, altcoins, and DeFi strategies',
          difficulty: 'Beginner → Advanced',
          icon: '₿'
        }
      ]
    },
    {
      title: 'Skill-Based Learning',
      roadmaps: [
        {
          id: 'fundamentals',
          title: 'Trading Fundamentals',
          description: 'Core concepts for all traders',
          difficulty: 'Beginner',
          icon: '📚'
        },
        {
          id: 'technical',
          title: 'Technical Analysis',
          description: 'Chart patterns, indicators, and analysis',
          difficulty: 'Intermediate',
          icon: '📊'
        },
        {
          id: 'risk',
          title: 'Risk Management',
          description: 'Position sizing and portfolio protection',
          difficulty: 'Intermediate',
          icon: '🛡️'
        }
      ]
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Trading Roadmaps</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">Explore our collection of structured learning paths for traders at every level</p>
        </div>

        {categories.map((category, catIndex) => (
          <div key={catIndex} className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">{category.title}</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {category.roadmaps.map((roadmap, index) => (
                <motion.a
                  key={index}
                  href={`/roadmap/${roadmap.id}`}
                  whileHover={{ y: -4 }}
                  className="group block p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-700 rounded-lg border border-gray-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 transition cursor-pointer"
                >
                  <div className="text-4xl mb-3">{roadmap.icon}</div>
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{roadmap.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">{roadmap.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-slate-600 px-2 py-1 rounded">
                      {roadmap.difficulty}
                    </span>
                    <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 p-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 rounded-lg text-center border border-blue-200 dark:border-blue-800"
        >
          <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Create Your Own Roadmap</h4>
          <p className="text-gray-600 dark:text-gray-300 mb-6">Build a personalized trading journey based on your goals and experience</p>
          <motion.a
            href="/roadmaps"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Get Started
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="py-20 bg-blue-600 dark:bg-blue-900">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Ready to Begin Your Trading Journey?</h2>
        <p className="text-xl text-blue-100 mb-8">Join aspiring traders in the Philippines building wealth through structured learning.</p>
        <motion.a
          href="/signup"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
        >
          Get Started for Free
        </motion.a>
      </div>
    </section>
  );
}
