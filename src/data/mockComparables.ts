import { ComparableProperty, ComparativeAnalysis } from '../types/comparables';

export const mockComparables: ComparableProperty[] = [
  {
    id: 'comp-1',
    address: '1247 Ocean View Drive',
    bedrooms: 3,
    bathrooms: 2.5,
    squareFootage: 2400,
    daysOnMarket: 45,
    salePrice: 895000,
    saleDate: '2024-01-15',
    mlsListingId: 'MLS-12345',
    mlsUrl: 'https://mls.example.com/listing/12345',
    distance: 0.3,
    selected: true, // Pre-selected as recommended
    similarity: 92,
    propertyType: 'Single Family Home',
    lotSize: 0.25,
    yearBuilt: 2018,
    amenities: ['Waterfront', 'Garage', 'Updated Kitchen']
  },
  {
    id: 'comp-2',
    address: '892 Coastal Boulevard',
    bedrooms: 4,
    bathrooms: 3,
    squareFootage: 2650,
    daysOnMarket: 32,
    salePrice: 925000,
    saleDate: '2024-02-03',
    mlsListingId: 'MLS-12346',
    mlsUrl: 'https://mls.example.com/listing/12346',
    distance: 0.5,
    selected: true, // Pre-selected as recommended
    similarity: 88,
    propertyType: 'Single Family Home',
    lotSize: 0.3,
    yearBuilt: 2016,
    amenities: ['Waterfront', 'Pool', 'Garage', 'Deck']
  },
  {
    id: 'comp-3',
    address: '2156 Harbor Lane',
    bedrooms: 3,
    bathrooms: 2,
    squareFootage: 2300,
    daysOnMarket: 67,
    salePrice: 825000,
    saleDate: '2024-01-28',
    mlsListingId: 'MLS-12347',
    mlsUrl: 'https://mls.example.com/listing/12347',
    distance: 0.7,
    selected: true, // Pre-selected as recommended
    similarity: 85,
    propertyType: 'Single Family Home',
    lotSize: 0.22,
    yearBuilt: 2019,
    amenities: ['Waterfront', 'Garage', 'Fireplace']
  },
  {
    id: 'comp-4',
    address: '3421 Seaside Terrace',
    bedrooms: 4,
    bathrooms: 3.5,
    squareFootage: 2800,
    daysOnMarket: 28,
    salePrice: 975000,
    saleDate: '2024-02-12',
    mlsListingId: 'MLS-12348',
    mlsUrl: 'https://mls.example.com/listing/12348',
    distance: 0.4,
    selected: false,
    similarity: 78,
    propertyType: 'Single Family Home',
    lotSize: 0.35,
    yearBuilt: 2015,
    amenities: ['Waterfront', 'Pool', 'Garage', 'Deck', 'Hot Tub']
  },
  {
    id: 'comp-5',
    address: '776 Marina Way',
    bedrooms: 2,
    bathrooms: 2,
    squareFootage: 2100,
    daysOnMarket: 89,
    salePrice: 785000,
    saleDate: '2024-01-08',
    mlsListingId: 'MLS-12349',
    mlsUrl: 'https://mls.example.com/listing/12349',
    distance: 0.8,
    selected: false,
    similarity: 72,
    propertyType: 'Single Family Home',
    lotSize: 0.18,
    yearBuilt: 2020,
    amenities: ['Waterfront', 'Garage', 'Modern Appliances']
  },
  {
    id: 'comp-6',
    address: '1543 Bay View Circle',
    bedrooms: 3,
    bathrooms: 2.5,
    squareFootage: 2450,
    daysOnMarket: 52,
    salePrice: 865000,
    saleDate: '2024-01-22',
    mlsListingId: 'MLS-12350',
    mlsUrl: 'https://mls.example.com/listing/12350',
    distance: 0.6,
    selected: false,
    similarity: 80,
    propertyType: 'Single Family Home',
    lotSize: 0.28,
    yearBuilt: 2017,
    amenities: ['Waterfront', 'Garage', 'Updated Bathrooms', 'Deck']
  }
];

export const generateComparativeAnalysis = (subjectAddress: string): ComparativeAnalysis => {
  const selectedComps = mockComparables.filter(comp => comp.selected);
  const averagePrice = selectedComps.reduce((sum, comp) => sum + comp.salePrice, 0) / selectedComps.length;
  const prices = selectedComps.map(comp => comp.salePrice);
  const priceRange = {
    low: Math.min(...prices),
    high: Math.max(...prices)
  };

  return {
    subjectProperty: {
      address: subjectAddress,
      type: 'Single Family Home',
      sqft: 2500,
      waterfront: true
    },
    comparableProperties: mockComparables,
    averagePrice,
    priceRange,
    recommendedComps: mockComparables.filter(comp => comp.similarity >= 85).map(comp => comp.id)
  };
};