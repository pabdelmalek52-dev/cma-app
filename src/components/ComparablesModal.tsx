import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComparableProperty } from '../types/comparables';
import ComparablePropertyCard from './ComparablePropertyCard';

interface ComparablesModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparables: ComparableProperty[];
  onComparablesChange: (updatedComparables: ComparableProperty[]) => void;
  currentValuation: number;
}

const ComparablesModal: React.FC<ComparablesModalProps> = ({
  isOpen,
  onClose,
  comparables,
  onComparablesChange,
  currentValuation
}) => {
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

  const averagePrice = selectedCount > 0 
    ? selectedComparables.reduce((sum, comp) => sum + comp.salePrice, 0) / selectedCount 
    : 0;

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
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={handleBackdropClick}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header with live price update */}
            <div className="flex-shrink-0 bg-gradient-to-r from-primary-blue to-primary-teal text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Select Comparables</h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Live price update */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold mb-1">
                    {formatPrice(currentValuation)}
                  </div>
                  <div className="text-white/80 text-sm">
                    Current Valuation • {selectedCount} comparables selected
                  </div>
                </div>
                {selectedCount > 0 && (
                  <div className="text-right">
                    <div className="text-lg font-semibold">
                      {formatPrice(averagePrice)}
                    </div>
                    <div className="text-white/80 text-sm">
                      Avg Comparable
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex-shrink-0 border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      const updatedComparables = comparables.map(comp => ({ 
                        ...comp, 
                        selected: comp.similarity >= 85 
                      }));
                      onComparablesChange(updatedComparables);
                    }}
                    className="text-sm font-medium text-primary-blue hover:text-primary-blue/80"
                  >
                    Select Recommended
                  </button>
                  <button
                    onClick={() => {
                      const updatedComparables = comparables.map(comp => ({ 
                        ...comp, 
                        selected: false 
                      }));
                      onComparablesChange(updatedComparables);
                    }}
                    className="text-sm font-medium text-gray-600 hover:text-gray-800"
                  >
                    Clear All
                  </button>
                </div>
                <div className="text-sm text-gray-600">
                  {comparables.length} properties • Select 3-5 for best accuracy
                </div>
              </div>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 pb-safe">
                {comparables.map((comparable) => (
                  <div key={comparable.id} className="transform scale-90 origin-top">
                    <ComparablePropertyCard
                      property={comparable}
                      onToggleSelection={handleToggleSelection}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Footer with selection summary */}
            {selectedCount > 0 && (
              <div className="flex-shrink-0 bg-primary-blue/5 border-t border-primary-blue/20 p-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-lg font-semibold text-primary-blue">
                      {selectedCount}
                    </div>
                    <div className="text-sm text-gray-600">Selected</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-primary-blue">
                      {formatPrice(averagePrice)}
                    </div>
                    <div className="text-sm text-gray-600">Avg Price</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-primary-blue">
                      {Math.round(selectedComparables.reduce((sum, comp) => sum + comp.daysOnMarket, 0) / selectedCount)}
                    </div>
                    <div className="text-sm text-gray-600">Avg Days</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-primary-blue">
                      {Math.round(selectedComparables.reduce((sum, comp) => sum + comp.similarity, 0) / selectedCount)}%
                    </div>
                    <div className="text-sm text-gray-600">Avg Match</div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ComparablesModal;