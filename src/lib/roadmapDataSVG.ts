/**
 * Roadmap.sh-style SVG Roadmap Data
 * Three complete roadmaps: Forex, Crypto, Fundamentals
 */

export interface RoadmapNode {
  id: string;
  title: string;
  description?: string;
  x?: number;
  y?: number;
  level?: number;
  completed?: boolean;
}

export interface NormalizedRoadmapNode extends RoadmapNode {
  x: number;
  y: number;
  level: number;
}

export interface RoadmapColumn {
  nodes: RoadmapNode[];
  title: string;
}

export interface NormalizedRoadmapColumn {
  nodes: NormalizedRoadmapNode[];
  title: string;
}

export interface RoadmapData {
  id: string;
  title: string;
  description: string;
  columns: RoadmapColumn[];
}

export interface NormalizedRoadmapData extends RoadmapData {
  columns: NormalizedRoadmapColumn[];
}

// ═══════════════════════════════════════════════════════════════
// FOREX TRADING ROADMAP
// ═══════════════════════════════════════════════════════════════

export const forexTradingRoadmap: RoadmapData = {
  id: 'forex-trading',
  title: 'Forex Trading Roadmap',
  description:
    'Complete guide to mastering Forex trading from fundamentals to advanced strategies',
  columns: [
    {
      title: 'Foundations',
      nodes: [
        {
          id: 'forex-basics',
          title: 'What is Forex?',
          description: 'Understanding currency pairs and market basics',
        },
        {
          id: 'currency-pairs',
          title: 'Currency Pairs',
          description: 'Major, minor, and exotic pairs explained',
        },
        {
          id: 'forex-market',
          title: 'The Forex Market',
          description: 'Market structure and participants',
        },
      ],
    },
    {
      title: 'Technical Analysis',
      nodes: [
        {
          id: 'candlesticks',
          title: 'Candlestick Patterns',
          description: 'Reading price action on charts',
        },
        {
          id: 'support-resistance',
          title: 'Support & Resistance',
          description: 'Key price levels in trading',
        },
        {
          id: 'moving-averages',
          title: 'Moving Averages',
          description: 'Trend identification tools',
        },
        {
          id: 'rsi-macd',
          title: 'RSI & MACD',
          description: 'Momentum indicators explained',
        },
      ],
    },
    {
      title: 'Trading Strategies',
      nodes: [
        {
          id: 'scalping',
          title: 'Scalping',
          description: 'Quick short-term trades',
        },
        {
          id: 'day-trading',
          title: 'Day Trading',
          description: 'Trading within a single day',
        },
        {
          id: 'swing-trading',
          title: 'Swing Trading',
          description: 'Multi-day position trading',
        },
        {
          id: 'position-trading',
          title: 'Position Trading',
          description: 'Long-term trend following',
        },
      ],
    },
    {
      title: 'Risk Management',
      nodes: [
        {
          id: 'position-sizing',
          title: 'Position Sizing',
          description: 'Managing trade size and risk',
        },
        {
          id: 'stop-loss',
          title: 'Stop Loss Orders',
          description: 'Protecting your capital',
        },
        {
          id: 'risk-reward',
          title: 'Risk:Reward Ratio',
          description: 'Calculating profit potential',
        },
        {
          id: 'psychology',
          title: 'Trading Psychology',
          description: 'Mental discipline and emotion control',
        },
      ],
    },
  ],
};

// ═══════════════════════════════════════════════════════════════
// CRYPTO TRADING ROADMAP
// ═══════════════════════════════════════════════════════════════

export const cryptoTradingRoadmap: RoadmapData = {
  id: 'crypto-trading',
  title: 'Crypto Trading Roadmap',
  description: 'Learn to trade cryptocurrency from fundamentals to advanced strategies',
  columns: [
    {
      title: 'Blockchain Basics',
      nodes: [
        {
          id: 'blockchain-intro',
          title: 'Blockchain 101',
          description: 'Distributed ledger technology',
        },
        {
          id: 'bitcoin-eth',
          title: 'Bitcoin & Ethereum',
          description: 'The two largest cryptocurrencies',
        },
        {
          id: 'altcoins',
          title: 'Altcoins',
          description: 'Alternative cryptocurrencies',
        },
      ],
    },
    {
      title: 'Crypto Markets',
      nodes: [
        {
          id: 'exchanges',
          title: 'Crypto Exchanges',
          description: 'Where to trade cryptocurrencies',
        },
        {
          id: 'wallet-security',
          title: 'Wallets & Security',
          description: 'Storing and protecting your crypto',
        },
        {
          id: 'market-cycles',
          title: 'Market Cycles',
          description: 'Bull and bear markets in crypto',
        },
        {
          id: 'volatility',
          title: 'Volatility',
          description: 'Price movements and opportunities',
        },
      ],
    },
    {
      title: 'Trading Crypto',
      nodes: [
        {
          id: 'spot-trading',
          title: 'Spot Trading',
          description: 'Direct cryptocurrency purchases',
        },
        {
          id: 'margin-trading',
          title: 'Margin Trading',
          description: 'Trading with borrowed capital',
        },
        {
          id: 'futures',
          title: 'Futures Trading',
          description: 'Contracts and derivatives',
        },
        {
          id: 'defi',
          title: 'DeFi Trading',
          description: 'Decentralized finance opportunities',
        },
      ],
    },
    {
      title: 'Advanced Topics',
      nodes: [
        {
          id: 'technical-analysis',
          title: 'Technical Analysis',
          description: 'Chart patterns and indicators',
        },
        {
          id: 'fundamentals',
          title: 'Fundamentals',
          description: 'Project analysis and valuation',
        },
        {
          id: 'risk-mgmt',
          title: 'Risk Management',
          description: 'Protecting your crypto portfolio',
        },
        {
          id: 'portfolio',
          title: 'Portfolio Strategy',
          description: 'Diversification and allocation',
        },
      ],
    },
  ],
};

