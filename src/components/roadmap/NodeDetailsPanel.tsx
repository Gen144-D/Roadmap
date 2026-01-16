'use client';

import React from 'react';
import { RoadmapNode as RoadmapNodeType, Resource } from '@/types';
import { X, Clock, Zap, BookOpen, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

interface NodeDetailsPanelProps {
  node: RoadmapNodeType;
  isCompleted: boolean;
  onClose: () => void;
}

export default function NodeDetailsPanel({
  node,
  isCompleted,
  onClose,
}: NodeDetailsPanelProps) {
  const getDifficultyColor = (difficulty: string) => {
    if (difficulty === 'Beginner') return 'text-green-600 bg-green-50';
    if (difficulty === 'Intermediate') return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-full flex flex-col overflow-y-auto"
    >
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 flex justify-between items-start z-10">
        <div className="flex-1">
          <h3 className="text-lg font-bold">{node.title}</h3>
          {isCompleted && (
            <div className="text-xs mt-2 bg-green-400 bg-opacity-30 px-2 py-1 rounded-full inline-block">
              ✓ Completed
            </div>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6">
        {/* Description */}
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            Overview
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {node.description}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className={`p-3 rounded-lg ${getDifficultyColor(node.difficulty)}`}>
            <div className="text-xs font-semibold opacity-75">Difficulty</div>
            <div className="text-sm font-bold mt-1">{node.difficulty}</div>
          </div>
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
            <div className="flex items-center gap-1 text-xs font-semibold opacity-75 mb-1">
              <Clock className="w-3 h-3" />
              Time
            </div>
            <div className="text-sm font-bold">{node.estimatedTime}</div>
          </div>
        </div>

        {/* Prerequisites */}
        {node.prerequisites && node.prerequisites.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Prerequisites
            </h4>
            <div className="space-y-2">
              {node.prerequisites.map((prereqId) => (
                <div
                  key={prereqId}
                  className="text-sm px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg flex items-center gap-2"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500"></span>
                  {prereqId}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resources */}
        {node.resources && node.resources.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Resources ({node.resources.length})
            </h4>
            <div className="space-y-2">
              {node.resources.map((resourceId, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-sm px-3 py-2 bg-slate-100 dark:bg-slate-700 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center justify-between group"
                >
                  <span className="truncate">{resourceId}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-4">
          <button
            className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
              isCompleted
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
            {isCompleted ? '✓ Mark as Incomplete' : 'Mark as Complete'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
