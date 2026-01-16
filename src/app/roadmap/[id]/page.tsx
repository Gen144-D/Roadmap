'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { roadmapsData } from '@/lib/roadmapData';
import RoadmapViewer from '@/components/roadmap/RoadmapViewer';
import { Navigation } from '@/components/Navigation';
import { useAuth } from '@/context/AuthContext';
import { ArrowLeft, Share2, BookmarkIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RoadmapPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const roadmapId = params.id as string;

  // Find the roadmap
  const roadmap = roadmapsData.find((r) => r.id === roadmapId);
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  if (!roadmap) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Roadmap not found
            </h1>
            <button
              onClick={() => router.push('/')}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Back to home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPercentage = Math.round(
    (completedNodes.length / roadmap.nodes.length) * 100
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navigation />

      {/* Header Section */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start justify-between mb-6"
          >
            <div className="flex items-start gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {roadmap.title}
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Complete {roadmap.nodes.length} modules to master this skill
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                <Share2 className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </button>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`p-2 rounded-lg transition-colors ${
                  isSaved
                    ? 'bg-blue-100 dark:bg-blue-900/20'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <BookmarkIcon
                  className={`w-5 h-5 ${
                    isSaved
                      ? 'fill-blue-600 text-blue-600'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                />
              </button>
            </div>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Progress
              </span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                {completedNodes.length}/{roadmap.nodes.length} modules
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
              ></motion.div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              {progressPercentage}% Complete
            </p>
          </motion.div>
        </div>
      </div>

      {/* Roadmap Viewer */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="h-[600px]"
        >
          <RoadmapViewer
            roadmap={roadmap}
            completedNodeIds={completedNodes}
          />
        </motion.div>
      </div>

      {/* Info Cards */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">
              Difficulty
            </div>
            <div className="text-lg font-bold text-slate-900 dark:text-white">
              {roadmap.difficulty}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">
              Total Modules
            </div>
            <div className="text-lg font-bold text-slate-900 dark:text-white">
              {roadmap.nodes.length}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">
              Resources
            </div>
            <div className="text-lg font-bold text-slate-900 dark:text-white">
              {roadmap.nodes.reduce((sum, node) => sum + (node.resources?.length || 0), 0)}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
