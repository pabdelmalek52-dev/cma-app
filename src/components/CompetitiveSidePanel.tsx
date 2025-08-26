import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CompetitiveAnalysis } from '../types/competitive';
import SidePanelPropertyCard from './SidePanelPropertyCard';
import SidePanelMarketSummary from './SidePanelMarketSummary';

interface CompetitiveSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  competitiveAnalysis: CompetitiveAnalysis;
  onToggleMonitoring: (id: string) => void;
  onUpdateMonitoringOptions: (id: string, options: {
    priceChanges: boolean;
    statusChanges: boolean;
    daysOnMarketMilestones: boolean;
  }) => void;
}

const CompetitiveSidePanel: React.FC<CompetitiveSidePanelProps> = ({
  isOpen,
  onClose,
  competitiveAnalysis,
  onToggleMonitoring,
  onUpdateMonitoringOptions
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'price_higher': return 'text-success-green bg-success-green/10';
      case 'price_competitively': return 'text-primary-blue bg-primary-blue/10';
      case 'price_lower': return 'text-warning-amber bg-warning-amber/10';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation) {
      case 'price_higher': return '📈';
      case 'price_competitively': return '🎯';
      case 'price_lower': return '📉';
      default: return '📊';
    }
  };

  const getRecommendationTitle = (recommendation: string) => {
    switch (recommendation) {
      case 'price_higher': return 'Price Higher';
      case 'price_competitively': return 'Price Competitive';
      case 'price_lower': return 'Price Lower';
      default: return 'Analysis';
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const monitoredCount = competitiveAnalysis.competitiveListings.filter(l => l.isMonitored).length;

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
                  <h2 className="text-sm font-bold">Competition</h2>
                  <span className="text-white/80 text-xs">
                    {competitiveAnalysis.marketSummary.totalActive}
                  </span>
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
            <div className="flex-1 overflow-y-auto" style={{ overflowX: 'visible' }}>
              {/* Market Summary Card - Dismissible (Compact for Side Panel) */}
              <SidePanelMarketSummary 
                competitiveAnalysis={competitiveAnalysis}
                monitoredCount={monitoredCount}
                formatPrice={formatPrice}
              />

              {/* Positioning Insight Banner - More Compact */}
              <div className="mx-3 mb-3">
                <div className={`rounded p-2 text-xs ${getRecommendationColor(competitiveAnalysis.positioningInsight.recommendation)}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{getRecommendationIcon(competitiveAnalysis.positioningInsight.recommendation)}</span>
                    <span className="font-semibold">
                      {getRecommendationTitle(competitiveAnalysis.positioningInsight.recommendation)}
                    </span>
                  </div>
                  <div className="text-xs opacity-90 mb-1">
                    {competitiveAnalysis.positioningInsight.reasoning}
                  </div>
                  <div className="text-xs font-medium">
                    {formatPrice(competitiveAnalysis.positioningInsight.suggestedRange.low)} - {formatPrice(competitiveAnalysis.positioningInsight.suggestedRange.high)}
                  </div>
                </div>
              </div>

              {/* Inline Controls - Simplified */}
              <div className="px-3 pb-2 mb-3 border-b border-gray-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600 font-medium">
                    {competitiveAnalysis.competitiveListings.length} Properties
                  </span>
                  <button
                    onClick={() => {
                      const allUnmonitored = competitiveAnalysis.competitiveListings.every(l => !l.isMonitored);
                      competitiveAnalysis.competitiveListings.forEach(listing => {
                        if (allUnmonitored || listing.isMonitored) {
                          onToggleMonitoring(listing.id);
                        }
                      });
                    }}
                    className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded hover:bg-orange-200 transition-colors duration-200"
                  >
                    {monitoredCount === 0 ? 'Watch All' : 'Clear All'}
                  </button>
                </div>
              </div>

              {/* Compact Property Cards */}
              <div className="px-3 pb-3" style={{ overflow: 'visible' }}>
                <div className="space-y-2" style={{ overflow: 'visible' }}>
                  {competitiveAnalysis.competitiveListings.map((listing) => (
                    <SidePanelPropertyCard
                      key={listing.id}
                      listing={listing}
                      onToggleMonitoring={onToggleMonitoring}
                      onUpdateMonitoringOptions={onUpdateMonitoringOptions}
                    />
                  ))}
                </div>
              </div>

              {/* Footer note */}
              <div className="bg-gray-50 p-3 text-center text-xs text-gray-600">
                💡 For strategy, not valuation
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CompetitiveSidePanel;