import { CompetitiveListing, CompetitiveAnalysis } from '../types/competitive';

export const mockCompetitiveListings: CompetitiveListing[] = [
  {
    id: 'comp-active-1',
    address: '1156 Harbor View Drive',
    bedrooms: 3,
    bathrooms: 2.5,
    squareFootage: 2450,
    daysOnMarket: 32,
    listPrice: 899000,
    originalListPrice: 925000,
    listDate: '2024-01-20',
    lastPriceChange: {
      date: '2024-02-15',
      previousPrice: 925000,
      changeAmount: -26000,
      changeType: 'decrease'
    },
    mlsListingId: 'MLS-ACT-001',
    mlsUrl: 'https://mls.example.com/listing/ACT-001',
    distance: 0.4,
    pricePosition: 'competitive',
    priceDifference: 24000, // $24k more than estimated $875k
    priceDifferencePercentage: 2.7,
    propertyType: 'Single Family Home',
    lotSize: 0.23,
    yearBuilt: 2017,
    amenities: ['Waterfront', 'Garage', 'Updated Kitchen', 'Deck'],
    isMonitored: false,
    monitoringOptions: {
      priceChanges: false,
      statusChanges: false,
      daysOnMarketMilestones: false
    },
    marketVelocity: 'normal'
  },
  {
    id: 'comp-active-2',
    address: '2847 Coastal Boulevard',
    bedrooms: 4,
    bathrooms: 3,
    squareFootage: 2680,
    daysOnMarket: 67,
    listPrice: 950000,
    originalListPrice: 950000,
    listDate: '2023-12-18',
    mlsListingId: 'MLS-ACT-002',
    mlsUrl: 'https://mls.example.com/listing/ACT-002',
    distance: 0.6,
    pricePosition: 'overpriced',
    priceDifference: 75000, // $75k more than estimated $875k
    priceDifferencePercentage: 8.6,
    propertyType: 'Single Family Home',
    lotSize: 0.31,
    yearBuilt: 2015,
    amenities: ['Waterfront', 'Pool', 'Garage', 'Deck', 'Hot Tub'],
    isMonitored: false,
    monitoringOptions: {
      priceChanges: false,
      statusChanges: false,
      daysOnMarketMilestones: false
    },
    marketVelocity: 'slow'
  },
  {
    id: 'comp-active-3',
    address: '789 Marina Circle',
    bedrooms: 3,
    bathrooms: 2,
    squareFootage: 2300,
    daysOnMarket: 18,
    listPrice: 849000,
    originalListPrice: 849000,
    listDate: '2024-02-08',
    mlsListingId: 'MLS-ACT-003',
    mlsUrl: 'https://mls.example.com/listing/ACT-003',
    distance: 0.5,
    pricePosition: 'competitive',
    priceDifference: -26000, // $26k less than estimated $875k
    priceDifferencePercentage: -3.0,
    propertyType: 'Single Family Home',
    lotSize: 0.19,
    yearBuilt: 2019,
    amenities: ['Waterfront', 'Garage', 'Modern Appliances'],
    isMonitored: true,
    monitoringOptions: {
      priceChanges: true,
      statusChanges: true,
      daysOnMarketMilestones: true
    },
    marketVelocity: 'fast'
  },
  {
    id: 'comp-active-4',
    address: '3421 Bayshore Terrace',
    bedrooms: 2,
    bathrooms: 2,
    squareFootage: 2100,
    daysOnMarket: 89,
    listPrice: 799000,
    originalListPrice: 829000,
    listDate: '2023-11-15',
    lastPriceChange: {
      date: '2024-01-10',
      previousPrice: 829000,
      changeAmount: -30000,
      changeType: 'decrease'
    },
    mlsListingId: 'MLS-ACT-004',
    mlsUrl: 'https://mls.example.com/listing/ACT-004',
    distance: 0.8,
    pricePosition: 'underpriced',
    priceDifference: -76000, // $76k less than estimated $875k
    priceDifferencePercentage: -8.7,
    propertyType: 'Single Family Home',
    lotSize: 0.16,
    yearBuilt: 2020,
    amenities: ['Waterfront', 'Garage', 'Smart Home'],
    isMonitored: false,
    monitoringOptions: {
      priceChanges: false,
      statusChanges: false,
      daysOnMarketMilestones: false
    },
    marketVelocity: 'slow'
  },
  {
    id: 'comp-active-5',
    address: '1698 Oceanfront Way',
    bedrooms: 4,
    bathrooms: 3.5,
    squareFootage: 2850,
    daysOnMarket: 45,
    listPrice: 1025000,
    originalListPrice: 1025000,
    listDate: '2024-01-05',
    mlsListingId: 'MLS-ACT-005',
    mlsUrl: 'https://mls.example.com/listing/ACT-005',
    distance: 0.3,
    pricePosition: 'overpriced',
    priceDifference: 150000, // $150k more than estimated $875k
    priceDifferencePercentage: 17.1,
    propertyType: 'Single Family Home',
    lotSize: 0.38,
    yearBuilt: 2016,
    amenities: ['Waterfront', 'Pool', 'Garage', 'Deck', 'Wine Cellar', 'Home Theater'],
    isMonitored: true,
    monitoringOptions: {
      priceChanges: true,
      statusChanges: false,
      daysOnMarketMilestones: false
    },
    marketVelocity: 'normal'
  }
];

