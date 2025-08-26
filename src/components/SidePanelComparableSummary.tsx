import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComparativeAnalysis } from '../types/comparables';

interface SidePanelComparableSummaryProps {
  comparativeAnalysis: ComparativeAnalysis;
  selectedCount: number;
  priceImpact: number; // Price difference from selections
  formatPrice: (price: number) => string;
}

const SidePanelComparableSummary: React.FC<SidePanelComparableSummaryProps> = ({
  comparativeAnalysis,
  selectedCount,
  priceImpact,
  formatPrice
}) => {
  const [isVisible, setIsVisible] = useState(true);

  const selectedProperties = comparativeAnalysis.comparableProperties.filter(p => p.selected);
  const averageDaysOnMarket = selectedProperties.length > 0 
    ? Math.round(selectedProperties.reduce((sum, p) => sum + p.daysOnMarket, 0) / selectedProperties.length)
    : 0;
  
  const averageSimilarity = selectedProperties.length > 0
    ? Math.round(selectedProperties.reduce((sum, p) => sum + p.similarity, 0) / selectedProperties.length)
    : 0;

  const averagePricePerSqft = selectedProperties.length > 0
    ? Math.round(selectedProperties.reduce((sum, p) => sum + (p.salePrice / p.squareFootage), 0) / selectedProperties.length)
    : 0;

  if (!isVisible) {
    return (
      <div className="mx-3 mt-3 mb-2">
        <button
          onClick={() => setIsVisible(true)}
          className="w-full text-left p-2 bg-gray-50 hover:bg-gray-100 rounded border border-gray-200 transition-colors duration-200"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600">Show Sales Summary</span>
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
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded border border-blue-200 p-3 relative">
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
            {/* Sales Metrics - Horizontal Layout */}
            <div>
              <h3 className="text-xs font-semibold text-gray-900 mb-2">Recent Sales</h3>
              <div className="grid grid-cols-4 gap-1 text-center">
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-gray-900">
                    {comparativeAnalysis.comparableProperties.length}
                  </div>
                  <div className="text-xs text-gray-600">Available</div>
                </div>
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-primary-blue">
                    {selectedCount}
                  </div>
                  <div className="text-xs text-gray-600">Selected</div>
                </div>
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-gray-900">
                    {averageDaysOnMarket}
                  </div>
                  <div className="text-xs text-gray-600">Avg DOM</div>
                </div>
                <div className="bg-white rounded p-1.5">
                  <div className="text-sm font-bold text-gray-900">
                    {averageSimilarity}%
                  </div>
                  <div className="text-xs text-gray-600">Similarity</div>
                </div>
              </div>
            </div>

            {/* Price Impact */}
            {selectedCount > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-gray-900 mb-2">Valuation Impact</h4>
                <div className="bg-white rounded p-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded ${
                        priceImpact > 0 ? 'bg-green-500' : priceImpact < 0 ? 'bg-red-500' : 'bg-gray-400'
                      }`}></div>
                      <span className="text-gray-600">Price Impact:</span>
                    </div>
                    <div className={`font-bold ${
                      priceImpact > 0 ? 'text-green-600' : priceImpact < 0 ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {priceImpact > 0 ? '+' : ''}{formatPrice(priceImpact)}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1 text-center">
                    ${averagePricePerSqft}/sqft average
                  </div>
                </div>
              </div>
            )}

            {/* Price Range */}
            <div className="text-center pt-1 border-t border-gray-200">
              <div className="text-xs text-gray-600 mb-1">Sale Price Range</div>
              <div className="text-xs font-medium text-gray-900">
                {formatPrice(comparativeAnalysis.priceRange.low)} - {formatPrice(comparativeAnalysis.priceRange.high)}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SidePanelComparableSummary;