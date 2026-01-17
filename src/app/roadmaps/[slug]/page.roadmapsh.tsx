'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import RoadmapVisualizerSVG from '@/components/roadmap/RoadmapVisualizerSVG';
import { getRoadmap } from '@/lib/roadmapDataSVG';
import Link from 'next/link';
import { ArrowLeft, Download, Share2 } from 'lucide-react';

interface RoadmapDetailPageProps {
  params: {
    slug: string;
  };
}

export default function RoadmapDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const roadmap = getRoadmap(slug);
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);

  if (!roadmap) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Roadmap Not Found</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            The roadmap you're looking for doesn't exist.
          </p>
          <Link
            href="/roadmaps"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Roadmaps
          </Link>
        </div>
      </div>
    );
  }

  const handleNodeClick = (nodeId: string) => {
    setCompletedNodes((prev) =>
      prev.includes(nodeId) ? prev.filter((id) => id !== nodeId) : [...prev, nodeId]
    );
  };

  const handleExport = () => {
    const data = {
      roadmap: roadmap.title,
      completed: completedNodes.length,
      total: roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0),
      progress: Math.round(
        (completedNodes.length / roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0)) *
          100
      ),
      completedTopics: completedNodes,
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${roadmap.id}-progress.json`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/roadmaps"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Roadmaps</span>
            </Link>
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                <Download className="w-5 h-5" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition font-semibold">
                <Share2 className="w-5 h-5" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title Section */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {roadmap.title}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl">
            {roadmap.description}
          </p>
        </div>

        {/* Progress Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">Total Topics</div>
            <div className="text-4xl font-bold text-slate-900 dark:text-white">
              {roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0)}
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">Completed</div>
            <div className="text-4xl font-bold text-green-600">{completedNodes.length}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">Progress</div>
            <div className="text-4xl font-bold text-blue-600">
              {Math.round(
                (completedNodes.length /
                  roadmap.columns.reduce((sum, col) => sum + col.nodes.length, 0)) *
                  100
              )}
              %
            </div>
          </div>
        </div>

        {/* Roadmap Visualizer */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 p-8">
          <RoadmapVisualizerSVG
            roadmapId={roadmap.id}
            roadmapTitle={roadmap.title}
            columns={roadmap.columns}
            onNodeClick={handleNodeClick}
            completedNodes={completedNodes}
          />
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-blue-50 dark:bg-blue-950 rounded-xl p-8 border border-blue-200 dark:border-blue-900">
          <h3 className="text-xl font-bold mb-4 text-blue-900 dark:text-blue-100">Tips for Success</h3>
          <ul className="space-y-3 text-blue-800 dark:text-blue-200">
            <li className="flex gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
              <span>Click on nodes to mark topics as complete</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
              <span>Progress is saved locally in your browser</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
              <span>Export your progress to share or backup</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
              <span>Take your time—quality learning over speed</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
