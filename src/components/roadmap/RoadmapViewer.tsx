'use client';

import React, { useCallback, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MiniMap,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Roadmap } from '@/types';
import RoadmapNode from './RoadmapNode';
import NodeDetailsPanel from './NodeDetailsPanel';
import { motion } from 'framer-motion';

interface RoadmapViewerProps {
  roadmap: Roadmap;
  completedNodeIds?: string[];
}

export default function RoadmapViewer({
  roadmap,
  completedNodeIds = [],
}: RoadmapViewerProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const nodeTypes = {
    roadmapNode: RoadmapNode,
  };

  // Convert roadmap nodes to ReactFlow nodes
  const initialNodes: Node[] = roadmap.nodes.map((node) => {
    const isCompleted = completedNodeIds.includes(node.id);
    const prerequisites = node.prerequisites || [];
    const allPrerequisitesMet = prerequisites.every((prereqId) =>
      completedNodeIds.includes(prereqId)
    );
    const isLocked = prerequisites.length > 0 && !allPrerequisitesMet;

    return {
      id: node.id,
      data: {
        label: node.title,
        description: node.description,
        difficulty: node.difficulty,
        estimatedTime: node.estimatedTime,
        isCompleted,
        isLocked,
        isSelected: selectedNodeId === node.id,
      },
      position: node.position,
      type: 'roadmapNode',
    };
  });

  // Convert prerequisites to edges
  const initialEdges: Edge[] = roadmap.nodes
    .flatMap((node) =>
      (node.prerequisites || []).map((prereqId) => ({
        id: `${prereqId}-${node.id}`,
        source: prereqId,
        target: node.id,
        animated: false,
        style: { stroke: '#94a3b8', strokeWidth: 2 },
      }))
    );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update selected node in nodes data
  React.useEffect(() => {
    setNodes((prevNodes) =>
      prevNodes.map((node) => ({
        ...node,
        data: {
          ...node.data,
          isSelected: node.id === selectedNodeId,
        },
      }))
    );
  }, [selectedNodeId, setNodes]);

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  }, []);

  const selectedNode = roadmap.nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="relative w-full h-full bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
      {/* ReactFlow Container */}
      <div className="w-full h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#cbd5e1" gap={16} />
          <Controls />
          <MiniMap
            nodeColor={(node) => {
              if (node.data.isCompleted) return '#10b981';
              if (node.data.isLocked) return '#94a3b8';
              if (node.data.isSelected) return '#3b82f6';
              return '#e2e8f0';
            }}
            maskColor="rgba(0, 0, 0, 0.1)"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
              borderRadius: '8px',
            }}
          />
        </ReactFlow>
      </div>

      {/* Details Panel - Sliding in from right */}
      <motion.div
        initial={{ x: 400 }}
        animate={{ x: selectedNode ? 0 : 400 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="absolute right-0 top-0 bottom-0 w-96 bg-white dark:bg-slate-800 shadow-2xl border-l border-slate-200 dark:border-slate-700 z-10"
      >
        {selectedNode && (
          <NodeDetailsPanel
            node={selectedNode}
            isCompleted={completedNodeIds.includes(selectedNode.id)}
            onClose={() => setSelectedNodeId(null)}
          />
        )}
      </motion.div>

      {/* Helpful text when nothing is selected */}
      {!selectedNode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 -translate-x-full pr-4 text-slate-500 dark:text-slate-400 text-sm whitespace-nowrap pointer-events-none"
        >
          ← Click a node to view details
        </motion.div>
      )}
    </div>
  );
}
