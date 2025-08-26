import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import AddressInput from './AddressInput';
import SmartResultsWithVersions from './SmartResultsWithVersions';
import QuickAdjustments from './QuickAdjustments';
import { ComparableProperty } from '../types/comparables';
import { CompetitiveAnalysis } from '../types/competitive';
import { mockComparables } from '../data/mockComparables';
import { generateCompetitiveAnalysis } from '../data/mockCompetitive';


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

const SmartMode: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'hero' | 'results'>('hero');
  const [propertyData, setPropertyData] = useState<PropertyData | null>(null);
  const [valuationData, setValuationData] = useState<ValuationData | null>(null);
  const [comparables, setComparables] = useState<ComparableProperty[]>([]);
  const [competitiveAnalysis, setCompetitiveAnalysis] = useState<CompetitiveAnalysis | null>(null);
  const [showAdjustments, setShowAdjustments] = useState(false);

  const calculateValuationFromComparables = (selectedComparables: ComparableProperty[]): ValuationData => {
    if (selectedComparables.length === 0) {
      // Fallback to original mock data if no comparables selected
      return {
        basePrice: 825000,
        finalPrice: 875000,
        confidence: { low: 840000, high: 910000 },
        adjustments: [
          { factor: 'Waterfront Premium', amount: 50000, percentage: 6.1 },
          { factor: 'Market Conditions', amount: 15000, percentage: 1.8 },
          { factor: 'Seasonal Adjustment', amount: -15000, percentage: -1.8 }
        ]
      };
    }

    const averageCompPrice = selectedComparables.reduce((sum, comp) => sum + comp.salePrice, 0) / selectedComparables.length;
    const basePrice = Math.round(averageCompPrice);
    
    // Calculate adjustments based on property differences
    const adjustments = [
      { factor: 'Waterfront Premium', amount: 50000, percentage: (50000 / basePrice) * 100 },
      { factor: 'Market Conditions', amount: 15000, percentage: (15000 / basePrice) * 100 },
      { factor: 'Seasonal Adjustment', amount: -15000, percentage: (-15000 / basePrice) * 100 }
    ];

    const finalPrice = basePrice + adjustments.reduce((sum, adj) => sum + adj.amount, 0);
    
    return {
      basePrice,
      finalPrice,
      confidence: {
        low: Math.round(finalPrice * 0.96),
        high: Math.round(finalPrice * 1.04)
      },
      adjustments
    };
  };

  const handleAddressSubmit = (address: string) => {
    const mockPropertyData: PropertyData = {
      address,
      type: 'Single Family Home',
      sqft: 2500,
      bedrooms: 3,
      bathrooms: 2,
      waterfront: true
    };

    // Load mock comparables
    const loadedComparables = [...mockComparables];
    const selectedComparables = loadedComparables.filter(comp => comp.selected);
    
    // Calculate valuation based on selected comparables
    const mockValuationData = calculateValuationFromComparables(selectedComparables);

    // Generate competitive analysis
    const competitiveData = generateCompetitiveAnalysis(address, mockValuationData.finalPrice);

    setPropertyData(mockPropertyData);
    setComparables(loadedComparables);
    setValuationData(mockValuationData);
    setCompetitiveAnalysis(competitiveData);
    setCurrentStep('results');
  };

  const handleAdjustmentChange = (adjustments: Record<string, number>) => {
    if (!valuationData) return;

    let adjustedPrice = valuationData.basePrice;
    const newAdjustments = [...valuationData.adjustments];

    Object.entries(adjustments).forEach(([key, value]) => {
      const adjustment = newAdjustments.find(adj => adj.factor.toLowerCase().includes(key));
      if (adjustment) {
        adjustment.amount = value;
        adjustment.percentage = (value / valuationData.basePrice) * 100;
      }
    });

    newAdjustments.forEach(adj => {
      adjustedPrice += adj.amount;
    });

    setValuationData({
      ...valuationData,
      finalPrice: adjustedPrice,
      adjustments: newAdjustments,
      confidence: {
        low: adjustedPrice * 0.96,
        high: adjustedPrice * 1.04
      }
    });
  };

  const handleComparablesChange = (updatedComparables: ComparableProperty[]) => {
    setComparables(updatedComparables);
    
    // Recalculate valuation based on new selection
    const selectedComparables = updatedComparables.filter(comp => comp.selected);
    const newValuation = calculateValuationFromComparables(selectedComparables);
    setValuationData(newValuation);

    // Update competitive analysis with new valuation
    if (propertyData && competitiveAnalysis) {
      const updatedCompetitiveAnalysis = generateCompetitiveAnalysis(
        propertyData.address, 
        newValuation.finalPrice
      );
      // Preserve monitoring states
      const preservedListings = updatedCompetitiveAnalysis.competitiveListings.map(listing => {
        const existingListing = competitiveAnalysis.competitiveListings.find(l => l.id === listing.id);
        return existingListing ? { ...listing, isMonitored: existingListing.isMonitored } : listing;
      });
      setCompetitiveAnalysis({
        ...updatedCompetitiveAnalysis,
        competitiveListings: preservedListings
      });
    }
  };

  const handleToggleMonitoring = (id: string) => {
    if (!competitiveAnalysis) return;
    
    const updatedListings = competitiveAnalysis.competitiveListings.map(listing =>
      listing.id === id ? { ...listing, isMonitored: !listing.isMonitored } : listing
    );
    
    setCompetitiveAnalysis({
      ...competitiveAnalysis,
      competitiveListings: updatedListings
    });
  };

  const handleUpdateMonitoringOptions = (id: string, options: {
    priceChanges: boolean;
    statusChanges: boolean;
    daysOnMarketMilestones: boolean;
  }) => {
    if (!competitiveAnalysis) return;
    
    const updatedListings = competitiveAnalysis.competitiveListings.map(listing =>
      listing.id === id ? { ...listing, monitoringOptions: options } : listing
    );
    
    setCompetitiveAnalysis({
      ...competitiveAnalysis,
      competitiveListings: updatedListings
    });
  };

  const handleReset = () => {
    setCurrentStep('hero');
    setPropertyData(null);
    setValuationData(null);
    setComparables([]);
    setCompetitiveAnalysis(null);
    setShowAdjustments(false);
  };

  return (
    <div className="min-h-screen">
      <Navigation 
        onHomeClick={handleReset} 
        showHomeButton={currentStep === 'results'} 
      />
      
      
      {currentStep === 'hero' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <HeroSection />
          <div className="container mx-auto px-6 -mt-8 relative z-10">
            <AddressInput onSubmit={handleAddressSubmit} />
          </div>
        </motion.div>
      )}

      {currentStep === 'results' && propertyData && valuationData && competitiveAnalysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-6 py-8"
        >
          <div className="mb-6">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-gray-600 hover:text-primary-blue transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Start New Valuation
            </button>
          </div>

          <SmartResultsWithVersions
            propertyData={propertyData}
            valuationData={valuationData}
            comparables={comparables}
            competitiveAnalysis={competitiveAnalysis}
            onShowAdjustments={() => setShowAdjustments(true)}
            onComparablesChange={handleComparablesChange}
            onToggleMonitoring={handleToggleMonitoring}
            onUpdateMonitoringOptions={handleUpdateMonitoringOptions}
          />
          
          {showAdjustments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              <QuickAdjustments
                valuationData={valuationData}
                onAdjustmentChange={handleAdjustmentChange}
                propertyData={propertyData}
              />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default SmartMode;