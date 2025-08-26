import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CompetitiveListing } from '../types/competitive';
import MonitoringDropdown from './MonitoringDropdown';

interface SidePanelPropertyCardProps {
  listing: CompetitiveListing;
  onToggleMonitoring: (id: string) => void;
  onUpdateMonitoringOptions: (id: string, options: {
    priceChanges: boolean;
    statusChanges: boolean;
    daysOnMarketMilestones: boolean;
  }) => void;
}

const SidePanelPropertyCard: React.FC<SidePanelPropertyCardProps> = ({
  listing,
  onToggleMonitoring,
  onUpdateMonitoringOptions
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };


  const getPositionDot = (position: string) => {
    switch (position) {
      case 'overpriced': return 'bg-red-500';
      case 'competitive': return 'bg-blue-500';
      case 'underpriced': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  const getVelocityIcon = (velocity: string) => {
    switch (velocity) {
      case 'fast': return '🔥';
      case 'normal': return '📊';
      case 'slow': return '🐌';
      default: return '📊';
    }
  };

  const handleMlsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(listing.mlsUrl, '_blank');
  };


  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200" style={{ position: 'relative', overflow: 'visible' }}>
      {/* Compact Header - Always Visible */}
      <div 
        className="p-3 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between mb-2">
          {/* Address and Price */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2 h-2 rounded-full ${getPositionDot(listing.pricePosition)}`}></div>
              <h3 className="text-sm font-medium text-gray-900 truncate">
                {listing.address.split(' ').slice(0, 3).join(' ')}
              </h3>
              {listing.isMonitored && (
                <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            <div className="text-lg font-bold text-gray-900">
              {formatPrice(listing.listPrice)}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="text-right ml-3">
            <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
              <span>{getVelocityIcon(listing.marketVelocity)}</span>
              <span>{listing.daysOnMarket}d</span>
            </div>
            <div className={`text-xs font-medium ${
              listing.priceDifference > 0 ? 'text-red-600' : 'text-green-600'
            }`}>
              {listing.priceDifference > 0 ? '+' : ''}{listing.priceDifferencePercentage.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Essential Details Row */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center gap-3">
            <span>{listing.bedrooms}bd</span>
            <span>{listing.bathrooms}ba</span>
            <span>{(listing.squareFootage / 1000).toFixed(1)}k sq ft</span>
          </div>
          <div className="flex items-center gap-1">
            <span>{listing.distance}mi</span>
            <svg className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Expandable Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-gray-100"
            style={{ overflow: 'visible' }}
          >
            <div className="p-3 space-y-3">
              {/* Price Change Info */}
              {listing.lastPriceChange && (
                <div className="bg-blue-50 rounded p-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700 font-medium">
                      Price {listing.lastPriceChange.changeType === 'decrease' ? 'reduced' : 'increased'}
                    </span>
                    <span className={`font-bold ${
                      listing.lastPriceChange.changeType === 'decrease' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {listing.lastPriceChange.changeType === 'decrease' ? '-' : '+'}
                      {formatPrice(Math.abs(listing.lastPriceChange.changeAmount))}
                    </span>
                  </div>
                  <div className="text-blue-600 mt-1">
                    {formatDate(listing.lastPriceChange.date)} • Was {formatPrice(listing.lastPriceChange.previousPrice)}
                  </div>
                </div>
              )}

              {/* Property Details Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="space-y-1">
                  <div className="text-gray-600">Listed</div>
                  <div className="font-medium">{formatDate(listing.listDate)}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-gray-600">Lot Size</div>
                  <div className="font-medium">{listing.lotSize} acres</div>
                </div>
                <div className="space-y-1">
                  <div className="text-gray-600">Year Built</div>
                  <div className="font-medium">{listing.yearBuilt}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-gray-600">Price vs Market</div>
                  <div className="font-medium">{listing.pricePosition}</div>
                </div>
              </div>

              {/* Amenities */}
              {listing.amenities.length > 0 && (
                <div>
                  <div className="text-xs text-gray-600 mb-1">Features</div>
                  <div className="flex flex-wrap gap-1">
                    {listing.amenities.slice(0, 4).map((amenity, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                      >
                        {amenity}
                      </span>
                    ))}
                    {listing.amenities.length > 4 && (
                      <span className="text-xs text-gray-500">
                        +{listing.amenities.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 pt-1">
                <button
                  onClick={handleMlsClick}
                  className="flex-1 py-2 text-xs font-medium text-blue-600 hover:text-blue-700 border border-blue-200 rounded hover:border-blue-300 transition-colors duration-200"
                >
                  View MLS
                </button>
                <MonitoringDropdown
                  isMonitored={listing.isMonitored}
                  monitoringOptions={listing.monitoringOptions}
                  onToggleMonitoring={onToggleMonitoring}
                  onUpdateMonitoringOptions={onUpdateMonitoringOptions}
                  listingId={listing.id}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SidePanelPropertyCard;