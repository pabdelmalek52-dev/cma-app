import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CompetitiveAnalysis } from '../types/competitive';
import CompetitiveListingCard from './CompetitiveListingCard';
import MarketSummaryCard from './MarketSummaryCard';

interface CompetitiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  competitiveAnalysis: CompetitiveAnalysis;
  onToggleMonitoring: (id: string) => void;
}

const CompetitiveModal: React.FC<CompetitiveModalProps> = ({
  isOpen,
  onClose,
  competitiveAnalysis,
  onToggleMonitoring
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
      case 'price_higher': return 'text-success-green bg-success-green/10 border-success-green/20';
      case 'price_competitively': return 'text-primary-blue bg-primary-blue/10 border-primary-blue/20';
      case 'price_lower': return 'text-warning-amber bg-warning-amber/10 border-warning-amber/20';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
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
      case 'price_higher': return 'Price Above Market';
      case 'price_competitively': return 'Price Competitively';
      case 'price_lower': return 'Price Below Market';
      default: return 'Market Analysis';
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const monitoredCount = competitiveAnalysis.competitiveListings.filter(l => l.isMonitored).length;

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
            {/* Minimal Header - Fixed */}
            <div className="flex-shrink-0 bg-gradient-to-r from-primary-blue to-primary-teal text-white p-4 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold">Active Competition</h2>
                  <span className="text-white/80 text-sm">
                    {competitiveAnalysis.marketSummary.totalActive} properties
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Market Summary Card - Dismissible */}
              <MarketSummaryCard 
                competitiveAnalysis={competitiveAnalysis}
                monitoredCount={monitoredCount}
                formatPrice={formatPrice}
              />

              {/* Positioning Insight Banner */}
              <div className="mx-4 mb-4">
                <div className={`rounded-lg p-3 border ${getRecommendationColor(competitiveAnalysis.positioningInsight.recommendation)}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{getRecommendationIcon(competitiveAnalysis.positioningInsight.recommendation)}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-sm">
                          {getRecommendationTitle(competitiveAnalysis.positioningInsight.recommendation)}
                        </h3>
                        <div className="text-xs font-medium">
                          {formatPrice(competitiveAnalysis.positioningInsight.suggestedRange.low)} - {formatPrice(competitiveAnalysis.positioningInsight.suggestedRange.high)}
                        </div>
                      </div>
                      <p className="text-xs">
                        {competitiveAnalysis.positioningInsight.reasoning}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inline Controls */}
              <div className="flex items-center justify-between px-4 pb-3 text-sm border-b border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="text-gray-600">
                    {competitiveAnalysis.competitiveListings.length} properties within ±20%
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded bg-danger-red"></div>
                      {competitiveAnalysis.marketSummary.overpriced} over
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded bg-primary-blue"></div>
                      {competitiveAnalysis.marketSummary.competitive} fair
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded bg-success-green"></div>
                      {competitiveAnalysis.marketSummary.underpriced} under
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const allUnmonitored = competitiveAnalysis.competitiveListings.every(l => !l.isMonitored);
                    competitiveAnalysis.competitiveListings.forEach(listing => {
                      if (allUnmonitored || listing.isMonitored) {
                        onToggleMonitoring(listing.id);
                      }
                    });
                  }}
                  className="font-medium text-primary-blue hover:text-primary-blue/80"
                >
                  {monitoredCount === 0 ? 'Monitor All' : 'Unmonitor All'}
                </button>
              </div>

              {/* Listings */}
              <div className="p-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {competitiveAnalysis.competitiveListings.map((listing) => (
                    <CompetitiveListingCard
                      key={listing.id}
                      listing={listing}
                      onToggleMonitoring={onToggleMonitoring}
                    />
                  ))}
                </div>
              </div>

              {/* Footer note */}
              <div className="bg-gray-50 p-4 text-center text-sm text-gray-600">
                💡 Active listings help inform pricing strategy but don't directly impact valuation
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CompetitiveModal;