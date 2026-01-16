'use client';

import React from 'react';
import { Handle, Position } from 'reactflow';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Circle } from 'lucide-react';

interface RoadmapNodeData {
  label: string;
  description: string;
  difficulty: string;
  estimatedTime: string;
  isCompleted: boolean;
  isLocked: boolean;
  isSelected: boolean;
}

interface RoadmapNodeProps {
  data: RoadmapNodeData;
  isConnecting?: boolean;
  selected?: boolean;
}

export default function RoadmapNode({ data, isConnecting }: RoadmapNodeProps) {
  const getNodeColor = () => {
    if (data.isCompleted) return 'from-green-400 to-emerald-500';
    if (data.isLocked) return 'from-gray-400 to-slate-500';
    if (data.isSelected) return 'from-blue-400 to-blue-600';
    return 'from-indigo-400 to-purple-500';
  };

  const getTextColor = () => {
    if (data.isLocked) return 'text-slate-600';
    return 'text-white';
  };

  const getDifficultyBadgeColor = () => {
    if (data.difficulty === 'Beginner') return 'bg-green-100 text-green-800';
    if (data.difficulty === 'Intermediate') return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative px-4 py-3 rounded-lg font-semibold text-sm shadow-lg border-2 ${
        data.isSelected
          ? 'border-blue-300 shadow-blue-400'
          : 'border-transparent'
      } cursor-pointer transition-all`}
      style={{
        background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
        '--tw-gradient-stops': `${
          data.isCompleted
            ? 'rgb(16, 185, 129), rgb(5, 150, 105)'
            : data.isLocked
              ? 'rgb(148, 163, 184), rgb(71, 85, 105)'
              : data.isSelected
                ? 'rgb(59, 130, 246), rgb(29, 78, 216)'
                : 'rgb(129, 140, 248), rgb(139, 92, 246)'
        }`,
      } as React.CSSProperties}
    >
      <Handle type="target" position={Position.Top} />

      <div className="flex items-start gap-2">
        <div className="pt-1">
          {data.isCompleted ? (
            <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
          ) : data.isLocked ? (
            <Lock className="w-4 h-4 text-white flex-shrink-0" />
          ) : (
            <Circle className="w-4 h-4 text-white flex-shrink-0" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className={`${getTextColor()} truncate`}>{data.label}</div>
          <div className="text-xs opacity-75 mt-1">{data.estimatedTime}</div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </motion.div>
  );
}
