import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ComparableProperty, ComparativeAnalysis } from '../types/comparables';
import { CompetitiveAnalysis } from '../types/competitive';
import ComparablesSidePanel from './ComparablesSidePanel';
import CompetitiveSidePanel from './CompetitiveSidePanel';

interface PropertyData {
  address: string;
  type?: string;
  sqft?: number;
  bedrooms?: number;
  bathrooms?: number;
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


interface SmartResultsWithVersionsProps {
  propertyData: PropertyData;
  valuationData: ValuationData;
  comparables: ComparableProperty[];
  competitiveAnalysis: CompetitiveAnalysis;
  onShowAdjustments: () => void;
  onComparablesChange: (updatedComparables: ComparableProperty[]) => void;
  onToggleMonitoring: (id: string) => void;
  onUpdateMonitoringOptions: (id: string, options: {
    priceChanges: boolean;
    statusChanges: boolean;
    daysOnMarketMilestones: boolean;
  }) => void;
}

const SmartResultsWithVersions: React.FC<SmartResultsWithVersionsProps> = ({ 
  propertyData, 
  valuationData,
  comparables,
  competitiveAnalysis,
  onShowAdjustments,
  onComparablesChange,
  onToggleMonitoring,
  onUpdateMonitoringOptions
}) => {
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [isCompetitiveSidePanelOpen, setIsCompetitiveSidePanelOpen] = useState(false);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getMarketPosition = () => {
    const midPoint = (valuationData.confidence.low + valuationData.confidence.high) / 2;
    if (valuationData.finalPrice > midPoint * 1.02) return { label: 'Strong', color: 'text-success-green' };
    if (valuationData.finalPrice < midPoint * 0.98) return { label: 'Competitive', color: 'text-warning-amber' };
    return { label: 'Balanced', color: 'text-primary-blue' };
  };

  // Generate ComparativeAnalysis for side panel
  const generateComparativeAnalysis = (): ComparativeAnalysis => {
    const selectedComps = comparables.filter(comp => comp.selected);
    const averagePrice = selectedComps.length > 0 
      ? selectedComps.reduce((sum, comp) => sum + comp.salePrice, 0) / selectedComps.length 
      : 0;
    const prices = comparables.map(comp => comp.salePrice);
    const priceRange = {
      low: Math.min(...prices),
      high: Math.max(...prices)
    };

    return {
      subjectProperty: {
        address: propertyData.address,
        type: propertyData.type,
        sqft: propertyData.sqft,
        waterfront: propertyData.waterfront
      },
      comparableProperties: comparables,
      averagePrice,
      priceRange,
      recommendedComps: comparables.filter(comp => comp.similarity >= 85).map(comp => comp.id)
    };
  };

  const marketPosition = getMarketPosition();
  const selectedCount = comparables.filter(comp => comp.selected).length;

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

  const isPanelOpen = isSidePanelOpen || isCompetitiveSidePanelOpen;

  return (
    <div className={`flex ${isPanelOpen ? 'mr-96 lg:mr-[32rem]' : ''} transition-all duration-300`}>
      <div className="flex-1 max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">
          Smart Valuation Complete
        </h2>
        <p className="text-gray-600">
          {propertyData.address}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="card p-8 text-center"
      >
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
            onClick={() => {
              // Close competitive panel if open and open comparables panel
              setIsCompetitiveSidePanelOpen(false);
              setIsSidePanelOpen(true);
            }}
            className="btn-secondary"
          >
            View Comparables ({selectedCount} selected)
          </button>
          <button
            onClick={() => {
              // Close comparables panel if open and open competitive panel
              setIsSidePanelOpen(false);
              setIsCompetitiveSidePanelOpen(true);
            }}
            className="btn-secondary"
          >
            View Competition ({competitiveAnalysis.marketSummary.totalActive} active)
          </button>
          <button
            onClick={onShowAdjustments}
            className="btn-secondary"
          >
            Fine-tune Valuation
          </button>
          <button onClick={handleGenerateReport} className="btn-primary">
            Generate Report →
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid md:grid-cols-2 gap-6"
      >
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
            {propertyData.bedrooms && (
              <div className="flex justify-between">
                <span className="text-gray-600">Bedrooms</span>
                <span className="font-medium">{propertyData.bedrooms}</span>
              </div>
            )}
            {propertyData.bathrooms && (
              <div className="flex justify-between">
                <span className="text-gray-600">Bathrooms</span>
                <span className="font-medium">{propertyData.bathrooms}</span>
              </div>
            )}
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
      </motion.div>


      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-center text-gray-500 text-sm"
      >
        <p>
          Want to fine-tune this valuation? Adjust key factors to see real-time price impacts.
        </p>
      </motion.div>

      {/* Side Panel */}
      <ComparablesSidePanel
        isOpen={isSidePanelOpen}
        onClose={() => setIsSidePanelOpen(false)}
        comparativeAnalysis={generateComparativeAnalysis()}
        onComparablesChange={onComparablesChange}
        currentValuation={valuationData.finalPrice}
      />

      {/* Competitive Side Panel */}
      <CompetitiveSidePanel
        isOpen={isCompetitiveSidePanelOpen}
        onClose={() => setIsCompetitiveSidePanelOpen(false)}
        competitiveAnalysis={competitiveAnalysis}
        onToggleMonitoring={onToggleMonitoring}
        onUpdateMonitoringOptions={onUpdateMonitoringOptions}
      />
      </div>
    </div>
  );
};

export default SmartResultsWithVersions;