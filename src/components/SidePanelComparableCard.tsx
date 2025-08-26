import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComparableProperty } from '../types/comparables';

interface SidePanelComparableCardProps {
  property: ComparableProperty;
  onToggleSelection: (id: string) => void;
}

const SidePanelComparableCard: React.FC<SidePanelComparableCardProps> = ({
  property,
  onToggleSelection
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
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatPricePerSqft = (salePrice: number, sqft: number) => {
    return Math.round(salePrice / sqft);
  };

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 85) return 'text-green-600';
    if (similarity >= 70) return 'text-blue-600';
    if (similarity >= 60) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const handleMlsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(property.mlsUrl, '_blank');
  };

  const handleSelectionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleSelection(property.id);
  };

  return (
    <div className={`border rounded-lg shadow-sm hover:shadow-md transition-all duration-200 ${
      property.selected 
        ? 'bg-primary-blue/5 border-primary-blue/30' 
        : 'bg-white border-gray-200'
    }`}>
      {/* Compact Header - Always Visible */}
      <div 
        className="p-3 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between mb-2">
          {/* Address and Price */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2 h-2 rounded-full ${getSimilarityColor(property.similarity)} bg-current`}></div>
              <h3 className="text-sm font-medium text-gray-900 truncate">
                {property.address.split(' ').slice(0, 3).join(' ')}
              </h3>
              {property.selected && (
                <div className="w-4 h-4 bg-primary-blue rounded-full flex items-center justify-center">
                  <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            <div className="text-lg font-bold text-gray-900">
              {formatPrice(property.salePrice)}
            </div>
          </div>

          {/* Quick Stats and Selection Button */}
          <div className="text-right ml-3 flex items-start gap-2">
            <div className="text-right">
              <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                <span>{property.similarity}%</span>
                <span className="text-gray-400">match</span>
              </div>
              <div className="text-xs font-medium text-gray-700">
                ${formatPricePerSqft(property.salePrice, property.squareFootage)}/sqft
              </div>
            </div>
            {/* Quick Selection Button */}
            <button
              onClick={handleSelectionClick}
              className={`w-6 h-6 rounded transition-colors duration-200 flex items-center justify-center ${
                property.selected
                  ? 'bg-primary-blue text-white hover:bg-primary-blue/90'
                  : 'bg-gray-100 text-gray-500 hover:bg-primary-blue/10 hover:text-primary-blue border border-primary-blue/20'
              }`}
              title={property.selected ? 'Remove from valuation' : 'Use for valuation'}
            >
              {property.selected ? (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Essential Details Row */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center gap-3">
            <span>{property.bedrooms}bd</span>
            <span>{property.bathrooms}ba</span>
            <span>{(property.squareFootage / 1000).toFixed(1)}k sq ft</span>
          </div>
          <div className="flex items-center gap-1">
            <span>{property.distance}mi</span>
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
            className="overflow-hidden border-t border-gray-100"
          >
            <div className="p-3 space-y-3">
              {/* Sale Details */}
              <div className="bg-green-50 rounded p-2 text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-green-700 font-medium">
                    Sold {formatDate(property.saleDate)}
                  </span>
                  <span className="font-bold text-green-700">
                    {property.daysOnMarket} days
                  </span>
                </div>
                <div className="text-green-600">
                  {formatPrice(property.salePrice)} • ${formatPricePerSqft(property.salePrice, property.squareFootage)}/sqft
                </div>
              </div>

              {/* Property Details Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="space-y-1">
                  <div className="text-gray-600">Year Built</div>
                  <div className="font-medium">{property.yearBuilt}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-gray-600">Lot Size</div>
                  <div className="font-medium">{property.lotSize} acres</div>
                </div>
                <div className="space-y-1">
                  <div className="text-gray-600">Similarity</div>
                  <div className={`font-medium ${getSimilarityColor(property.similarity)}`}>
                    {property.similarity}% match
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-gray-600">Distance</div>
                  <div className="font-medium">{property.distance} miles</div>
                </div>
              </div>

              {/* Amenities */}
              {property.amenities.length > 0 && (
                <div>
                  <div className="text-xs text-gray-600 mb-1">Features</div>
                  <div className="flex flex-wrap gap-1">
                    {property.amenities.slice(0, 4).map((amenity, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                      >
                        {amenity}
                      </span>
                    ))}
                    {property.amenities.length > 4 && (
                      <span className="text-xs text-gray-500">
                        +{property.amenities.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-1">
                <button
                  onClick={handleMlsClick}
                  className="w-full py-2 text-xs font-medium text-blue-600 hover:text-blue-700 border border-blue-200 rounded hover:border-blue-300 transition-colors duration-200"
                >
                  View MLS
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SidePanelComparableCard;