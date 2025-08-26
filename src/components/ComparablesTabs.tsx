import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComparableProperty } from '../types/comparables';
import ComparablePropertyCard from './ComparablePropertyCard';

interface PropertyData {
  address: string;
  type?: string;
  sqft?: number;
  waterfront?: boolean;
}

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

interface ComparablesTabsProps {
  propertyData: PropertyData;
  valuationData: ValuationData;
  comparables: ComparableProperty[];
  onComparablesChange: (updatedComparables: ComparableProperty[]) => void;
  onShowAdjustments: () => void;
}

const ComparablesTabs: React.FC<ComparablesTabsProps> = ({
  propertyData,
  valuationData,
  comparables,
  onComparablesChange,
  onShowAdjustments
}) => {
  const [activeTab, setActiveTab] = useState<'valuation' | 'comparables'>('valuation');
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

  const getMarketPosition = () => {
    const midPoint = (valuationData.confidence.low + valuationData.confidence.high) / 2;
    if (valuationData.finalPrice > midPoint * 1.02) return { label: 'Strong', color: 'text-success-green' };
    if (valuationData.finalPrice < midPoint * 0.98) return { label: 'Competitive', color: 'text-warning-amber' };
    return { label: 'Balanced', color: 'text-primary-blue' };
  };

  const marketPosition = getMarketPosition();

  const handleToggleSelection = (id: string) => {
    const updatedComparables = comparables.map(comp =>
      comp.id === id ? { ...comp, selected: !comp.selected } : comp
    );
    onComparablesChange(updatedComparables);
  };

  const handleGenerateReport = () => {
    const reportData = {
      property: propertyData,
      valuation: valuationData,
      marketPosition: marketPosition.label,
      timestamp: new Date().toLocaleDateString(),
    };

    const reportContent = `
PROPERTY VALUATION REPORT
Generated: ${reportData.timestamp}

Property Address: ${propertyData.address}
Property Type: ${propertyData.type}
Square Footage: ${propertyData.sqft?.toLocaleString()} sq ft
Waterfront: ${propertyData.waterfront ? 'Yes' : 'No'}

VALUATION SUMMARY
Estimated Market Value: ${formatPrice(valuationData.finalPrice)}
Confidence Range: ${formatPrice(valuationData.confidence.low)} - ${formatPrice(valuationData.confidence.high)}
Market Position: ${marketPosition.label}

KEY ADJUSTMENTS
${valuationData.adjustments.map(adj => 
  `${adj.factor}: ${adj.amount >= 0 ? '+' : ''}${formatPrice(adj.amount)} (${adj.percentage.toFixed(1)}%)`
).join('\n')}

Base Price: ${formatPrice(valuationData.basePrice)}
Total Adjustments: ${formatPrice(valuationData.finalPrice - valuationData.basePrice)}
Final Valuation: ${formatPrice(valuationData.finalPrice)}

Generated with Market IQ - AI-powered property valuations
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `market-iq-report-${propertyData.address.replace(/[^a-zA-Z0-9]/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('valuation')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
              activeTab === 'valuation'
                ? 'border-primary-blue text-primary-blue'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Valuation Results
          </button>
          <button
            onClick={() => setActiveTab('comparables')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 relative ${
              activeTab === 'comparables'
                ? 'border-primary-blue text-primary-blue'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Comparable Properties
            {selectedCount > 0 && (
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-blue text-white">
                {selectedCount}
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'valuation' && (
          <motion.div
            key="valuation"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">
                Smart Valuation Complete
              </h2>
              <p className="text-gray-600">
                {propertyData.address}
              </p>
            </div>

            {/* Main Valuation Card */}
            <div className="card p-8 text-center">
              <div className="mb-6">
                <div className="text-5xl font-display font-bold text-primary-blue mb-2">
                  {formatPrice(valuationData.finalPrice)}
                </div>
                <div className="text-gray-600 text-lg">
                  Estimated Market Value
                </div>
                {selectedCount > 0 && (
                  <div className="text-sm text-gray-500 mt-1">
                    Based on {selectedCount} selected comparable{selectedCount !== 1 ? 's' : ''}
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-700 mb-1">
                    {formatPrice(valuationData.confidence.low)}
                  </div>
                  <div className="text-gray-500 text-sm">Low Range</div>
                </div>
                
                <div className="text-center">
                  <div className={`text-2xl font-bold mb-1 ${marketPosition.color}`}>
                    {marketPosition.label}
                  </div>
                  <div className="text-gray-500 text-sm">Market Position</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-700 mb-1">
                    {formatPrice(valuationData.confidence.high)}
                  </div>
                  <div className="text-gray-500 text-sm">High Range</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setActiveTab('comparables')}
                  className="btn-secondary"
                >
                  View Comparables ({selectedCount} selected)
                </button>
                <button onClick={onShowAdjustments} className="btn-secondary">
                  Fine-tune Valuation
                </button>
                <button onClick={handleGenerateReport} className="btn-primary">
                  Generate Report →
                </button>
              </div>
            </div>

            {/* Property Details and Adjustments Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Property Type</span>
                    <span className="font-medium">{propertyData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Square Footage</span>
                    <span className="font-medium">{propertyData.sqft?.toLocaleString()} sq ft</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Waterfront</span>
                    <span className="font-medium text-primary-teal">
                      {propertyData.waterfront ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Adjustments</h3>
                <div className="space-y-3">
                  {valuationData.adjustments.map((adjustment, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-600">{adjustment.factor}</span>
                      <span className={`font-medium ${adjustment.amount >= 0 ? 'text-success-green' : 'text-danger-red'}`}>
                        {adjustment.amount >= 0 ? '+' : ''}{formatPrice(adjustment.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'comparables' && (
          <motion.div
            key="comparables"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Comparables Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  Comparable Properties
                </h2>
                <div className="text-sm text-gray-600">
                  Current Valuation: <span className="font-semibold text-primary-blue">{formatPrice(valuationData.finalPrice)}</span>
                </div>
              </div>
              
              {/* Controls */}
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
                  {selectedCount}/{comparables.length} selected • Select 3-5 for best accuracy
                </div>
              </div>
            </div>

            {/* Comparables Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-6">
              {comparables.map((comparable) => (
                <ComparablePropertyCard
                  key={comparable.id}
                  property={comparable}
                  onToggleSelection={handleToggleSelection}
                />
              ))}
            </div>

            {/* Selection Summary */}
            {selectedCount > 0 && (
              <div className="bg-primary-blue/5 border border-primary-blue/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-primary-blue mb-4">Selection Summary</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-semibold text-primary-blue">
                      {selectedCount}
                    </div>
                    <div className="text-sm text-gray-600">Selected</div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-primary-blue">
                      {formatPrice(averagePrice)}
                    </div>
                    <div className="text-sm text-gray-600">Avg Price</div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-primary-blue">
                      {Math.round(selectedComparables.reduce((sum, comp) => sum + comp.daysOnMarket, 0) / selectedCount)}
                    </div>
                    <div className="text-sm text-gray-600">Avg Days</div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-primary-blue">
                      {Math.round(selectedComparables.reduce((sum, comp) => sum + comp.similarity, 0) / selectedCount)}%
                    </div>
                    <div className="text-sm text-gray-600">Avg Match</div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ComparablesTabs;