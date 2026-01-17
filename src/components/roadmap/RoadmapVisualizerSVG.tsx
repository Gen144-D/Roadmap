'use client';

import React, { useState, useMemo } from 'react';
import { ChevronRight, CheckCircle2, Circle } from 'lucide-react';

interface RoadmapNode {
  id: string;
  title: string;
  description?: string;
  x: number;
  y: number;
  level: number;
  completed?: boolean;
}

interface RoadmapColumn {
  nodes: RoadmapNode[];
  title: string;
}

interface RoadmapVisualizerProps {
  roadmapId: string;
  roadmapTitle: string;
  columns: RoadmapColumn[];
  onNodeClick?: (nodeId: string) => void;
  completedNodes?: string[];
}

/**
 * Roadmap.sh-style SVG Visualizer
 * 
 * Features:
 * - SVG-based node connections
 * - Clickable nodes
 * - Progress tracking
 * - Responsive layout
 * - Similar to roadmap.sh design
 */
export default function RoadmapVisualizerSVG({
  roadmapId,
  roadmapTitle,
  columns,
  onNodeClick,
  completedNodes = [],
}: RoadmapVisualizerProps) {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [expandedColumn, setExpandedColumn] = useState<number>(0);

  const SVG_WIDTH = 1200;
  const SVG_HEIGHT = Math.max(600, columns.length * 200);
  const COLUMN_WIDTH = SVG_WIDTH / columns.length;
  const NODE_WIDTH = 140;
  const NODE_HEIGHT = 60;

  // Calculate node positions
  const nodePositions = useMemo(() => {
    const positions: Map<string, { x: number; y: number }> = new Map();
    const columnSpacing = SVG_WIDTH / (columns.length + 1);

    columns.forEach((column, colIndex) => {
      const nodeSpacing = SVG_HEIGHT / (column.nodes.length + 1);

      column.nodes.forEach((node, nodeIndex) => {
        const x = columnSpacing * (colIndex + 1);
        const y = nodeSpacing * (nodeIndex + 1);
        positions.set(node.id, { x, y });
      });
    });

    return positions;
  }, [columns]);

  // Draw connection lines between columns
  const renderConnections = () => {
    const connections: React.ReactNode[] = [];

    columns.forEach((column, colIndex) => {
      if (colIndex < columns.length - 1) {
        const nextColumn = columns[colIndex + 1];

        column.nodes.forEach((node) => {
          nextColumn.nodes.forEach((nextNode) => {
            const startPos = nodePositions.get(node.id);
            const endPos = nodePositions.get(nextNode.id);

            if (startPos && endPos) {
              connections.push(
                <line
                  key={`${node.id}-${nextNode.id}`}
                  x1={startPos.x + NODE_WIDTH / 2}
                  y1={startPos.y + NODE_HEIGHT}
                  x2={endPos.x + NODE_WIDTH / 2}
                  y2={endPos.y}
                  stroke="#cbd5e1"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
              );
            }
          });
        });
      }
    });

    return connections;
  };

  // Render SVG nodes
  const renderNodes = () => {
    const nodes: React.ReactNode[] = [];

    columns.forEach((column) => {
      column.nodes.forEach((node) => {
        const pos = nodePositions.get(node.id);
        if (!pos) return;

        const isCompleted = completedNodes.includes(node.id);
        const isSelected = selectedNode === node.id;

        nodes.push(
          <g key={node.id}>
            {/* Node background */}
            <rect
              x={pos.x - NODE_WIDTH / 2}
              y={pos.y - NODE_HEIGHT / 2}
              width={NODE_WIDTH}
              height={NODE_HEIGHT}
              rx="8"
              fill={isCompleted ? '#d1fae5' : '#fef3c7'}
              stroke={isSelected ? '#3b82f6' : isCompleted ? '#10b981' : '#f59e0b'}
              strokeWidth={isSelected ? '3' : '2'}
              className="cursor-pointer transition-all hover:shadow-lg"
              onClick={() => {
                setSelectedNode(node.id);
                onNodeClick?.(node.id);
              }}
            />

            {/* Node icon */}
            <g transform={`translate(${pos.x - NODE_WIDTH / 2 + 12}, ${pos.y - NODE_HEIGHT / 2 + 18})`}>
              {isCompleted ? (
                <circle cx="0" cy="0" r="12" fill="#10b981" />
              ) : (
                <circle cx="0" cy="0" r="12" fill="#f59e0b" />
              )}
              {isCompleted && (
                <text x="0" y="0" textAnchor="middle" dy="0.3em" fill="white" fontSize="14" fontWeight="bold">
                  ✓
                </text>
              )}
            </g>

            {/* Node text */}
            <text
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dy="0.3em"
              fontSize="12"
              fontWeight="600"
              fill="#1e293b"
              className="pointer-events-none"
            >
              {node.title}
            </text>
          </g>
        );
      });
    });

    return nodes;
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-3xl font-bold mb-2">{roadmapTitle}</h2>
        <p className="text-slate-600">Click on nodes to mark as complete or view details</p>
      </div>

      {/* SVG Visualization */}
      <div className="overflow-x-auto bg-white border rounded-lg p-4">
        <svg width={SVG_WIDTH} height={SVG_HEIGHT} style={{ minWidth: '100%' }}>
          {/* Arrow marker for connections */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#cbd5e1" />
            </marker>
          </defs>

          {/* Draw connections first (so they appear behind nodes) */}
          {renderConnections()}

          {/* Draw nodes on top */}
          {renderNodes()}
        </svg>
      </div>

      {/* Column Tabs */}
      <div className="flex gap-2 flex-wrap">
        {columns.map((column, index) => (
          <button
            key={index}
            onClick={() => setExpandedColumn(index)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              expandedColumn === index
                ? 'bg-blue-600 text-white'
                : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
            }`}
          >
            {column.title}
          </button>
        ))}
      </div>

      {/* Column Details */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold">{columns[expandedColumn].title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {columns[expandedColumn].nodes.map((node) => {
            const isCompleted = completedNodes.includes(node.id);
            return (
              <div
                key={node.id}
                onClick={() => {
                  setSelectedNode(node.id);
                  onNodeClick?.(node.id);
                }}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  isCompleted
                    ? 'bg-green-50 border-green-300'
                    : selectedNode === node.id
                      ? 'bg-blue-50 border-blue-400'
                      : 'bg-yellow-50 border-yellow-300 hover:border-yellow-400'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{node.title}</h4>
                    {node.description && (
                      <p className="text-sm text-slate-600 mt-1">{node.description}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-sm text-slate-600">Total Topics</div>
            <div className="text-3xl font-bold text-slate-900">
              {columns.reduce((sum, col) => sum + col.nodes.length, 0)}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600">Completed</div>
            <div className="text-3xl font-bold text-green-600">{completedNodes.length}</div>
          </div>
          <div>
            <div className="text-sm text-slate-600">Progress</div>
            <div className="text-3xl font-bold text-blue-600">
              {Math.round(
                (completedNodes.length / columns.reduce((sum, col) => sum + col.nodes.length, 0)) *
                  100
              )}
              %
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
