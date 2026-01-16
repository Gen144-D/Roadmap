import { Roadmap, Resource } from '@/types';

export const roadmapsData: Roadmap[] = [
  {
    id: 'pse',
    title: 'PSE Trader Path',
    description: 'Master the Philippine Stock Exchange from fundamentals to advanced trading strategies. Learn technical analysis, fundamental analysis, risk management, and build a complete trading system.',
    category: 'stocks',
    difficulty: 'intermediate',
    estimatedDuration: '8-12 weeks',
    createdAt: new Date(),
    updatedAt: new Date(),
    nodes: [
      {
        id: 'pse-1',
        title: 'Understanding the Philippine Stock Market',
        description: 'Learn the basics of PSE, how it works, and its role in the Philippine economy',
        position: { x: 0, y: 0 },
        prerequisites: [],
        resources: ['res-1', 'res-2', 'res-3'],
        estimatedTime: '2 hours',
        difficulty: 'beginner'
      },
      {
        id: 'pse-2',
        title: 'Opening a Broker Account',
        description: 'Step-by-step guide to opening accounts with COL Financial, BPI Trade, and other brokers',
        position: { x: 150, y: 0 },
        prerequisites: ['pse-1'],
        resources: ['res-4', 'res-5'],
        estimatedTime: '1 hour',
        difficulty: 'beginner'
      },
      {
        id: 'pse-3',
        title: 'Reading Stock Charts Basics',
        description: 'Introduction to candlesticks, trends, and basic chart analysis',
        position: { x: 300, y: 0 },
        prerequisites: ['pse-1'],
        resources: ['res-6', 'res-7'],
        estimatedTime: '3 hours',
        difficulty: 'beginner'
      },
      {
        id: 'pse-4',
        title: 'Fundamental Analysis 101',
        description: 'Learn to analyze company financials and make informed investment decisions',
        position: { x: 450, y: 0 },
        prerequisites: ['pse-1'],
        resources: ['res-8', 'res-9'],
        estimatedTime: '4 hours',
        difficulty: 'beginner'
      },
      {
        id: 'pse-5',
        title: 'Risk Management Principles',
        description: 'Essential strategies to protect your capital and manage portfolio risk',
        position: { x: 600, y: 0 },
        prerequisites: ['pse-1', 'pse-2'],
        resources: ['res-10', 'res-11'],
        estimatedTime: '2.5 hours',
        difficulty: 'beginner'
      },
      {
        id: 'pse-6',
        title: 'Technical Analysis: Support & Resistance',
        description: 'Identify key price levels where stocks tend to bounce or break',
        position: { x: 0, y: 200 },
        prerequisites: ['pse-3', 'pse-4'],
        resources: ['res-12', 'res-13'],
        estimatedTime: '3.5 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'pse-7',
        title: 'Candlestick Patterns',
        description: 'Master reversal and continuation patterns for entry/exit signals',
        position: { x: 150, y: 200 },
        prerequisites: ['pse-3', 'pse-6'],
        resources: ['res-14', 'res-15'],
        estimatedTime: '3 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'pse-8',
        title: 'Volume Analysis',
        description: 'Learn to interpret volume patterns and confirm price movements',
        position: { x: 300, y: 200 },
        prerequisites: ['pse-3'],
        resources: ['res-16', 'res-17'],
        estimatedTime: '2 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'pse-9',
        title: 'Portfolio Diversification',
        description: 'Build a balanced portfolio across sectors and risk levels',
        position: { x: 450, y: 200 },
        prerequisites: ['pse-4', 'pse-5'],
        resources: ['res-18', 'res-19'],
        estimatedTime: '2.5 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'pse-10',
        title: 'Understanding Financial Statements',
        description: 'Deep dive into income statement, balance sheet, and cash flow statement',
        position: { x: 600, y: 200 },
        prerequisites: ['pse-4'],
        resources: ['res-20', 'res-21'],
        estimatedTime: '4 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'pse-11',
        title: 'Options Trading Basics',
        description: 'Introduction to calls, puts, and options strategies',
        position: { x: 0, y: 400 },
        prerequisites: ['pse-5', 'pse-6'],
        resources: ['res-22', 'res-23'],
        estimatedTime: '4 hours',
        difficulty: 'advanced'
      },
      {
        id: 'pse-12',
        title: 'Swing Trading Strategies',
        description: 'Learn to profit from medium-term price swings (days to weeks)',
        position: { x: 150, y: 400 },
        prerequisites: ['pse-6', 'pse-7', 'pse-5'],
        resources: ['res-24', 'res-25'],
        estimatedTime: '3.5 hours',
        difficulty: 'advanced'
      },
      {
        id: 'pse-13',
        title: 'Value Investing (Buffett Method)',
        description: 'Long-term investing strategy focused on undervalued companies',
        position: { x: 300, y: 400 },
        prerequisites: ['pse-4', 'pse-10'],
        resources: ['res-26', 'res-27'],
        estimatedTime: '3 hours',
        difficulty: 'advanced'
      },
      {
        id: 'pse-14',
        title: 'Creating a Trading System',
        description: 'Develop and backtest your own trading system',
        position: { x: 450, y: 400 },
        prerequisites: ['pse-6', 'pse-7', 'pse-12'],
        resources: ['res-28', 'res-29'],
        estimatedTime: '5 hours',
        difficulty: 'advanced'
      },
      {
        id: 'pse-15',
        title: 'Psychology of Trading',
        description: 'Master the mental game: overcome emotions and stay disciplined',
        position: { x: 600, y: 400 },
        prerequisites: ['pse-5', 'pse-12'],
        resources: ['res-30', 'res-31'],
        estimatedTime: '2.5 hours',
        difficulty: 'advanced'
      }
    ]
  },
  {
    id: 'forex',
    title: 'Forex Trading Path',
    description: 'Master foreign exchange trading in the world\'s largest financial market. Learn currency pair analysis, economic indicators, trend trading, and advanced trading strategies for 24/5 markets.',
    category: 'forex',
    difficulty: 'advanced',
    estimatedDuration: '10-14 weeks',
    createdAt: new Date(),
    updatedAt: new Date(),
    nodes: [
      {
        id: 'forex-1',
        title: 'Forex Basics',
        description: 'Understand the global foreign exchange market, pairs, quotes, and pips.',
        position: { x: 0, y: 0 },
        prerequisites: [],
        resources: ['forex-basics', 'currency-pairs'],
        estimatedTime: '2 hours',
        difficulty: 'beginner'
      },
      {
        id: 'forex-2',
        title: 'Opening a Forex Account',
        description: 'Choose a regulated forex broker and set up your trading account.',
        position: { x: 150, y: 0 },
        prerequisites: ['forex-1'],
        resources: ['forex-broker'],
        estimatedTime: '2 hours',
        difficulty: 'beginner'
      },
      {
        id: 'forex-3',
        title: 'Currency Pair Analysis',
        description: 'Learn which pairs to trade and how to identify the most liquid markets.',
        position: { x: 300, y: 0 },
        prerequisites: ['forex-2'],
        resources: ['major-pairs'],
        estimatedTime: '3 hours',
        difficulty: 'beginner'
      },
      {
        id: 'forex-4',
        title: 'Economic Indicators',
        description: 'Understand how economic news impacts currency movements.',
        position: { x: 450, y: 0 },
        prerequisites: ['forex-1'],
        resources: ['economic-calendar'],
        estimatedTime: '3 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'forex-5',
        title: 'Support & Resistance',
        description: 'Identify key price levels and use them for entry and exit decisions.',
        position: { x: 600, y: 0 },
        prerequisites: ['forex-3'],
        resources: ['levels-trading'],
        estimatedTime: '3 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'forex-6',
        title: 'Technical Indicators',
        description: 'Master RSI, MACD, Moving Averages, and Bollinger Bands for forex.',
        position: { x: 0, y: 200 },
        prerequisites: ['forex-5'],
        resources: ['indicators-forex'],
        estimatedTime: '5 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'forex-7',
        title: 'Trend Trading',
        description: 'Trade with the trend using moving averages and trend lines.',
        position: { x: 150, y: 200 },
        prerequisites: ['forex-6'],
        resources: ['trend-strategies'],
        estimatedTime: '4 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'forex-8',
        title: 'Range Trading',
        description: 'Identify ranges and use support/resistance for mean reversion trades.',
        position: { x: 300, y: 200 },
        prerequisites: ['forex-6'],
        resources: ['range-guide'],
        estimatedTime: '4 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'forex-9',
        title: 'Breakout Trading',
        description: 'Catch big moves by trading breakouts from consolidation zones.',
        position: { x: 450, y: 200 },
        prerequisites: ['forex-7', 'forex-8'],
        resources: ['breakout-course'],
        estimatedTime: '4 hours',
        difficulty: 'advanced'
      },
      {
        id: 'forex-10',
        title: 'Fundamental Analysis',
        description: 'Use interest rates, inflation, and central banks to predict currency moves.',
        position: { x: 600, y: 200 },
        prerequisites: ['forex-4'],
        resources: ['fundamental-forex'],
        estimatedTime: '5 hours',
        difficulty: 'advanced'
      },
      {
        id: 'forex-11',
        title: 'Risk Management in Forex',
        description: 'Proper position sizing and leverage management for forex trading.',
        position: { x: 0, y: 400 },
        prerequisites: ['forex-2'],
        resources: ['forex-risk'],
        estimatedTime: '3 hours',
        difficulty: 'beginner'
      },
      {
        id: 'forex-12',
        title: 'Correlation Trading',
        description: 'Use currency correlations to reduce risk and increase efficiency.',
        position: { x: 150, y: 400 },
        prerequisites: ['forex-10'],
        resources: ['correlation-forex'],
        estimatedTime: '3 hours',
        difficulty: 'advanced'
      },
      {
        id: 'forex-13',
        title: 'Scalping Strategies',
        description: 'Make small quick profits from minute price movements on high liquidity pairs.',
        position: { x: 300, y: 400 },
        prerequisites: ['forex-8'],
        resources: ['scalping-guide'],
        estimatedTime: '4 hours',
        difficulty: 'advanced'
      },
      {
        id: 'forex-14',
        title: 'Building Your Trading System',
        description: 'Create a repeatable forex trading plan with clear rules.',
        position: { x: 450, y: 400 },
        prerequisites: ['forex-9', 'forex-11'],
        resources: ['trading-system'],
        estimatedTime: '6 hours',
        difficulty: 'advanced'
      },
      {
        id: 'forex-15',
        title: 'Psychology & Journal',
        description: 'Develop discipline and track your trades with a proper trading journal.',
        position: { x: 600, y: 400 },
        prerequisites: ['forex-14'],
        resources: ['journal-tips'],
        estimatedTime: '3 hours',
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'crypto',
    title: 'Crypto Trading Path',
    description: 'Master cryptocurrency trading across Bitcoin, Ethereum, altcoins, and DeFi. Learn blockchain fundamentals, on-chain analysis, sentiment analysis, and strategies for the most volatile market.',
    category: 'crypto',
    difficulty: 'advanced',
    estimatedDuration: '10-14 weeks',
    createdAt: new Date(),
    updatedAt: new Date(),
    nodes: [
      {
        id: 'crypto-1',
        title: 'Blockchain Basics',
        description: 'Understand blockchain technology, cryptocurrency, and how it works.',
        position: { x: 0, y: 0 },
        prerequisites: [],
        resources: ['blockchain-basics', 'crypto-101'],
        estimatedTime: '2 hours',
        difficulty: 'beginner'
      },
      {
        id: 'crypto-2',
        title: 'Bitcoin & Ethereum',
        description: 'Deep dive into the top two cryptocurrencies and their use cases.',
        position: { x: 150, y: 0 },
        prerequisites: ['crypto-1'],
        resources: ['bitcoin-guide', 'ethereum-guide'],
        estimatedTime: '3 hours',
        difficulty: 'beginner'
      },
      {
        id: 'crypto-3',
        title: 'Crypto Wallets & Security',
        description: 'Learn about hot/cold wallets, keys, and how to secure your coins.',
        position: { x: 300, y: 0 },
        prerequisites: ['crypto-1'],
        resources: ['wallet-security'],
        estimatedTime: '2 hours',
        difficulty: 'beginner'
      },
      {
        id: 'crypto-4',
        title: 'Choosing a Crypto Exchange',
        description: 'Evaluate and select the right exchange for spot trading crypto.',
        position: { x: 450, y: 0 },
        prerequisites: ['crypto-3'],
        resources: ['exchange-compare'],
        estimatedTime: '2 hours',
        difficulty: 'beginner'
      },
      {
        id: 'crypto-5',
        title: 'Altcoin Fundamentals',
        description: 'Understand altcoins, their technology, and how to evaluate projects.',
        position: { x: 600, y: 0 },
        prerequisites: ['crypto-2'],
        resources: ['altcoin-research'],
        estimatedTime: '4 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'crypto-6',
        title: 'Technical Analysis Crypto',
        description: 'Apply technical analysis specific to volatile crypto markets.',
        position: { x: 0, y: 200 },
        prerequisites: ['crypto-4'],
        resources: ['crypto-ta'],
        estimatedTime: '5 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'crypto-7',
        title: 'Candlestick Patterns Crypto',
        description: 'Master candlestick patterns in the highly volatile crypto market.',
        position: { x: 150, y: 200 },
        prerequisites: ['crypto-6'],
        resources: ['candles-crypto'],
        estimatedTime: '3 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'crypto-8',
        title: 'Risk & Volatility',
        description: 'Understand crypto volatility and manage risk in this extreme market.',
        position: { x: 300, y: 200 },
        prerequisites: ['crypto-4'],
        resources: ['volatility-guide'],
        estimatedTime: '3 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'crypto-9',
        title: 'Spot vs Futures',
        description: 'Learn the differences between spot trading and futures/derivatives.',
        position: { x: 450, y: 200 },
        prerequisites: ['crypto-8'],
        resources: ['spot-vs-futures'],
        estimatedTime: '3 hours',
        difficulty: 'intermediate'
      },
      {
        id: 'crypto-10',
        title: 'DeFi Trading',
        description: 'Explore decentralized finance, liquidity pools, and yield farming.',
        position: { x: 600, y: 200 },
        prerequisites: ['crypto-5'],
        resources: ['defi-guide'],
        estimatedTime: '5 hours',
        difficulty: 'advanced'
      },
      {
        id: 'crypto-11',
        title: 'On-Chain Analysis',
        description: 'Use blockchain data and on-chain metrics to predict market moves.',
        position: { x: 0, y: 400 },
        prerequisites: ['crypto-6'],
        resources: ['on-chain-metrics'],
        estimatedTime: '4 hours',
        difficulty: 'advanced'
      },
      {
        id: 'crypto-12',
        title: 'Sentiment Analysis',
        description: 'Analyze social media and community sentiment for trading signals.',
        position: { x: 150, y: 400 },
        prerequisites: ['crypto-11'],
        resources: ['sentiment-tools'],
        estimatedTime: '3 hours',
        difficulty: 'advanced'
      },
      {
        id: 'crypto-13',
        title: 'Swing Trading Crypto',
        description: 'Hold positions for 2-7 days to catch major crypto price swings.',
        position: { x: 300, y: 400 },
        prerequisites: ['crypto-7', 'crypto-8'],
        resources: ['swing-strategies'],
        estimatedTime: '4 hours',
        difficulty: 'advanced'
      },
      {
        id: 'crypto-14',
        title: 'Scalping & Day Trading',
        description: 'Make quick profits from intraday price movements in crypto.',
        position: { x: 450, y: 400 },
        prerequisites: ['crypto-9'],
        resources: ['day-trading-crypto'],
        estimatedTime: '5 hours',
        difficulty: 'advanced'
      },
      {
        id: 'crypto-15',
        title: 'Building Your Strategy',
        description: 'Combine analysis methods into a complete crypto trading strategy.',
        position: { x: 600, y: 400 },
        prerequisites: ['crypto-13', 'crypto-14'],
        resources: ['strategy-guide'],
        estimatedTime: '5 hours',
        difficulty: 'advanced'
      }
    ]
  }
];

export const resourcesData: Resource[] = [
  {
    id: 'res-1',
    title: 'PSE Investor Education: Getting Started',
    type: 'video',
    url: 'https://www.pse.com.ph',
    description: 'Official PSE introduction to the Philippine Stock Exchange',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.5, count: 230 },
    createdAt: new Date()
  },
  {
    id: 'res-2',
    title: 'How the Stock Market Works',
    type: 'article',
    url: 'https://example.com',
    description: 'Comprehensive guide to stock market fundamentals',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.3, count: 150 },
    createdAt: new Date()
  },
  {
    id: 'res-3',
    title: 'Stock Market Basics Course',
    type: 'course',
    url: 'https://example.com',
    description: 'Complete beginner course on stock investing',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.7, count: 450 },
    createdAt: new Date()
  },
  {
    id: 'res-4',
    title: 'Opening a COL Financial Account',
    type: 'video',
    url: 'https://www.colfinancial.com.ph',
    description: 'Step-by-step video tutorial for COL Financial',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.6, count: 300 },
    createdAt: new Date()
  },
  {
    id: 'res-5',
    title: 'BPI Trade Account Setup Guide',
    type: 'article',
    url: 'https://www.bpitrade.com',
    description: 'Official guide to setting up BPI Trade account',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.4, count: 200 },
    createdAt: new Date()
  },
  {
    id: 'res-6',
    title: 'Candlestick Charts Explained',
    type: 'video',
    url: 'https://example.com',
    description: 'Visual guide to reading candlestick charts',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.8, count: 500 },
    createdAt: new Date()
  },
  {
    id: 'res-7',
    title: 'Reading Charts Like a Pro',
    type: 'course',
    url: 'https://example.com',
    description: 'Advanced chart reading techniques',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: true,
    ratings: { average: 4.9, count: 320 },
    createdAt: new Date()
  },
  {
    id: 'res-8',
    title: 'Fundamental Analysis Guide',
    type: 'article',
    url: 'https://example.com',
    description: 'Learn to analyze company fundamentals',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.5, count: 280 },
    createdAt: new Date()
  },
  {
    id: 'res-9',
    title: 'Financial Ratios Explained',
    type: 'video',
    url: 'https://example.com',
    description: 'Understanding P/E, ROE, and other key ratios',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.4, count: 220 },
    createdAt: new Date()
  },
  {
    id: 'res-10',
    title: 'Risk Management for Traders',
    type: 'course',
    url: 'https://example.com',
    description: 'Essential risk management strategies',
    difficulty: 'beginner',
    category: 'stocks',
    isPremium: false,
    ratings: { average: 4.7, count: 380 },
    createdAt: new Date()
  }
];
