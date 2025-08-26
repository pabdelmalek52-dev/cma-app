export interface CompetitiveListing {
  id: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  daysOnMarket: number;
  listPrice: number;
  originalListPrice: number;
  listDate: string;
  lastPriceChange?: {
    date: string;
    previousPrice: number;
    changeAmount: number;
    changeType: 'increase' | 'decrease';
  };
  mlsListingId: string;
  mlsUrl: string;
  distance: number; // miles from subject property
  pricePosition: 'overpriced' | 'competitive' | 'underpriced'; // relative to subject
  priceDifference: number; // vs subject property value
  priceDifferencePercentage: number;
  propertyType: string;
  lotSize?: number;
  yearBuilt?: number;
  amenities: string[];
  photos?: string[]; // URLs to listing photos
  isMonitored: boolean; // for future notification system
  monitoringOptions: {
    priceChanges: boolean;
    statusChanges: boolean;
    daysOnMarketMilestones: boolean;
  };
  marketVelocity: 'slow' | 'normal' | 'fast'; // based on DOM vs area average
}

export interface CompetitiveAnalysis {
  subjectProperty: {
    address: string;
    estimatedValue: number;
    type?: string;
    sqft?: number;
  };
  competitiveListings: CompetitiveListing[];
  marketSummary: {
    totalActive: number;
    overpriced: number;
    competitive: number;
    underpriced: number;
    averageDaysOnMarket: number;
    recentPriceChanges: number;
    priceRange: { low: number; high: number };
  };
  positioningInsight: {
    recommendation: 'price_higher' | 'price_competitively' | 'price_lower';
    reasoning: string;
    suggestedRange: { low: number; high: number };
  };
}