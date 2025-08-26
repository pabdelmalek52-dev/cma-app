export interface ComparableProperty {
  id: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  daysOnMarket: number;
  salePrice: number;
  saleDate: string;
  mlsListingId: string;
  mlsUrl: string;
  distance: number; // miles from subject property
  selected: boolean; // for valuation calculation
  similarity: number; // 0-100 similarity score
  propertyType: string;
  lotSize?: number;
  yearBuilt?: number;
  amenities: string[];
}

export interface ComparativeAnalysis {
  subjectProperty: {
    address: string;
    type?: string;
    sqft?: number;
    waterfront?: boolean;
  };
  comparableProperties: ComparableProperty[];
  averagePrice: number;
  priceRange: { low: number; high: number };
  recommendedComps: string[]; // IDs of recommended comparables
}