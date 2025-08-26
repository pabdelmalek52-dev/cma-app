import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComparableProperty, ComparativeAnalysis } from '../types/comparables';
import SidePanelComparableCard from './SidePanelComparableCard';
import SidePanelComparableSummary from './SidePanelComparableSummary';

interface ComparablesSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  comparativeAnalysis: ComparativeAnalysis;
  onComparablesChange: (updatedComparables: ComparableProperty[]) => void;
  currentValuation: number;
}

const ComparablesSidePanel: React.FC<ComparablesSidePanelProps> = ({
  isOpen,
  onClose,
  comparativeAnalysis,
  onComparablesChange,
  currentValuation
}) => {
  const comparables = comparativeAnalysis.comparableProperties;
  const selectedComparables = comparables.filter(comp => comp.selected);
  const selectedCount = selectedComparables.length;
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Calculate price impact from baseline valuation
  const baselineValuation = comparativeAnalysis.averagePrice;
  const priceImpact = currentValuation - baselineValuation;

  const handleToggleSelection = (id: string) => {
    const updatedComparables = comparables.map(comp =>
      comp.id === id ? { ...comp, selected: !comp.selected } : comp
    );
    onComparablesChange(updatedComparables);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop - only shows on mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={handleBackdropClick}
          />
        )}
      </AnimatePresence>

      {/* Side Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-16 bottom-0 w-full sm:w-96 lg:w-[32rem] bg-white shadow-2xl z-50 flex flex-col border-l border-gray-200 rounded-l-xl"
          >
            {/* Minimal Header - Fixed */}
            <div className="flex-shrink-0 bg-gradient-to-r from-primary-blue to-primary-teal text-white p-3 rounded-tl-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold">Recent Sales</h2>
                  <span className="text-white/80 text-xs">
                    {selectedCount} selected
                  </span>
                  {priceImpact !== 0 && (
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
                      priceImpact > 0 ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'
                    }`}>
                      {priceImpact > 0 ? '+' : ''}{formatPrice(priceImpact)}
                    </span>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors duration-200"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Market Summary Card */}
              <SidePanelComparableSummary 
                comparativeAnalysis={comparativeAnalysis}
                selectedCount={selectedCount}
                priceImpact={priceImpact}
                formatPrice={formatPrice}
              />

              {/* Inline Controls */}
              <div className="px-3 pb-2 mb-3 border-b border-gray-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600 font-medium">
                    {comparables.length} Properties
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const updatedComparables = comparables.map(comp => ({ 
                          ...comp, 
                          selected: comp.similarity >= 85 
                        }));
                        onComparablesChange(updatedComparables);
                      }}
                      className="px-2 py-1 text-xs font-medium bg-primary-blue/10 text-primary-blue rounded hover:bg-primary-blue/20 transition-colors duration-200"
                    >
                      Select Best
                    </button>
                    <button
                      onClick={() => {
                        const updatedComparables = comparables.map(comp => ({ 
                          ...comp, 
                          selected: false 
                        }));
                        onComparablesChange(updatedComparables);
                      }}
                      className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors duration-200"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              </div>

              {/* Compact Property Cards */}
              <div className="px-3 pb-3">
                <div className="space-y-2">
                  {comparables.map((comparable) => (
                    <SidePanelComparableCard
                      key={comparable.id}
                      property={comparable}
                      onToggleSelection={handleToggleSelection}
                    />
                  ))}
                </div>
              </div>

              {/* Footer note */}
              <div className="bg-gray-50 p-3 text-center text-xs text-gray-600">
                💡 Recent sales help estimate current market value
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ComparablesSidePanel;