// ═══════════════════════════════════════════════════════════════
// TRADING FUNDAMENTALS ROADMAP
// ═══════════════════════════════════════════════════════════════

export const tradingFundamentalsRoadmap: RoadmapData = {
  id: 'trading-fundamentals',
  title: 'Trading Fundamentals Roadmap',
  description: 'Essential foundation for any trader - applicable across all markets',
  columns: [
    {
      title: 'Core Concepts',
      nodes: [
        {
          id: 'what-is-trading',
          title: 'What is Trading?',
          description: 'Basic definition and concepts',
        },
        {
          id: 'markets',
          title: 'Financial Markets',
          description: 'Different types of markets',
        },
        {
          id: 'trading-basics',
          title: 'Trading Basics',
          description: 'Buy, sell, and order types',
        },
      ],
    },
    {
      title: 'Market Analysis',
      nodes: [
        {
          id: 'technical',
          title: 'Technical Analysis',
          description: 'Reading and understanding charts',
        },
        {
          id: 'fundamental',
          title: 'Fundamental Analysis',
          description: 'Understanding asset value',
        },
        {
          id: 'sentiment',
          title: 'Sentiment Analysis',
          description: 'Market psychology and news',
        },
        {
          id: 'volatility',
          title: 'Volatility & Volume',
          description: 'Price movement and liquidity',
        },
      ],
    },
    {
      title: 'Risk & Money',
      nodes: [
        {
          id: 'risk-intro',
          title: 'Understanding Risk',
          description: 'Types and measurement of risk',
        },
        {
          id: 'money-management',
          title: 'Money Management',
          description: 'Capital preservation techniques',
        },
        {
          id: 'position-management',
          title: 'Position Management',
          description: 'Managing open trades',
        },
        {
          id: 'psychology-intro',
          title: 'Trading Psychology',
          description: 'Behavioral aspects of trading',
        },
      ],
    },
    {
      title: 'Getting Started',
      nodes: [
        {
          id: 'choose-broker',
          title: 'Choose a Broker',
          description: 'Selecting a trading platform',
        },
        {
          id: 'setup-account',
          title: 'Setup Trading Account',
          description: 'Account opening process',
        },
        {
          id: 'paper-trading',
          title: 'Paper Trading',
          description: 'Practice with virtual money',
        },
        {
          id: 'first-trade',
          title: 'Your First Trade',
          description: 'Making your first real trade',
        },
      ],
    },
  ],
};

// ═══════════════════════════════════════════════════════════════
// ROADMAP MAP FOR EASY ACCESS
// ═══════════════════════════════════════════════════════════════

export const roadmapMap: Record<string, RoadmapData> = {
  'forex-trading': forexTradingRoadmap,
  'crypto-trading': cryptoTradingRoadmap,
  'trading-fundamentals': tradingFundamentalsRoadmap,
};

/**
 * Normalize roadmap columns to ensure x/y/level are always numbers
 * This converts optional x/y/level to required for type safety
 */
function normalizeRoadmapColumns(columns: RoadmapColumn[]): Array<{nodes: NormalizedRoadmapNode[], title: string}> {
  return columns.map(column => ({
    ...column,
    nodes: column.nodes.map((node, index) => ({
      ...node,
      x: node.x ?? (index % 3) * 250,
      y: node.y ?? Math.floor(index / 3) * 150,
      level: node.level ?? 1,
    } as NormalizedRoadmapNode))
  }));
}

export function getRoadmap(id: string): NormalizedRoadmapData | undefined {
  const roadmap = roadmapMap[id];
  if (!roadmap) return undefined;
  
  return {
    ...roadmap,
    columns: normalizeRoadmapColumns(roadmap.columns)
  } as NormalizedRoadmapData;
}

export function getAllRoadmaps(): RoadmapData[] {
  return [forexTradingRoadmap, cryptoTradingRoadmap, tradingFundamentalsRoadmap];
}
