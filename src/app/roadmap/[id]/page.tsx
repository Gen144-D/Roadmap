'use client';

import React, { useState } from 'react';
import { Download, Share2, BookOpen, Zap, MessageSquare, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';

// Dynamically import the advanced roadmap viewer to avoid SSR issues
const AdvancedRoadmapViewer = dynamic(
  () => import('@/components/roadmap/AdvancedRoadmapViewer'),
  { ssr: false }
);

const roadmapContent = {
  pse: {
    title: 'PSE Trading',
    subtitle: 'Master the Philippine Stock Exchange step by step',
    progress: 0,
    totalModules: 35,
    sections: [
      {
        id: 'fundamentals',
        title: 'Trading Fundamentals',
        icon: '📚',
        modules: [
          'What is Stock Market?',
          'Understanding PSE',
          'Stock Basics',
          'Brokers & Trading Accounts',
          'Market Orders',
          'Bid-Ask Spread',
          'Trading Hours'
        ]
      },
      {
        id: 'analysis',
        title: 'Technical Analysis',
        icon: '📊',
        modules: [
          'Candlestick Patterns',
          'Support & Resistance',
          'Trend Lines',
          'Moving Averages',
          'RSI Indicator',
          'MACD Indicator',
          'Chart Types'
        ]
      },
      {
        id: 'strategy',
        title: 'Trading Strategies',
        icon: '⚡',
        modules: [
          'Swing Trading',
          'Day Trading',
          'Position Trading',
          'Scalping Basics',
          'Entry Signals',
          'Exit Strategies',
          'Trade Management'
        ]
      },
      {
        id: 'risk',
        title: 'Risk Management',
        icon: '🛡️',
        modules: [
          'Position Sizing',
          'Stop Loss Orders',
          'Risk-Reward Ratio',
          'Portfolio Diversification',
          'Money Management',
          'Trading Psychology',
          'Common Mistakes'
        ]
      }
    ],
    faqs: [
      {
        question: 'How much money do I need to start?',
        answer: 'You can start with as little as ₱1,000-₱5,000. Most PSE brokers have low minimums. Focus on learning first, then gradually increase your capital.'
      },
      {
        question: 'Should I follow this roadmap exactly?',
        answer: 'This roadmap provides a suggested learning path, but everyone learns differently. Feel free to skip or reorder sections based on your learning style.'
      },
      {
        question: 'How long does it take to master PSE trading?',
        answer: 'It typically takes 6-12 months of consistent learning and practice. However, becoming profitable requires continuous education and real trading experience.'
      },
      {
        question: 'What are the best PSE brokers?',
        answer: 'Popular brokers include COL Financial, Philstock, BPI Direct, and BDO Securities. Compare fees, platforms, and features before choosing.'
      }
    ]
  },
  forex: {
    title: 'Forex Trading',
    subtitle: 'Currency trading from fundamentals to advanced strategies',
    progress: 0,
    totalModules: 32,
    sections: [
      {
        id: 'basics',
        title: 'Forex Basics',
        icon: '💱',
        modules: [
          'What is Forex?',
          'Currency Pairs',
          'Pips & Spreads',
          'Leverage & Margin',
          'Forex Brokers',
          'Trading Platforms',
          'Account Types'
        ]
      },
      {
        id: 'analysis',
        title: 'Analysis Methods',
        icon: '📈',
        modules: [
          'Technical Analysis',
          'Fundamental Analysis',
          'Sentiment Analysis',
          'Fibonacci Levels',
          'Elliott Wave',
          'Volume Analysis',
          'Price Action'
        ]
      },
      {
        id: 'strategies',
        title: 'Trading Strategies',
        icon: '🎯',
        modules: [
          'Scalping',
          'Day Trading',
          'Swing Trading',
          'Trend Following',
          'Range Trading',
          'Breakout Trading',
          'News Trading'
        ]
      },
      {
        id: 'advanced',
        title: 'Advanced Topics',
        icon: '🚀',
        modules: [
          'Economic Calendar',
          'Central Banks',
          'Correlation Trading',
          'Carry Trades',
          'Advanced Indicators',
          'Risk Management',
          'Trading Psychology'
        ]
      }
    ],
    faqs: [
      {
        question: 'What are forex trading hours?',
        answer: 'Forex markets trade 24/5 (Sunday 5 PM EST to Friday 5 PM EST). Different sessions include Asian, London, and US sessions.'
      },
      {
        question: 'What leverage should I use?',
        answer: 'As a beginner, start with low leverage (1:10 or 1:20). Never risk more than 1-2% of your account per trade.'
      },
      {
        question: 'Best currency pairs for beginners?',
        answer: 'EUR/USD, GBP/USD, and USD/JPY are the most stable and liquid pairs. Start with these before exploring others.'
      },
      {
        question: 'Can I become rich from forex trading?',
        answer: 'Yes, but it requires skill, discipline, and proper risk management. Most beginners lose money initially. Treat it as a long-term education.'
      }
    ]
  },
  crypto: {
    title: 'Crypto Trading',
    subtitle: 'Bitcoin, altcoins, and DeFi trading strategies',
    progress: 0,
    totalModules: 38,
    sections: [
      {
        id: 'crypto-basics',
        title: 'Crypto Basics',
        icon: '₿',
        modules: [
          'What is Bitcoin?',
          'Blockchain Technology',
          'Public & Private Keys',
          'Crypto Wallets',
          'Exchanges',
          'Altcoins Intro',
          'DeFi Basics'
        ]
      },
      {
        id: 'trading',
        title: 'Crypto Trading',
        icon: '📉',
        modules: [
          'Spot Trading',
          'Margin Trading',
          'Futures Trading',
          'Options Trading',
          'Technical Analysis',
          'Chart Patterns',
          'Indicators for Crypto'
        ]
      },
      {
        id: 'defi',
        title: 'DeFi Protocols',
        icon: '🌐',
        modules: [
          'Smart Contracts',
          'DEX Trading',
          'Yield Farming',
          'Liquidity Pools',
          'Staking',
          'Bridge Tokens',
          'Gas Fees'
        ]
      },
      {
        id: 'security',
        title: 'Security & Risk',
        icon: '🔐',
        modules: [
          'Wallet Security',
          'Private Key Management',
          'Phishing Prevention',
          'Smart Contract Risks',
          'Rug Pulls & Scams',
          'Portfolio Management',
          'Tax Implications'
        ]
      }
    ],
    faqs: [
      {
        question: 'Is crypto trading safe?',
        answer: 'Crypto is highly volatile and risky. Only trade with money you can afford to lose. Use secure wallets and reputable exchanges.'
      },
      {
        question: 'What is leverage in crypto?',
        answer: 'Leverage lets you trade with borrowed money, amplifying gains but also losses. Beginners should avoid it initially.'
      },
      {
        question: 'Best exchanges for beginners?',
        answer: 'Coinbase, Kraken, Binance, and Kucoin are popular choices. Look for user-friendly interfaces and good security features.'
      },
      {
        question: 'When is the best time to buy crypto?',
        answer: 'There is no perfect time. Dollar-cost averaging (DCA) is a safer strategy than trying to time the market.'
      }
    ]
  }
};

export default function RoadmapDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const roadmap = roadmapContent[id as keyof typeof roadmapContent] || roadmapContent.pse;
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(roadmap.sections[0]?.id);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 border-b border-gray-200 dark:border-slate-700 py-8">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
                  {roadmap.title}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">{roadmap.subtitle}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Progress</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-blue-600">{roadmap.progress}%</span>
                  <span className="text-gray-600 dark:text-gray-400">({roadmap.progress} of {roadmap.totalModules})</span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2 mb-6">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(roadmap.progress / roadmap.totalModules) * 100}%` }}
              ></div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition"
              >
                <Download size={18} />
                Download Roadmap
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition"
              >
                <Share2 size={18} />
                Share
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition ml-auto"
              >
                <BookOpen size={18} />
                View Resources
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Learning Sections */}
      <section className="py-12 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Interactive Roadmap</h2>
          
          {/* Roadmap Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-12 h-96 lg:h-[600px] rounded-lg overflow-hidden"
          >
            <AdvancedRoadmapViewer roadmapId={id} />
          </motion.div>

          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 mt-12">Learning Path Details</h2>
          
          <div className="space-y-4">
            {roadmap.sections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                  className="w-full px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-700 hover:from-blue-50 hover:to-indigo-50 dark:hover:from-slate-700 dark:hover:to-slate-600 transition flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-4 text-left">
                    <span className="text-3xl">{section.icon}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{section.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{section.modules.length} modules</p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedSection === section.id ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={20} className="text-gray-600 dark:text-gray-400" />
                  </motion.div>
                </button>

                {expandedSection === section.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 py-4 border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    <div className="grid md:grid-cols-2 gap-3">
                      {section.modules.map((module, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-slate-800 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-700 transition cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 cursor-pointer"
                          />
                          <label className="text-gray-700 dark:text-gray-300 cursor-pointer flex-1">
                            {module}
                          </label>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-gray-50 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Frequently Asked Questions</h2>
          
          <div className="max-w-3xl space-y-4">
            {roadmap.faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition flex items-center justify-between cursor-pointer text-left"
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={20} className="text-gray-600 dark:text-gray-400" />
                  </motion.div>
                </button>

                {expandedFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 py-4 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900"
                  >
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-12 bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-700">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">Need Help?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              Join our community of traders, ask questions, and share your progress with others on the same learning journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 dark:bg-slate-800 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700 transition"
              >
                <MessageSquare size={18} />
                Ask Questions (Coming Soon)
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Zap size={18} />
                Get Resources
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
