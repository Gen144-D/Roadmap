'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Search, BookMarked, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RoadmapsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const roadmapData = {
    trading: {
      title: 'Trading Paths',
      description: 'Role-based roadmaps for different trading styles',
      roadmaps: [
        {
          id: 'pse',
          title: 'PSE Trading',
          description: 'Master the Philippine Stock Exchange from basics to advanced strategies',
          difficulty: 'Beginner → Advanced',
          resources: '20+',
          icon: '📈',
          tags: ['stocks', 'pse', 'trading']
        },
        {
          id: 'forex',
          title: 'Forex Trading',
          description: 'Currency trading fundamentals, analysis, and profitable strategies',
          difficulty: 'Beginner → Advanced',
          resources: '18+',
          icon: '💱',
          tags: ['forex', 'currencies', 'trading']
        },
        {
          id: 'crypto',
          title: 'Crypto Trading',
          description: 'Bitcoin, altcoins, DeFi protocols, and crypto strategies',
          difficulty: 'Beginner → Advanced',
          resources: '22+',
          icon: '₿',
          tags: ['crypto', 'bitcoin', 'defi']
        }
      ]
    },
    skills: {
      title: 'Skill-Based Learning',
      description: 'Master specific trading skills and concepts',
      roadmaps: [
        {
          id: 'fundamentals',
          title: 'Trading Fundamentals',
          description: 'Essential concepts every trader must know',
          difficulty: 'Beginner',
          resources: '15+',
          icon: '📚',
          tags: ['fundamentals', 'basics', 'trading']
        },
        {
          id: 'technical',
          title: 'Technical Analysis',
          description: 'Chart patterns, indicators, support/resistance, and price action',
          difficulty: 'Intermediate',
          resources: '19+',
          icon: '📊',
          tags: ['technical', 'analysis', 'charts']
        },
        {
          id: 'risk',
          title: 'Risk Management',
          description: 'Position sizing, stop losses, and portfolio protection strategies',
          difficulty: 'Intermediate',
          resources: '16+',
          icon: '🛡️',
          tags: ['risk', 'management', 'protection']
        },
        {
          id: 'psychology',
          title: 'Trading Psychology',
          description: 'Emotional control, discipline, and mental frameworks for success',
          difficulty: 'Intermediate',
          resources: '14+',
          icon: '🧠',
          tags: ['psychology', 'mindset', 'discipline']
        }
      ]
    },
    advanced: {
      title: 'Advanced Topics',
      description: 'Deep-dive into specialized and advanced trading concepts',
      roadmaps: [
        {
          id: 'swing',
          title: 'Swing Trading',
          description: 'Multi-day trading strategies and swing analysis techniques',
          difficulty: 'Advanced',
          resources: '17+',
          icon: '⚡',
          tags: ['swing', 'advanced', 'strategies']
        },
        {
          id: 'options',
          title: 'Options Trading',
          description: 'Options strategies, pricing, and advanced hedging techniques',
          difficulty: 'Advanced',
          resources: '21+',
          icon: '📋',
          tags: ['options', 'derivatives', 'advanced']
        }
      ]
    }
  };

  const allRoadmaps = [
    ...roadmapData.trading.roadmaps,
    ...roadmapData.skills.roadmaps,
    ...roadmapData.advanced.roadmaps
  ];

  const categories = [
    { id: 'all', label: 'All Roadmaps', count: allRoadmaps.length },
    { id: 'trading', label: 'Trading Paths', count: roadmapData.trading.roadmaps.length },
    { id: 'skills', label: 'Skill-Based', count: roadmapData.skills.roadmaps.length },
    { id: 'advanced', label: 'Advanced', count: roadmapData.advanced.roadmaps.length }
  ];

  const filteredRoadmaps = allRoadmaps.filter(rm => {
    const matchesSearch = rm.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rm.description.toLowerCase().includes(searchTerm.toLowerCase());
    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'trading') return roadmapData.trading.roadmaps.includes(rm) && matchesSearch;
    if (selectedCategory === 'skills') return roadmapData.skills.roadmaps.includes(rm) && matchesSearch;
    if (selectedCategory === 'advanced') return roadmapData.advanced.roadmaps.includes(rm) && matchesSearch;
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Trading Roadmaps
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Explore curated learning paths designed to help you master trading at any level
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="border-b border-gray-200 dark:border-slate-700 sticky top-16 bg-white dark:bg-slate-950 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search roadmaps..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
                <span className="ml-2 text-sm opacity-75">({cat.count})</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmaps Grid */}
      <section className="py-12 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          {filteredRoadmaps.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">No roadmaps found matching your search</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRoadmaps.map((roadmap, index) => (
                <motion.a
                  key={roadmap.id}
                  href={`/roadmap/${roadmap.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  transition={{ delay: index * 0.05 }}
                  className="group block p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-700 rounded-lg border border-gray-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{roadmap.icon}</span>
                    <span className="text-xs font-semibold px-2 py-1 bg-white dark:bg-slate-600 rounded text-gray-700 dark:text-gray-300">
                      {roadmap.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {roadmap.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {roadmap.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-600">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <BookMarked className="w-4 h-4" />
                      <span>{roadmap.resources} resources</span>
                    </div>
                    <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-2 transition-transform">
                      →
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {roadmap.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Can't Find What You're Looking For?</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Create your own custom roadmap tailored to your specific trading goals and learning style
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition shadow-lg"
            >
              Create Custom Roadmap
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-700">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '📍', label: 'Roadmaps', value: allRoadmaps.length },
              { icon: '📚', label: 'Resources', value: '150+' },
              { icon: '👥', label: 'Learning Paths', value: '3 Main' },
              { icon: '⭐', label: 'Difficulty Levels', value: '3' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
