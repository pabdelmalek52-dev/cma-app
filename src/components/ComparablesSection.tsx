import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComparableProperty } from '../types/comparables';
import ComparablePropertyCard from './ComparablePropertyCard';

interface ComparablesSectionProps {
  comparables: ComparableProperty[];
  onComparablesChange: (updatedComparables: ComparableProperty[]) => void;
  isExpanded: boolean;
  onToggleExpansion: () => void;
}

const ComparablesSection: React.FC<ComparablesSectionProps> = ({
  comparables,
  onComparablesChange,
  isExpanded,
  onToggleExpansion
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

  return (
    <div className="mt-8">
      {/* Summary bar - always visible */}
      <motion.div
        className="card p-6 cursor-pointer hover:shadow-card-hover transition-shadow duration-200"
        onClick={onToggleExpansion}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-lg font-semibold text-gray-900">
              Comparable Properties
            </div>
            <div className="text-sm text-gray-600">
              {selectedCount} selected • Avg: {formatPrice(averagePrice)}
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Quick stats */}
            <div className="hidden sm:flex items-center gap-4 text-sm text-gray-600">
              <span>{comparables.length} available</span>
              <span>Within 1 mile</span>
            </div>
            
            {/* Expand/collapse button */}
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Selected comparables preview - when collapsed */}
        {!isExpanded && selectedCount > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedComparables.slice(0, 3).map((comp) => (
              <div
                key={comp.id}
                className="bg-primary-blue/10 text-primary-blue px-3 py-1 rounded-full text-sm"
              >
                {comp.address.split(' ')[0]} {comp.address.split(' ')[1]} • {formatPrice(comp.salePrice)}
              </div>
            ))}
            {selectedCount > 3 && (
              <div className="text-gray-500 px-3 py-1 text-sm">
                +{selectedCount - 3} more
              </div>
            )}
          </div>
        )}
      </motion.div>

      {/* Expanded comparables grid */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-6 space-y-4">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      const updatedComparables = comparables.map(comp => ({ 
                        ...comp, 
                        selected: comp.similarity >= 85 
                      }));
                      onComparablesChange(updatedComparables);
                    }}
                    className="text-sm text-primary-blue hover:text-primary-blue/80 font-medium"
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
                    className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                  >
                    Clear All
                  </button>
                </div>
                
                <div className="text-sm text-gray-600">
                  Select 3-5 properties for best accuracy
                </div>
              </div>

              {/* Comparables grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence>
                  {comparables.map((comparable) => (
                    <ComparablePropertyCard
                      key={comparable.id}
                      property={comparable}
                      onToggleSelection={handleToggleSelection}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Selection summary */}
              {selectedCount > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-primary-blue/5 border border-primary-blue/20 rounded-lg p-4"
                >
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
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ComparablesSection;