import React from 'react';
import { motion } from 'framer-motion';
import { ComparableProperty } from '../types/comparables';

interface ComparablePropertyCardProps {
  property: ComparableProperty;
  onToggleSelection: (id: string) => void;
  isSelectable?: boolean;
}

const ComparablePropertyCard: React.FC<ComparablePropertyCardProps> = ({
  property,
  onToggleSelection,
  isSelectable = true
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

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 90) return 'text-success-green bg-success-green/10';
    if (similarity >= 80) return 'text-primary-blue bg-primary-blue/10';
    if (similarity >= 70) return 'text-warning-amber bg-warning-amber/10';
    return 'text-gray-600 bg-gray-100';
  };

  const handleCardClick = () => {
    if (isSelectable) {
      onToggleSelection(property.id);
    }
  };

  const handleMlsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(property.mlsUrl, '_blank');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={`
        relative bg-white rounded-lg border-2 transition-all duration-200 
        ${isSelectable ? 'cursor-pointer hover:shadow-card-hover' : ''}
        ${property.selected 
          ? 'border-primary-blue shadow-primary' 
          : 'border-gray-200 shadow-card hover:border-gray-300'
        }
      `}
      onClick={handleCardClick}
    >
      {/* Selection indicator */}
      {isSelectable && (
        <div className="absolute top-3 left-3 z-10">
          <div
            className={`
              w-5 h-5 rounded border-2 flex items-center justify-center transition-colors duration-200
              ${property.selected 
                ? 'bg-primary-blue border-primary-blue' 
                : 'bg-white border-gray-300 hover:border-primary-blue'
              }
            `}
          >
            {property.selected && (
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
        </div>
      )}

      {/* Similarity score */}
      <div className="absolute top-3 right-3 z-10">
        <div className={`
          px-2 py-1 rounded-full text-xs font-semibold
          ${getSimilarityColor(property.similarity)}
        `}>
          {property.similarity}% match
        </div>
      </div>

      <div className="p-4 pt-10">
        {/* Address */}
        <h3 className="font-semibold text-gray-900 mb-2 text-sm">
          {property.address}
        </h3>

        {/* Price and sale info */}
        <div className="mb-3">
          <div className="text-xl font-bold text-primary-blue mb-1">
            {formatPrice(property.salePrice)}
          </div>
          <div className="text-sm text-gray-600">
            Sold {formatDate(property.saleDate)} • {property.distance} mi away
          </div>
        </div>

        {/* Property details grid */}
        <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
          <div className="bg-gray-50 rounded p-2 text-center">
            <div className="font-semibold text-gray-900">{property.bedrooms}</div>
            <div className="text-gray-600 text-xs">Beds</div>
          </div>
          <div className="bg-gray-50 rounded p-2 text-center">
            <div className="font-semibold text-gray-900">{property.bathrooms}</div>
            <div className="text-gray-600 text-xs">Baths</div>
          </div>
          <div className="bg-gray-50 rounded p-2 text-center">
            <div className="font-semibold text-gray-900">{property.squareFootage.toLocaleString()}</div>
            <div className="text-gray-600 text-xs">Sq Ft</div>
          </div>
          <div className="bg-gray-50 rounded p-2 text-center">
            <div className="font-semibold text-gray-900">{property.daysOnMarket}</div>
            <div className="text-gray-600 text-xs">Days</div>
          </div>
        </div>

        {/* Amenities */}
        {property.amenities.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {property.amenities.slice(0, 3).map((amenity, index) => (
                <span
                  key={index}
                  className="text-xs bg-primary-blue/10 text-primary-blue px-2 py-1 rounded"
                >
                  {amenity}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{property.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* MLS link */}
        <button
          onClick={handleMlsClick}
          className="w-full text-center py-2 text-sm text-primary-blue hover:text-primary-blue/80 font-medium transition-colors duration-200"
        >
          View MLS Details →
        </button>
      </div>
    </motion.div>
  );
};

export default ComparablePropertyCard;