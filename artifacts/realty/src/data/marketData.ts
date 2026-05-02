export interface CityMarket {
  city: string;
  medianPrice: number;
  priceUnit: "M" | "K";
  daysOnMarket: number;
  inventory: number;
  yoyChange: number;
  temperature: "hot" | "warm" | "cool";
  priceToRentRatio: number;
  trend12m: number[];
  propertyTypeSplit: { type: string; pct: number; color: string }[];
  description: string;
}

export const MONTHS_LABELS = ["Jun '24","Jul '24","Aug '24","Sep '24","Oct '24","Nov '24","Dec '24","Jan '25","Feb '25","Mar '25","Apr '25","May '25"];

export const cityMarkets: CityMarket[] = [
  {
    city: "Malibu",
    medianPrice: 5.8, priceUnit: "M",
    daysOnMarket: 45, inventory: 12, yoyChange: 8.2,
    temperature: "warm", priceToRentRatio: 32,
    trend12m: [5200,5280,5310,5250,5190,5230,5400,5480,5560,5620,5740,5800],
    propertyTypeSplit: [
      { type: "Villa", pct: 48, color: "#1d4ed8" },
      { type: "House", pct: 32, color: "#d97706" },
      { type: "Cabin", pct: 12, color: "#16a34a" },
      { type: "Other", pct: 8, color: "#94a3b8" },
    ],
    description: "Malibu's coastline commands premium pricing with limited inventory and strong demand from high-net-worth buyers. Seasonal dips in autumn reverse sharply in spring.",
  },
  {
    city: "New York",
    medianPrice: 3.2, priceUnit: "M",
    daysOnMarket: 22, inventory: 38, yoyChange: 4.1,
    temperature: "hot", priceToRentRatio: 22,
    trend12m: [3010,3040,3080,3050,3000,2980,3100,3120,3140,3160,3180,3200],
    propertyTypeSplit: [
      { type: "Penthouse", pct: 38, color: "#7c3aed" },
      { type: "Apartment", pct: 45, color: "#1d4ed8" },
      { type: "Townhouse", pct: 12, color: "#d97706" },
      { type: "Other", pct: 5, color: "#94a3b8" },
    ],
    description: "New York's luxury market remained resilient with ultra-low days-on-market. Q1 2025 saw strong absorption driven by financial sector demand.",
  },
  {
    city: "Miami",
    medianPrice: 1.2, priceUnit: "M",
    daysOnMarket: 18, inventory: 52, yoyChange: 12.4,
    temperature: "hot", priceToRentRatio: 18,
    trend12m: [1010,1040,1080,1060,990,1020,1100,1130,1150,1170,1190,1200],
    propertyTypeSplit: [
      { type: "Apartment", pct: 52, color: "#1d4ed8" },
      { type: "Villa", pct: 28, color: "#d97706" },
      { type: "Penthouse", pct: 15, color: "#7c3aed" },
      { type: "Other", pct: 5, color: "#94a3b8" },
    ],
    description: "Miami continues to be the fastest-appreciating luxury market in the US, fuelled by relocation demand and favorable tax policy attracting financial firms.",
  },
  {
    city: "Aspen",
    medianPrice: 4.1, priceUnit: "M",
    daysOnMarket: 62, inventory: 8, yoyChange: 6.3,
    temperature: "warm", priceToRentRatio: 28,
    trend12m: [3810,3840,3900,3860,3780,3820,3950,4000,4020,4050,4080,4100],
    propertyTypeSplit: [
      { type: "House", pct: 42, color: "#1d4ed8" },
      { type: "Cabin", pct: 30, color: "#16a34a" },
      { type: "Villa", pct: 22, color: "#d97706" },
      { type: "Other", pct: 6, color: "#94a3b8" },
    ],
    description: "Aspen's thin inventory supports sustained price growth despite longer selling timelines. Winter season sees the sharpest demand spikes.",
  },
  {
    city: "Jackson Hole",
    medianPrice: 2.8, priceUnit: "M",
    daysOnMarket: 58, inventory: 15, yoyChange: 9.1,
    temperature: "warm", priceToRentRatio: 26,
    trend12m: [2540,2580,2610,2570,2490,2530,2670,2710,2730,2760,2780,2800],
    propertyTypeSplit: [
      { type: "Cabin", pct: 45, color: "#16a34a" },
      { type: "House", pct: 35, color: "#1d4ed8" },
      { type: "Villa", pct: 15, color: "#d97706" },
      { type: "Other", pct: 5, color: "#94a3b8" },
    ],
    description: "Jackson Hole demand is driven by outdoor lifestyle seekers and second-home buyers. National park proximity creates a permanent floor on prices.",
  },
  {
    city: "Boston",
    medianPrice: 1.8, priceUnit: "M",
    daysOnMarket: 24, inventory: 29, yoyChange: 3.4,
    temperature: "hot", priceToRentRatio: 20,
    trend12m: [1710,1730,1740,1720,1700,1720,1760,1770,1780,1790,1800,1800],
    propertyTypeSplit: [
      { type: "Townhouse", pct: 38, color: "#7c3aed" },
      { type: "Apartment", pct: 32, color: "#1d4ed8" },
      { type: "House", pct: 24, color: "#d97706" },
      { type: "Other", pct: 6, color: "#94a3b8" },
    ],
    description: "Boston's academic and biotech sectors sustain year-round demand. Back Bay and Beacon Hill townhouses command the market's steepest premiums.",
  },
  {
    city: "San Diego",
    medianPrice: 1.6, priceUnit: "M",
    daysOnMarket: 28, inventory: 41, yoyChange: 7.2,
    temperature: "hot", priceToRentRatio: 21,
    trend12m: [1480,1510,1530,1500,1450,1490,1560,1570,1580,1590,1600,1600],
    propertyTypeSplit: [
      { type: "Villa", pct: 34, color: "#1d4ed8" },
      { type: "House", pct: 38, color: "#d97706" },
      { type: "Apartment", pct: 22, color: "#16a34a" },
      { type: "Other", pct: 6, color: "#94a3b8" },
    ],
    description: "San Diego's coastal appeal and strong biotech/defense sectors drive a balanced, healthy market with consistent appreciation and manageable inventory.",
  },
  {
    city: "Chicago",
    medianPrice: 650, priceUnit: "K",
    daysOnMarket: 31, inventory: 67, yoyChange: 2.1,
    temperature: "warm", priceToRentRatio: 16,
    trend12m: [620,626,632,628,614,618,638,642,645,647,649,650],
    propertyTypeSplit: [
      { type: "Apartment", pct: 44, color: "#1d4ed8" },
      { type: "Townhouse", pct: 28, color: "#7c3aed" },
      { type: "House", pct: 22, color: "#d97706" },
      { type: "Other", pct: 6, color: "#94a3b8" },
    ],
    description: "Chicago offers the best value among major US metros. Strong rental yields and steady price appreciation make it a top choice for investors.",
  },
];

export function getCityMarket(city: string): CityMarket | undefined {
  return cityMarkets.find((m) => m.city === city);
}
