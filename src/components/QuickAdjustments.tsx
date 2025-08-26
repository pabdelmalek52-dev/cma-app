import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ValuationData {
  basePrice: number;
  finalPrice: number;
  confidence: {
    low: number;
    high: number;
  };
  adjustments: Array<{
    factor: string;
    amount: number;
    percentage: number;
  }>;
}

interface QuickAdjustmentsProps {
  valuationData: ValuationData;
  onAdjustmentChange: (adjustments: Record<string, number>) => void;
  propertyData?: {
    address: string;
    type?: string;
    sqft?: number;
    waterfront?: boolean;
  };
}

const QuickAdjustments: React.FC<QuickAdjustmentsProps> = ({ 
  valuationData, 
  onAdjustmentChange,
  propertyData
}) => {
  const [adjustments, setAdjustments] = useState({
    waterfront: 0,
    condition: 0,
    market: 0,
    season: 0
  });

  const handleSliderChange = (key: string, value: number) => {
    const newAdjustments = { ...adjustments, [key]: value };
    setAdjustments(newAdjustments);
    onAdjustmentChange(newAdjustments);
  };

  const handlePresetChange = (key: string, value: string) => {
    let adjustmentValue = 0;
    
    switch (key) {
      case 'condition':
        adjustmentValue = value === 'excellent' ? 25000 : value === 'good' ? 0 : -30000;
        break;
      case 'market':
        adjustmentValue = value === 'hot' ? 40000 : value === 'balanced' ? 0 : -25000;
        break;
      case 'season':
        adjustmentValue = value === 'peak' ? 20000 : value === 'shoulder' ? 0 : -15000;
        break;
    }
    
    handleSliderChange(key, adjustmentValue);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.3 }}
      className="card p-6"
    >
      <div className="text-center mb-6">
        <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
          Fine-tune Your Valuation
        </h3>
        <p className="text-gray-600">
          Adjust key factors to see real-time price impacts
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Waterfront Proximity */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Waterfront Proximity
            </label>
            <input
              type="range"
              min="-50000"
              max="100000"
              step="5000"
              value={adjustments.waterfront}
              onChange={(e) => handleSliderChange('waterfront', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Distant</span>
              <span className="font-medium text-primary-blue">
                {adjustments.waterfront >= 0 ? '+' : ''}{formatPrice(adjustments.waterfront)}
              </span>
              <span>Oceanfront</span>
            </div>
          </div>

          {/* Property Condition */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Property Condition
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['excellent', 'good', 'fair'].map((condition) => (
                <button
                  key={condition}
                  onClick={() => handlePresetChange('condition', condition)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    (condition === 'excellent' && adjustments.condition > 20000) ||
                    (condition === 'good' && adjustments.condition === 0) ||
                    (condition === 'fair' && adjustments.condition < 0)
                      ? 'bg-primary-blue text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {condition.charAt(0).toUpperCase() + condition.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Market Temperature */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Market Temperature
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['hot', 'balanced', 'cool'].map((market) => (
                <button
                  key={market}
                  onClick={() => handlePresetChange('market', market)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    (market === 'hot' && adjustments.market > 30000) ||
                    (market === 'balanced' && adjustments.market === 0) ||
                    (market === 'cool' && adjustments.market < 0)
                      ? 'bg-primary-teal text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {market.charAt(0).toUpperCase() + market.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Season */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Season
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['peak', 'shoulder', 'off'].map((season) => (
                <button
                  key={season}
                  onClick={() => handlePresetChange('season', season)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    (season === 'peak' && adjustments.season > 15000) ||
                    (season === 'shoulder' && adjustments.season === 0) ||
                    (season === 'off' && adjustments.season < 0)
                      ? 'bg-accent-coral text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {season.charAt(0).toUpperCase() + season.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary-blue mb-2">
            {formatPrice(valuationData.finalPrice)}
          </div>
          <div className="text-gray-600">
            Updated Valuation
          </div>
          <div className="mt-4">
            <button 
              onClick={() => {
                if (propertyData) {
                  const reportContent = `
PROPERTY VALUATION REPORT (UPDATED)
Generated: ${new Date().toLocaleDateString()}

Property Address: ${propertyData.address}
Property Type: ${propertyData.type}
Square Footage: ${propertyData.sqft?.toLocaleString()} sq ft
Waterfront: ${propertyData.waterfront ? 'Yes' : 'No'}

UPDATED VALUATION SUMMARY
Estimated Market Value: ${formatPrice(valuationData.finalPrice)}
Confidence Range: ${formatPrice(valuationData.confidence.low)} - ${formatPrice(valuationData.confidence.high)}

KEY ADJUSTMENTS
${valuationData.adjustments.map(adj => 
  `${adj.factor}: ${adj.amount >= 0 ? '+' : ''}${formatPrice(adj.amount)} (${adj.percentage.toFixed(1)}%)`
).join('\n')}

Generated with Market IQ - AI-powered property valuations
                  `.trim();

                  const blob = new Blob([reportContent], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `market-iq-updated-report-${propertyData.address.replace(/[^a-zA-Z0-9]/g, '-')}.txt`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }
              }}
              className="btn-primary"
            >
              Generate Updated Report →
            </button>
          </div>
        </div>
      </div>

    </motion.div>
  );
};

export default QuickAdjustments;