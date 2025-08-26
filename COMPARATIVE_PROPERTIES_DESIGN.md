# Comparative Properties Feature Design

## Current UX Flow Analysis

**Current Flow:**
1. Hero → Address Input → Smart Results (with price estimate)
2. User can fine-tune with QuickAdjustments
3. Generate report

**Integration Points:**
- **After Address Input**: Show comparable properties selection before final valuation
- **During Results**: Display selected comparables that influenced the price
- **In Adjustments**: Allow toggling comparables on/off to see price impact

## Data Structure & API Interface

### Comparable Property Model
```typescript
interface ComparableProperty {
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

interface ComparativeAnalysis {
  subjectProperty: PropertyData;
  comparableProperties: ComparableProperty[];
  averagePrice: number;
  priceRange: { low: number; high: number };
  recommendedComps: string[]; // IDs of recommended comparables
}
```

### API Endpoints (Future MLS Integration)
```typescript
// GET /api/comparables?address={address}&radius={miles}&limit={number}
// POST /api/valuation/calculate - with selected comparable IDs
```

## Proposed UX Flow Redesign

### Option A: Multi-Step Process
1. **Hero → Address Input**
2. **NEW: Comparable Properties Selection**
   - Show 5-10 similar properties in area
   - User selects 3-5 for valuation (recommended: 3 pre-selected)
   - Preview price impact as they select/deselect
3. **Enhanced Results** (showing selected comparables)
4. **Fine-tune** (can still adjust comparables here)

### Option B: Enhanced Single Step (Recommended)
1. **Hero → Address Input → Smart Results**
2. **NEW: Expandable Comparables Section** in results
   - "View Comparable Properties" button
   - Slides out/expands to show selection interface
   - Real-time price updates as user selects/deselects
   - Keeps current flow intact while adding power-user features

## Component Architecture

```
SmartMode
├── AddressInput
├── ComparablePropertiesSelection (NEW)
│   ├── ComparablePropertyCard
│   ├── SelectionSummary
│   └── ValuationPreview
└── SmartResults
    ├── ComparablesUsedSection (NEW)
    └── QuickAdjustments
        └── ComparablesToggle (NEW)
```

### New Components

**ComparablePropertiesSelection**
- Grid/list of comparable property cards
- Selection controls (checkboxes)
- Real-time valuation preview
- Sorting/filtering options

**ComparablePropertyCard**
- Property image placeholder
- Key stats (bed/bath/sqft/DOM)
- Price and sale date
- "View MLS" button
- Selection checkbox
- Similarity score indicator

**ComparablesUsedSection**
- Compact view of selected comparables
- "Change Comparables" button to re-open selection
- Summary stats (avg price, date range)

## Responsive Design Considerations

### Mobile (320px+)
- Stack comparable cards vertically
- Collapse details, expand on tap
- Sticky selection summary at bottom
- Swipe gestures for quick selection

### Tablet (768px+)
- 2-column grid for comparables
- Side-by-side selection and preview
- Modal overlay for detailed view

### Desktop (1024px+)
- 3-column grid for comparables
- Split view: selection left, preview right
- Hover states and animations
- Keyboard navigation support

## Implementation Strategy

### Phase 1: Mock Data & UI
- Create comparable properties mock data
- Build ComparablePropertyCard component
- Add selection interface to existing flow
- Implement basic price recalculation

### Phase 2: Enhanced UX
- Add animations and transitions
- Implement sorting/filtering
- Add similarity scoring visualization
- Mobile-responsive optimizations

### Phase 3: MLS Integration Ready
- Abstract data layer for easy API integration
- Add error handling for API failures
- Implement caching strategy
- Add loading states

## Integration Points with Current Code

### SmartMode.tsx Changes
```typescript
// Add state for comparables
const [comparables, setComparables] = useState<ComparableProperty[]>([]);
const [selectedCompIds, setSelectedCompIds] = useState<string[]>([]);

// Modified valuation calculation to use selected comparables
const calculateValuation = (selectedComps: ComparableProperty[]) => {
  // Use comparable prices to influence base price calculation
  // Apply adjustments based on property differences
};
```

### ValuationData Extension
```typescript
interface ValuationData {
  basePrice: number;
  finalPrice: number;
  confidence: { low: number; high: number };
  adjustments: AdjustmentItem[];
  comparablesUsed: ComparableProperty[]; // NEW
  comparableStats: { // NEW
    averagePrice: number;
    averagePricePerSqft: number;
    averageDaysOnMarket: number;
  };
}
```

## User Experience Scenarios

### Power User
- Wants to see all available comparables
- Manually selects best matches
- Understands market nuances
- Uses comparative data for negotiation

### Casual User  
- Trusts AI recommendations
- Uses pre-selected comparables
- Wants quick, accurate estimate
- May not interact with comparables at all

### Real Estate Professional
- Needs to justify valuation with data
- Wants to customize comparable selection
- Needs report with comparable details
- May want to exclude/include specific properties

## Success Metrics
- User engagement with comparable selection
- Accuracy improvement in valuations
- Time spent on platform
- Report generation rates
- User satisfaction with transparency