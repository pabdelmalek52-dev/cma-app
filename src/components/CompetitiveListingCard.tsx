import React from 'react';
import { motion } from 'framer-motion';
import { CompetitiveListing } from '../types/competitive';

interface CompetitiveListingCardProps {
  listing: CompetitiveListing;
  onToggleMonitoring: (id: string) => void;
}

const CompetitiveListingCard: React.FC<CompetitiveListingCardProps> = ({
  listing,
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getPositionColor = (position: string) => {
    switch (position) {
      case 'overpriced': return 'text-danger-red bg-danger-red/10';
      case 'competitive': return 'text-primary-blue bg-primary-blue/10';
      case 'underpriced': return 'text-success-green bg-success-green/10';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPositionLabel = (position: string) => {
    switch (position) {
      case 'overpriced': return 'Overpriced';
      case 'competitive': return 'Competitive';
      case 'underpriced': return 'Underpriced';
      default: return 'Unknown';
    }
  };

  const getVelocityColor = (velocity: string) => {
    switch (velocity) {
      case 'fast': return 'text-success-green';
      case 'normal': return 'text-primary-blue';
      case 'slow': return 'text-warning-amber';
      default: return 'text-gray-600';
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

  const handleMonitorClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleMonitoring(listing.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="relative bg-white rounded-lg border-2 border-gray-200 shadow-card hover:shadow-card-hover transition-all duration-200"
    >
      {/* Position indicator */}
      <div className="absolute top-3 right-3 z-10">
        <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getPositionColor(listing.pricePosition)}`}>
          {getPositionLabel(listing.pricePosition)}
        </div>
      </div>

      {/* Monitoring indicator */}
      {listing.isMonitored && (
        <div className="absolute top-3 left-3 z-10">
          <div className="w-6 h-6 bg-primary-blue rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      )}

      <div className="p-4 pt-12">
        {/* Address */}
        <h3 className="font-semibold text-gray-900 mb-2 text-sm">
          {listing.address}
        </h3>

        {/* Price and changes */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-xl font-bold text-primary-blue">
              {formatPrice(listing.listPrice)}
            </div>
            {listing.lastPriceChange && (
              <div className={`text-xs px-2 py-1 rounded font-medium ${
                listing.lastPriceChange.changeType === 'decrease' 
                  ? 'bg-success-green/10 text-success-green' 
                  : 'bg-danger-red/10 text-danger-red'
              }`}>
                {listing.lastPriceChange.changeType === 'decrease' ? '↓' : '↑'}
                {formatPrice(Math.abs(listing.lastPriceChange.changeAmount))}
              </div>
            )}
          </div>
          
          <div className="text-sm text-gray-600">
            Listed {formatDate(listing.listDate)} • {listing.distance} mi away
          </div>

          {/* Price difference from subject */}
          <div className={`text-sm font-medium ${
            listing.priceDifference > 0 ? 'text-danger-red' : 'text-success-green'
          }`}>
            {listing.priceDifference > 0 ? '+' : ''}{formatPrice(listing.priceDifference)} 
            ({listing.priceDifferencePercentage > 0 ? '+' : ''}{listing.priceDifferencePercentage.toFixed(1)}%)
          </div>
        </div>

        {/* Property details grid */}
        <div className="grid grid-cols-3 gap-2 mb-3 text-sm">
          <div className="bg-gray-50 rounded p-2 text-center">
            <div className="font-semibold text-gray-900">{listing.bedrooms}</div>
            <div className="text-gray-600 text-xs">Beds</div>
          </div>
          <div className="bg-gray-50 rounded p-2 text-center">
            <div className="font-semibold text-gray-900">{listing.bathrooms}</div>
            <div className="text-gray-600 text-xs">Baths</div>
          </div>
          <div className="bg-gray-50 rounded p-2 text-center">
            <div className="font-semibold text-gray-900">{listing.squareFootage.toLocaleString()}</div>
            <div className="text-gray-600 text-xs">Sq Ft</div>
          </div>
        </div>

        {/* Market velocity and DOM */}
        <div className="flex items-center justify-between mb-3 text-sm">
          <div className="flex items-center gap-1">
            <span>{getVelocityIcon(listing.marketVelocity)}</span>
            <span className={`font-medium ${getVelocityColor(listing.marketVelocity)}`}>
              {listing.marketVelocity.charAt(0).toUpperCase() + listing.marketVelocity.slice(1)}
            </span>
          </div>
          <div className="text-gray-600">
            {listing.daysOnMarket} days on market
          </div>
        </div>

        {/* Recent changes */}
        {listing.lastPriceChange && (
          <div className="mb-3 text-xs text-gray-600 bg-gray-50 rounded p-2">
            Price {listing.lastPriceChange.changeType === 'decrease' ? 'reduced' : 'increased'} on{' '}
            {formatDate(listing.lastPriceChange.date)}
          </div>
        )}

        {/* Amenities */}
        {listing.amenities.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {listing.amenities.slice(0, 2).map((amenity, index) => (
                <span
                  key={index}
                  className="text-xs bg-primary-blue/10 text-primary-blue px-2 py-1 rounded"
                >
                  {amenity}
                </span>
              ))}
              {listing.amenities.length > 2 && (
                <span className="text-xs text-gray-500">
                  +{listing.amenities.length - 2} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleMlsClick}
            className="flex-1 text-center py-2 text-sm text-primary-blue hover:text-primary-blue/80 font-medium transition-colors duration-200 border border-primary-blue/20 rounded hover:border-primary-blue/40"
          >
            View MLS →
          </button>
          <button
            onClick={handleMonitorClick}
            className={`px-3 py-2 text-sm font-medium rounded transition-colors duration-200 ${
              listing.isMonitored
                ? 'bg-primary-blue text-white hover:bg-primary-blue/90'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title={listing.isMonitored ? 'Stop monitoring' : 'Monitor this listing'}
          >
            {listing.isMonitored ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CompetitiveListingCard;