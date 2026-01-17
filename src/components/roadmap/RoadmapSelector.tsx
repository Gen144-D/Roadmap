'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, TrendingUp, Zap, BookOpen } from 'lucide-react';

interface RoadmapCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  difficulty: string;
  duration: string;
  color: string;
}

const roadmaps: RoadmapCard[] = [
  {
    id: 'forex-trading',
    title: 'Forex Trading',
    description: 'Master currency pair trading with technical and fundamental analysis',
    icon: <TrendingUp className="w-8 h-8" />,
    difficulty: 'Intermediate',
    duration: '3-4 months',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'crypto-trading',
    title: 'Crypto Trading',
    description: 'Learn to trade Bitcoin, Ethereum, and altcoins across different markets',
    icon: <Zap className="w-8 h-8" />,
    difficulty: 'Advanced',
    duration: '4-6 months',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'trading-fundamentals',
    title: 'Trading Fundamentals',
    description: 'Essential foundation applicable across all trading markets',
    icon: <BookOpen className="w-8 h-8" />,
    difficulty: 'Beginner',
    duration: '2-3 months',
    color: 'from-green-500 to-emerald-500',
  },
];

export default function RoadmapSelector() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Trading Roadmaps
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Choose your learning path and master trading across different markets. Each roadmap is structured with progressively complex topics.
          </p>
        </div>

        {/* Roadmap Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roadmaps.map((roadmap) => (
            <RoadmapCard key={roadmap.id} roadmap={roadmap} />
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-20 bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-12 border border-slate-200 dark:border-slate-800">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Choose a Roadmap</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Select the trading specialization you want to master
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-600 text-white font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Learn Topics</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Progress through structured topics from fundamentals to advanced
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-pink-600 text-white font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Mark topics as complete and see your learning journey visualized
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoadmapCard({ roadmap }: { roadmap: RoadmapCard }) {
  return (
    <Link href={`/roadmaps/${roadmap.id}`}>
      <div className="group h-full bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200 dark:border-slate-800 cursor-pointer">
        {/* Gradient Header */}
        <div className={`h-32 bg-gradient-to-br ${roadmap.color} p-6 flex items-end justify-between text-white`}>
          <div>{roadmap.icon}</div>
          <div className="text-right">
            <div className="text-sm font-semibold opacity-90">{roadmap.difficulty}</div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-blue-600 transition">
            {roadmap.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
            {roadmap.description}
          </p>

          {/* Meta Info */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="text-sm">
              <span className="text-slate-500 dark:text-slate-400">Duration:</span>
              <p className="font-semibold text-slate-900 dark:text-white">{roadmap.duration}</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex items-center gap-2 text-blue-600 group-hover:gap-3 transition-all font-semibold">
            Start Learning
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}
