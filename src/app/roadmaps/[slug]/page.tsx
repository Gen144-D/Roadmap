'use client';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import RoadmapVisualizerSVG from '@/components/roadmap/RoadmapVisualizerSVG';
import { getRoadmap } from '@/lib/roadmapDataSVG';
import { ArrowLeft, Download, Share2, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RoadmapDetailPage() {
  const params = useParams();
  const roadmapId = params.slug as string;
  const roadmap = useMemo(() => getRoadmap(roadmapId), [roadmapId]);
  
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);

  if (!roadmap) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Roadmap Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The roadmap you're looking for doesn't exist or has been removed.
          </p>
          <Link
            href="/roadmaps"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Roadmaps
          </Link>
        </div>
      </div>
    );
  }

  const handleNodeClick = (nodeId: string) => {
    setCompletedNodes((prev) => {
      if (prev.includes(nodeId)) {
        return prev.filter((id) => id !== nodeId);
      } else {
        return [...prev, nodeId];
      }
    });
  };

  const handleExport = () => {
    const progressData = {
      roadmapId: roadmap.id,
      roadmapTitle: roadmap.title,
      completedAt: new Date().toISOString(),
      completedNodes,
      totalNodes: roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0),
      progressPercentage: Math.round(
        (completedNodes.length / roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0)) * 100
      ),
    };

    const dataStr = JSON.stringify(progressData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${roadmap.title.replace(/\s+/g, '-')}-progress.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: roadmap.title,
        text: `Check out my progress on the ${roadmap.title} roadmap! I've completed ${completedNodes.length} topics.`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header with Navigation */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/roadmaps"
            className="flex items-center gap-2 hover:bg-white hover:bg-opacity-20 px-3 py-2 rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold">{roadmap.title}</h1>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleExport}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition"
              title="Export progress as JSON"
            >
              <Download className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleShare}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition"
              title="Share roadmap"
            >
              <Share2 className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Intro Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4 max-w-2xl">
            {roadmap.description}
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full">
              <span className="text-blue-700 dark:text-blue-300 font-semibold">Sections:</span>
              <span className="text-blue-600 dark:text-blue-400">{roadmap.columns?.length || 0}</span>
            </div>
          </div>
        </motion.div>

        {/* Progress Summary Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-lg p-6 border border-blue-200 dark:border-blue-700">
            <p className="text-sm text-blue-600 dark:text-blue-300 font-semibold">Total Topics</p>
            <p className="text-4xl font-bold text-blue-900 dark:text-blue-100 mt-2">
              {roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-lg p-6 border border-green-200 dark:border-green-700">
            <p className="text-sm text-green-600 dark:text-green-300 font-semibold">Completed</p>
            <p className="text-4xl font-bold text-green-900 dark:text-green-100 mt-2">
              {completedNodes.length}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-lg p-6 border border-purple-200 dark:border-purple-700">
            <p className="text-sm text-purple-600 dark:text-purple-300 font-semibold">Progress</p>
            <p className="text-4xl font-bold text-purple-900 dark:text-purple-100 mt-2">
              {Math.round(
                (completedNodes.length / roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0)) * 100
              )}
              %
            </p>
          </div>
        </motion.div>

        {/* Main Roadmap Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <RoadmapVisualizerSVG
            roadmapId={roadmap.id}
            roadmapTitle={roadmap.title}
            columns={roadmap.columns}
            completedNodes={completedNodes}
            onNodeClick={handleNodeClick}
          />
        </motion.div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-blue-50 dark:bg-blue-900 rounded-lg p-8 border border-blue-200 dark:border-blue-800"
        >
          <div className="flex items-start gap-4">
            <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-3">
                Tips for Success
              </h3>
              <ul className="space-y-2 text-blue-800 dark:text-blue-200">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-blue-600 dark:text-blue-400">•</span>
                  <span>Take your time with each topic. Understanding fundamentals is crucial.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-blue-600 dark:text-blue-400">•</span>
                  <span>Practice what you learn. Theory without practice won't make you a successful trader.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-blue-600 dark:text-blue-400">•</span>
                  <span>Review previously completed topics regularly to solidify your knowledge.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-blue-600 dark:text-blue-400">•</span>
                  <span>Join trading communities and discuss your learnings with other traders.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
