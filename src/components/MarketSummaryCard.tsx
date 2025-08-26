import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CompetitiveAnalysis } from '../types/competitive';

interface MarketSummaryCardProps {
  competitiveAnalysis: CompetitiveAnalysis;
  monitoredCount: number;
  formatPrice: (price: number) => string;
}

const MarketSummaryCard: React.FC<MarketSummaryCardProps> = ({
  competitiveAnalysis,
  monitoredCount,
  formatPrice
}) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <div className="mx-4 mt-4 mb-2">
        <button
          onClick={() => setIsVisible(true)}
          className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors duration-200"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Show Market Summary</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        className="mx-4 mt-4 mb-4"
      >
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200 p-4 relative">
          {/* Dismiss button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-3 right-3 w-6 h-6 rounded-full hover:bg-white/50 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <h3 className="text-sm font-semibold text-gray-900 mb-3">Market Overview</h3>
          
          {/* Market Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-white rounded p-3">
              <div className="text-lg font-bold text-gray-900">
                {competitiveAnalysis.marketSummary.totalActive}
              </div>
              <div className="text-xs text-gray-600">Active Listings</div>
            </div>
            <div className="bg-white rounded p-3">
              <div className="text-lg font-bold text-gray-900">
                {competitiveAnalysis.marketSummary.averageDaysOnMarket}
              </div>
              <div className="text-xs text-gray-600">Avg DOM</div>
            </div>
            <div className="bg-white rounded p-3">
              <div className="text-lg font-bold text-gray-900">
                {competitiveAnalysis.marketSummary.recentPriceChanges}
              </div>
              <div className="text-xs text-gray-600">Price Changes</div>
            </div>
            <div className="bg-white rounded p-3">
              <div className="text-lg font-bold text-primary-blue">
                {monitoredCount}
              </div>
              <div className="text-xs text-gray-600">Monitored</div>
            </div>
          </div>

          {/* Price Range */}
          <div className="mt-3 text-center">
            <div className="text-xs text-gray-600 mb-1">Price Range</div>
            <div className="text-sm font-medium text-gray-900">
              {formatPrice(competitiveAnalysis.marketSummary.priceRange.low)} - {formatPrice(competitiveAnalysis.marketSummary.priceRange.high)}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MarketSummaryCard;