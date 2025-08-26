import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CompetitiveAnalysis } from '../types/competitive';

interface SidePanelMarketSummaryProps {
  competitiveAnalysis: CompetitiveAnalysis;
  monitoredCount: number;
  formatPrice: (price: number) => string;
}

const SidePanelMarketSummary: React.FC<SidePanelMarketSummaryProps> = ({
  competitiveAnalysis,
  monitoredCount,
  formatPrice
}) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <div className="mx-3 mt-3 mb-2">
        <button
          onClick={() => setIsVisible(true)}
          className="w-full text-left p-2 bg-gray-50 hover:bg-gray-100 rounded border border-gray-200 transition-colors duration-200"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600">Show Market Summary</span>
            <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-3 mt-3 mb-3"
      >
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded border border-gray-200 p-3 relative">
          {/* Dismiss button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-2 right-2 w-5 h-5 rounded-full hover:bg-white/50 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="space-y-3">
            {/* Market Metrics - Horizontal Layout */}
            <div>
              <h3 className="text-xs font-semibold text-gray-900 mb-2">Market Overview</h3>
              <div className="grid grid-cols-4 gap-1 text-center">
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-gray-900">
                    {competitiveAnalysis.marketSummary.totalActive}
                  </div>
                  <div className="text-xs text-gray-600">Active</div>
                </div>
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-gray-900">
                    {competitiveAnalysis.marketSummary.averageDaysOnMarket}
                  </div>
                  <div className="text-xs text-gray-600">DOM</div>
                </div>
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-gray-900">
                    {competitiveAnalysis.marketSummary.recentPriceChanges}
                  </div>
                  <div className="text-xs text-gray-600">Changes</div>
                </div>
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-orange-600">
                    {monitoredCount}
                  </div>
                  <div className="text-xs text-gray-600">Watch</div>
                </div>
              </div>
            </div>

            {/* Price Positioning */}
            <div>
              <h4 className="text-xs font-semibold text-gray-900 mb-2">Price Distribution</h4>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded bg-red-500"></div>
                  <span className="font-medium text-red-600">
                    {competitiveAnalysis.marketSummary.overpriced}
                  </span>
                  <span className="text-gray-500">over</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded bg-blue-500"></div>
                  <span className="font-medium text-blue-600">
                    {competitiveAnalysis.marketSummary.competitive}
                  </span>
                  <span className="text-gray-500">fair</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded bg-green-500"></div>
                  <span className="font-medium text-green-600">
                    {competitiveAnalysis.marketSummary.underpriced}
                  </span>
                  <span className="text-gray-500">under</span>
                </div>
              </div>
            </div>

            {/* Price Range */}
            <div className="text-center pt-1 border-t border-gray-200">
              <div className="text-xs text-gray-600 mb-1">Price Range</div>
              <div className="text-xs font-medium text-gray-900">
                {formatPrice(competitiveAnalysis.marketSummary.priceRange.low)} - {formatPrice(competitiveAnalysis.marketSummary.priceRange.high)}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SidePanelMarketSummary;