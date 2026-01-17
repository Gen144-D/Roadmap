'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Users, Clock, TrendingUp } from 'lucide-react';
import type { Roadmap } from '@/types/roadmapsh';

interface RoadmapGridProps {
  roadmaps: Roadmap[];
  loading?: boolean;
  className?: string;
}

/**
 * RoadmapGrid Component
 * 
 * Displays roadmaps in a responsive grid with:
 * - Card with thumbnail, title, description
 * - Metadata (difficulty, estimated time, users)
 * - Progress visualization
 * - CTA button
 */
export default function RoadmapGrid({
  roadmaps,
  loading = false,
  className = '',
}: RoadmapGridProps) {
  if (loading) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-slate-200 dark:bg-slate-800 rounded-xl h-48 mb-4" />
            <div className="bg-slate-200 dark:bg-slate-800 rounded h-4 mb-2 w-3/4" />
            <div className="bg-slate-200 dark:bg-slate-800 rounded h-3 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {roadmaps.map((roadmap) => (
        <RoadmapCard key={roadmap.id} roadmap={roadmap} />
      ))}
    </div>
  );
}

interface RoadmapCardProps {
  roadmap: Roadmap;
}

function RoadmapCard({ roadmap }: RoadmapCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
    intermediate:
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
    advanced: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100',
    expert: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  };

  const completionPercentage = roadmap.stats.completedByUsers
    ? (roadmap.stats.completedByUsers / roadmap.stats.totalUsers) * 100
    : 0;

  return (
    <div className="group h-full flex flex-col bg-white dark:bg-slate-900 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200 dark:border-slate-800">
      {/* Thumbnail */}
      <div className="relative h-40 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
        <img
          src={roadmap.thumbnail}
          alt={roadmap.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col">
        {/* Title & Description */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
          {roadmap.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
          {roadmap.description}
        </p>

        {/* Difficulty Badge */}
        <div className="mb-4">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
              difficultyColors[roadmap.difficulty as keyof typeof difficultyColors]
            }`}
          >
            {roadmap.difficulty.charAt(0).toUpperCase() +
              roadmap.difficulty.slice(1)}
          </span>
        </div>

        {/* Metadata */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Clock className="w-4 h-4" />
            <span>
              {roadmap.estimatedCompletionDays} days to complete
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Users className="w-4 h-4" />
            <span>
              {roadmap.stats.totalUsers.toLocaleString()} learners
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <TrendingUp className="w-4 h-4" />
            <span>
              {Math.round(completionPercentage)}% completion rate
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Community Progress
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-2">
          {roadmap.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
          {roadmap.tags.length > 3 && (
            <span className="px-2 py-1 text-xs text-slate-500">
              +{roadmap.tags.length - 3} more
            </span>
          )}
        </div>

        {/* CTA Button */}
        <Link
          href={`/roadmaps/${roadmap.slug}`}
          className="mt-auto w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow font-semibold group/btn"
        >
          Start Roadmap
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
