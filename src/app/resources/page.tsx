'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useRouter } from 'next/navigation';
import { Search, Filter, Star, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const RESOURCE_TYPES = ['All', 'Video', 'Article', 'Course', 'Tool'];
const CATEGORIES = ['All', 'PSE', 'Forex', 'Crypto', 'Psychology'];

const SAMPLE_RESOURCES = [
  {
    id: 1,
    title: 'PSE Basics: Getting Started with Stock Trading',
    type: 'Video',
    category: 'PSE',
    difficulty: 'Beginner',
    rating: 4.8,
    reviews: 234,
    description: 'Complete introduction to Philippine Stock Exchange trading for beginners.',
    image: '📺',
  },
  {
    id: 2,
    title: 'Candlestick Patterns Encyclopedia',
    type: 'Course',
    category: 'Technical Analysis',
    difficulty: 'Intermediate',
    rating: 4.9,
    reviews: 456,
    description: 'Master all candlestick patterns used by professional traders.',
    image: '📚',
  },
  {
    id: 3,
    title: 'Forex Risk Management Guide',
    type: 'Article',
    category: 'Forex',
    difficulty: 'Beginner',
    rating: 4.6,
    reviews: 178,
    description: 'Essential strategies to protect capital in forex trading.',
    image: '📄',
  },
  {
    id: 4,
    title: 'DeFi Trading Strategies',
    type: 'Course',
    category: 'Crypto',
    difficulty: 'Advanced',
    rating: 4.7,
    reviews: 321,
    description: 'Advanced DeFi trading and yield farming strategies.',
    image: '🔗',
  },
  {
    id: 5,
    title: 'Trading Psychology 101',
    type: 'Video',
    category: 'Psychology',
    difficulty: 'Beginner',
    rating: 4.9,
    reviews: 567,
    description: 'Master the mental game of trading and emotional control.',
    image: '🧠',
  },
  {
    id: 6,
    title: 'Technical Analysis Masterclass',
    type: 'Course',
    category: 'Technical Analysis',
    difficulty: 'Intermediate',
    rating: 4.8,
    reviews: 412,
    description: 'Complete technical analysis training from basic to advanced.',
    image: '📊',
  },
];

export default function ResourcesPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredResources = SAMPLE_RESOURCES.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === 'All' || resource.type === selectedType;

    const matchesCategory =
      selectedCategory === 'All' || resource.category === selectedCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navigation />

      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Learning Resources
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Curated collection of trading education materials from beginner to advanced levels
            </p>
          </motion.div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Filter Buttons */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Resource Type
              </h3>
              <div className="flex flex-wrap gap-2">
                {RESOURCE_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                Category
              </h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-indigo-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Resources Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {filteredResources.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              No resources found matching your filters
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredResources.map((resource, idx) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all group cursor-pointer"
              >
                {/* Header with Icon */}
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 flex items-center justify-center">
                  <span className="text-6xl">{resource.image}</span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400">
                      {resource.type}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${getDifficultyColor(
                        resource.difficulty
                      )}`}
                    >
                      {resource.difficulty}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {resource.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    {resource.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(resource.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {resource.rating}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      ({resource.reviews} reviews)
                    </span>
                  </div>

                  {/* CTA */}
                  <button className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    View Resource
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Stats Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
        >
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {SAMPLE_RESOURCES.length}+
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              Learning Resources Available
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
            <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
              3
            </div>
            <p className="text-slate-600 dark:text-slate-400">Trading Roadmaps</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              4.8
            </div>
            <p className="text-slate-600 dark:text-slate-400">Average Rating</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