export const generateCompetitiveAnalysis = (subjectAddress: string, estimatedValue: number): CompetitiveAnalysis => {
  // Update price positions and differences based on estimated value
  const updatedListings = mockCompetitiveListings.map(listing => {
    const priceDifference = listing.listPrice - estimatedValue;
    const priceDifferencePercentage = (priceDifference / estimatedValue) * 100;
    
    let pricePosition: 'overpriced' | 'competitive' | 'underpriced';
    if (priceDifferencePercentage > 5) {
      pricePosition = 'overpriced';
    } else if (priceDifferencePercentage < -5) {
      pricePosition = 'underpriced';
    } else {
      pricePosition = 'competitive';
    }

    return {
      ...listing,
      priceDifference,
      priceDifferencePercentage,
      pricePosition
    };
  });

  const overpriced = updatedListings.filter(l => l.pricePosition === 'overpriced').length;
  const competitive = updatedListings.filter(l => l.pricePosition === 'competitive').length;
  const underpriced = updatedListings.filter(l => l.pricePosition === 'underpriced').length;
  const recentPriceChanges = updatedListings.filter(l => l.lastPriceChange).length;
  const averageDaysOnMarket = Math.round(updatedListings.reduce((sum, l) => sum + l.daysOnMarket, 0) / updatedListings.length);
  
  const prices = updatedListings.map(l => l.listPrice);
  const priceRange = { low: Math.min(...prices), high: Math.max(...prices) };

  // Generate positioning insight
  let recommendation: 'price_higher' | 'price_competitively' | 'price_lower';
  let reasoning: string;
  let suggestedRange: { low: number; high: number };

  if (overpriced > competitive + underpriced) {
    recommendation = 'price_lower';
    reasoning = 'Most competition is overpriced, creating opportunity to price aggressively for quick sale';
    suggestedRange = { low: estimatedValue * 0.95, high: estimatedValue };
  } else if (underpriced > competitive + overpriced) {
    recommendation = 'price_higher';
    reasoning = 'Competition is underpriced, allowing room for premium positioning';
    suggestedRange = { low: estimatedValue, high: estimatedValue * 1.05 };
  } else {
    recommendation = 'price_competitively';
    reasoning = 'Balanced market with mixed pricing - competitive positioning recommended';
    suggestedRange = { low: estimatedValue * 0.97, high: estimatedValue * 1.03 };
  }

  return {
    subjectProperty: {
      address: subjectAddress,
      estimatedValue,
      type: 'Single Family Home',
      sqft: 2500
    },
    competitiveListings: updatedListings,
    marketSummary: {
      totalActive: updatedListings.length,
      overpriced,
      competitive,
      underpriced,
      averageDaysOnMarket,
      recentPriceChanges,
      priceRange
    },
    positioningInsight: {
      recommendation,
      reasoning,
      suggestedRange
    }
  };
};