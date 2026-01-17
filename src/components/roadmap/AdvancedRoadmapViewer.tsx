'use client';

import React, { useCallback, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { motion } from 'framer-motion';

interface RoadmapNode {
  id: string;
  label: string;
  category: 'primary' | 'secondary' | 'alternative' | 'advanced';
  completed?: boolean;
}

interface RoadmapStructure {
  nodes: RoadmapNode[];
  edges: Array<{
    source: string;
    target: string;
    type?: string;
  }>;
}

const roadmapStructures: Record<string, RoadmapStructure> = {
  pse: {
    nodes: [
      // Fundamentals Layer
      { id: '1', label: 'PSE Trading\nMastery', category: 'primary' },
      
      // Core Prerequisites
      { id: '2', label: 'What is Stock\nMarket?', category: 'primary' },
      { id: '3', label: 'Understanding\nPSE', category: 'primary' },
      { id: '4', label: 'Basic Terms', category: 'secondary' },
      
      // Account Setup
      { id: '5', label: 'Choose Broker', category: 'primary' },
      { id: '6', label: 'Brokers:\nCOL, Philstock\nBPI, BDO', category: 'alternative' },
      { id: '7', label: 'Open Account', category: 'primary' },
      
      // Trading Basics
      { id: '8', label: 'Market Orders', category: 'primary' },
      { id: '9', label: 'Bid-Ask\nSpread', category: 'secondary' },
      { id: '10', label: 'Trading Hours', category: 'secondary' },
      
      // Technical Analysis
      { id: '11', label: 'Technical\nAnalysis', category: 'primary' },
      { id: '12', label: 'Candlesticks', category: 'primary' },
      { id: '13', label: 'Support &\nResistance', category: 'primary' },
      { id: '14', label: 'Trend Lines', category: 'secondary' },
      { id: '15', label: 'Chart\nPatterns', category: 'secondary' },
      
      // Indicators
      { id: '16', label: 'Indicators', category: 'primary' },
      { id: '17', label: 'Moving\nAverages', category: 'primary' },
      { id: '18', label: 'RSI', category: 'primary' },
      { id: '19', label: 'MACD', category: 'primary' },
      { id: '20', label: 'Stochastic', category: 'secondary' },
      
      // Strategies
      { id: '21', label: 'Trading\nStrategies', category: 'primary' },
      { id: '22', label: 'Swing Trading', category: 'primary' },
      { id: '23', label: 'Day Trading', category: 'primary' },
      { id: '24', label: 'Scalping', category: 'secondary' },
      { id: '25', label: 'Entry Signals', category: 'primary' },
      { id: '26', label: 'Exit Strategies', category: 'primary' },
      
      // Risk Management
      { id: '27', label: 'Risk\nManagement', category: 'primary' },
      { id: '28', label: 'Position Sizing', category: 'primary' },
      { id: '29', label: 'Stop Loss', category: 'primary' },
      { id: '30', label: 'Risk-Reward\nRatio', category: 'secondary' },
      { id: '31', label: 'Psychology', category: 'advanced' },
      
      // Advanced
      { id: '32', label: 'Advanced\nTechniques', category: 'advanced' },
      { id: '33', label: 'Multiple\nTimeframes', category: 'advanced' },
      { id: '34', label: 'Volume\nAnalysis', category: 'advanced' },
      { id: '35', label: 'Profitable\nTrading', category: 'advanced' },
    ],
    edges: [
      // Start flow
      { source: '1', target: '2' },
      { source: '2', target: '3' },
      { source: '3', target: '4' },
      
      // Account setup
      { source: '3', target: '5' },
      { source: '5', target: '6' },
      { source: '5', target: '7' },
      
      // Trading basics
      { source: '7', target: '8' },
      { source: '8', target: '9' },
      { source: '8', target: '10' },
      
      // Technical Analysis
      { source: '10', target: '11' },
      { source: '11', target: '12' },
      { source: '11', target: '13' },
      { source: '12', target: '14' },
      { source: '13', target: '15' },
      
      // Indicators
      { source: '13', target: '16' },
      { source: '16', target: '17' },
      { source: '16', target: '18' },
      { source: '16', target: '19' },
      { source: '18', target: '20' },
      
      // Strategies
      { source: '17', target: '21' },
      { source: '21', target: '22' },
      { source: '21', target: '23' },
      { source: '22', target: '24' },
      { source: '21', target: '25' },
      { source: '25', target: '26' },
      
      // Risk Management
      { source: '26', target: '27' },
      { source: '27', target: '28' },
      { source: '27', target: '29' },
      { source: '28', target: '30' },
      { source: '29', target: '31' },
      
      // Advanced
      { source: '31', target: '32' },
      { source: '32', target: '33' },
      { source: '32', target: '34' },
      { source: '34', target: '35' },
    ],
  },
  forex: {
    nodes: [
      { id: '1', label: 'Forex\nMastery', category: 'primary' },
      { id: '2', label: 'What is\nForex?', category: 'primary' },
      { id: '3', label: 'Currency\nPairs', category: 'primary' },
      { id: '4', label: 'Major Pairs:\nEUR/USD\nGBP/USD', category: 'alternative' },
      { id: '5', label: 'Pips &\nSpreads', category: 'primary' },
      { id: '6', label: 'Leverage', category: 'primary' },
      { id: '7', label: 'Margin &\nMargin Call', category: 'secondary' },
      { id: '8', label: 'Choose\nBroker', category: 'primary' },
      { id: '9', label: 'Trading\nPlatforms', category: 'primary' },
      { id: '10', label: 'MT4/MT5', category: 'alternative' },
      { id: '11', label: 'Technical\nAnalysis', category: 'primary' },
      { id: '12', label: 'Fundamental\nAnalysis', category: 'primary' },
      { id: '13', label: 'Economic\nCalendar', category: 'secondary' },
      { id: '14', label: 'Price\nAction', category: 'primary' },
      { id: '15', label: 'Support &\nResistance', category: 'primary' },
      { id: '16', label: 'Fibonacci', category: 'secondary' },
      { id: '17', label: 'Trading\nStrategies', category: 'primary' },
      { id: '18', label: 'Scalping', category: 'primary' },
      { id: '19', label: 'Day\nTrading', category: 'primary' },
      { id: '20', label: 'Swing\nTrading', category: 'primary' },
      { id: '21', label: 'Risk\nManagement', category: 'primary' },
      { id: '22', label: 'Position\nSizing', category: 'primary' },
      { id: '23', label: 'Stop Loss', category: 'primary' },
      { id: '24', label: 'Psychology', category: 'advanced' },
      { id: '25', label: 'Advanced\nTrading', category: 'advanced' },
    ],
    edges: [
      { source: '1', target: '2' },
      { source: '2', target: '3' },
      { source: '3', target: '4' },
      { source: '3', target: '5' },
      { source: '5', target: '6' },
      { source: '6', target: '7' },
      { source: '2', target: '8' },
      { source: '8', target: '9' },
      { source: '9', target: '10' },
      { source: '9', target: '11' },
      { source: '11', target: '12' },
      { source: '12', target: '13' },
      { source: '11', target: '14' },
      { source: '14', target: '15' },
      { source: '15', target: '16' },
      { source: '15', target: '17' },
      { source: '17', target: '18' },
      { source: '17', target: '19' },
      { source: '17', target: '20' },
      { source: '20', target: '21' },
      { source: '21', target: '22' },
      { source: '21', target: '23' },
      { source: '23', target: '24' },
      { source: '24', target: '25' },
    ],
  },
  crypto: {
    nodes: [
      { id: '1', label: 'Crypto\nMastery', category: 'primary' },
      { id: '2', label: 'What is\nBitcoin?', category: 'primary' },
      { id: '3', label: 'Blockchain', category: 'primary' },
      { id: '4', label: 'Crypto\nWallets', category: 'primary' },
      { id: '5', label: 'Hot vs Cold\nWallets', category: 'secondary' },
      { id: '6', label: 'Private\nKeys', category: 'primary' },
      { id: '7', label: 'Choose\nExchange', category: 'primary' },
      { id: '8', label: 'Binance,\nCoinbase', category: 'alternative' },
      { id: '9', label: 'Spot\nTrading', category: 'primary' },
      { id: '10', label: 'Margin\nTrading', category: 'primary' },
      { id: '11', label: 'Futures', category: 'primary' },
      { id: '12', label: 'Technical\nAnalysis', category: 'primary' },
      { id: '13', label: 'Chart\nPatterns', category: 'primary' },
      { id: '14', label: 'Indicators\nfor Crypto', category: 'secondary' },
      { id: '15', label: 'Altcoins', category: 'primary' },
      { id: '16', label: 'DeFi\nProtocols', category: 'primary' },
      { id: '17', label: 'Smart\nContracts', category: 'secondary' },
      { id: '18', label: 'Yield\nFarming', category: 'advanced' },
      { id: '19', label: 'Staking', category: 'advanced' },
      { id: '20', label: 'Trading\nStrategies', category: 'primary' },
      { id: '21', label: 'Day\nTrading', category: 'primary' },
      { id: '22', label: 'Swing\nTrading', category: 'primary' },
      { id: '23', label: 'Risk\nManagement', category: 'primary' },
      { id: '24', label: 'Security', category: 'primary' },
      { id: '25', label: 'Scam\nPrevention', category: 'primary' },
      { id: '26', label: 'Portfolio\nMgmt', category: 'advanced' },
    ],
    edges: [
      { source: '1', target: '2' },
      { source: '2', target: '3' },
      { source: '3', target: '4' },
      { source: '4', target: '5' },
      { source: '4', target: '6' },
      { source: '6', target: '7' },
      { source: '7', target: '8' },
      { source: '7', target: '9' },
      { source: '9', target: '10' },
      { source: '10', target: '11' },
      { source: '9', target: '12' },
      { source: '12', target: '13' },
      { source: '13', target: '14' },
      { source: '13', target: '15' },
      { source: '15', target: '16' },
      { source: '16', target: '17' },
      { source: '17', target: '18' },
      { source: '17', target: '19' },
      { source: '12', target: '20' },
      { source: '20', target: '21' },
      { source: '20', target: '22' },
      { source: '22', target: '23' },
      { source: '6', target: '24' },
      { source: '24', target: '25' },
      { source: '25', target: '26' },
    ],
  },
};

interface NodeData {
  label: string;
  category: string;
  isCompleted?: boolean;
}

const CustomNode = ({ data, selected }: { data: NodeData; selected: boolean }) => {
  const categoryColors = {
    primary: 'bg-yellow-400 text-black border-yellow-500',
    secondary: 'bg-yellow-200 text-black border-yellow-300',
    alternative: 'bg-orange-300 text-black border-orange-400',
    advanced: 'bg-purple-400 text-white border-purple-500',
  };

  return (
    <div
      className={`px-3 py-2 rounded-lg border-2 font-semibold text-center text-sm whitespace-pre-line transition-all ${
        categoryColors[data.category as keyof typeof categoryColors]
      } ${selected ? 'ring-2 ring-blue-500 shadow-lg' : 'shadow-md'} ${
        data.isCompleted ? 'opacity-50 line-through' : ''
      }`}
    >
      {data.label}
    </div>
  );
};

export default function AdvancedRoadmapViewer({
  roadmapId,
}: {
  roadmapId: string;
}) {
  const structure = roadmapStructures[roadmapId] || roadmapStructures.pse;
  const [completedNodes, setCompletedNodes] = useState<Set<string>>(new Set());

  // Calculate positions using a hierarchical layout
  const calculateNodePositions = useCallback(() => {
    const positions: Record<string, { x: number; y: number }> = {};
    const levelMap: Record<string, number> = {};
    let maxLevel = 0;

    // First pass: determine levels
    const visited = new Set<string>();
    const queue: Array<{ id: string; level: number }> = [
      { id: '1', level: 0 },
    ];

    while (queue.length > 0) {
      const { id, level } = queue.shift()!;
      if (visited.has(id)) continue;
      visited.add(id);
      levelMap[id] = level;
      maxLevel = Math.max(maxLevel, level);

      const children = structure.edges
        .filter((e) => e.source === id)
        .map((e) => e.target);
      children.forEach((child) => {
        if (!visited.has(child)) {
          queue.push({ id: child, level: level + 1 });
        }
      });
    }

    // Group nodes by level
    const levelGroups: Record<number, string[]> = {};
    Object.entries(levelMap).forEach(([nodeId, level]) => {
      if (!levelGroups[level]) levelGroups[level] = [];
      levelGroups[level].push(nodeId);
    });

    // Calculate positions
    Object.entries(levelGroups).forEach(([level, nodes]) => {
      const levelNum = parseInt(level);
      const y = levelNum * 120;
      const spacing = 200;
      const totalWidth = (nodes.length - 1) * spacing;
      const startX = -totalWidth / 2;

      nodes.forEach((nodeId, index) => {
        positions[nodeId] = {
          x: startX + index * spacing,
          y,
        };
      });
    });

    return positions;
  }, [structure.edges]);

  const positions = calculateNodePositions();

  const nodes: Node<NodeData>[] = structure.nodes.map((node) => ({
    id: node.id,
    data: {
      label: node.label,
      category: node.category,
      isCompleted: completedNodes.has(node.id),
    },
    position: positions[node.id] || { x: 0, y: 0 },
    type: 'default',
  }));

  const edges: Edge[] = structure.edges.map((edge, index) => ({
    id: `e${index}`,
    source: edge.source,
    target: edge.target,
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#999',
    },
    style: {
      stroke: '#999',
      strokeWidth: 2,
    },
  }));

  const handleNodeClick = useCallback(
    (event: React.MouseEvent, node: Node) => {
      event.preventDefault();
      setCompletedNodes((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(node.id)) {
          newSet.delete(node.id);
        } else {
          newSet.add(node.id);
        }
        return newSet;
      });
    },
    []
  );

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodeClick={handleNodeClick}
        nodeTypes={{ default: CustomNode }}
        fitView
      >
        <Background color="#999" gap={16} />
        <Controls />
      </ReactFlow>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
          Legend
        </p>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-400 rounded border-2 border-yellow-500"></div>
            <span className="text-gray-700 dark:text-gray-300">Primary</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-200 rounded border-2 border-yellow-300"></div>
            <span className="text-gray-700 dark:text-gray-300">Secondary</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-300 rounded border-2 border-orange-400"></div>
            <span className="text-gray-700 dark:text-gray-300">Alternative</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-purple-400 rounded border-2 border-purple-500"></div>
            <span className="text-gray-700 dark:text-gray-300">Advanced</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          Click nodes to mark complete
        </p>
      </div>
    </div>
  );
}
