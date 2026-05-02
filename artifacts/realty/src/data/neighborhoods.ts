export interface NearbyPlace {
  name: string;
  category: "school" | "restaurant" | "park" | "transit" | "shop" | "hospital";
  distance: string;
  rating?: number;
  detail?: string;
}

export interface NeighborhoodData {
  walkScore: number;
  transitScore: number;
  schoolScore: number;
  safetyScore: number;
  description: string;
  places: NearbyPlace[];
  mapTheme: "coastal" | "urban" | "mountain" | "suburban";
}

const neighborhoods: Record<string, NeighborhoodData> = {
  Malibu: {
    walkScore: 42,
    transitScore: 18,
    schoolScore: 88,
    safetyScore: 91,
    description: "Secluded coastal community with world-class beaches, top-rated schools, and a relaxed Pacific lifestyle. Car-dependent but exceptionally safe and serene.",
    mapTheme: "coastal",
    places: [
      { name: "Malibu High School", category: "school", distance: "0.8 mi", rating: 9, detail: "Top 5% in California" },
      { name: "Webster Elementary", category: "school", distance: "1.2 mi", rating: 8, detail: "Award-winning STEM program" },
      { name: "Nobu Malibu", category: "restaurant", distance: "0.4 mi", rating: 5, detail: "Celebrity hotspot & sushi" },
      { name: "Soulfood Kitchen", category: "restaurant", distance: "0.7 mi", rating: 4, detail: "Organic farm-to-table" },
      { name: "Zuma Beach", category: "park", distance: "0.2 mi", detail: "2.5-mile pristine shoreline" },
      { name: "Malibu Creek State Park", category: "park", distance: "3.1 mi", detail: "2,000+ acres of trails" },
      { name: "PCH Bus Line", category: "transit", distance: "0.3 mi", detail: "Coastal Route to Santa Monica" },
      { name: "Vintage Grocers", category: "shop", distance: "1.0 mi", detail: "Premium organic market" },
    ],
  },
  "New York": {
    walkScore: 98,
    transitScore: 100,
    schoolScore: 91,
    safetyScore: 78,
    description: "The pinnacle of urban living — everything is steps away. World-class schools, multiple subway lines, Michelin-star dining, and iconic parks all within walking distance.",
    mapTheme: "urban",
    places: [
      { name: "Stuyvesant High School", category: "school", distance: "0.3 mi", rating: 10, detail: "#1 Public HS in NYC" },
      { name: "PS 89 Liberty School", category: "school", distance: "0.2 mi", rating: 8, detail: "Gifted & Talented program" },
      { name: "Le Bernardin", category: "restaurant", distance: "0.5 mi", rating: 5, detail: "3 Michelin stars" },
      { name: "Marea", category: "restaurant", distance: "0.4 mi", rating: 5, detail: "Italian coastal cuisine" },
      { name: "Central Park", category: "park", distance: "0.6 mi", detail: "840 acres of green space" },
      { name: "Hudson River Park", category: "park", distance: "0.3 mi", detail: "5-mile waterfront greenway" },
      { name: "59th St–Columbus Circle (A/C/1)", category: "transit", distance: "0.1 mi", detail: "6 subway lines" },
      { name: "Whole Foods Market", category: "shop", distance: "0.2 mi", detail: "24-hour flagship store" },
      { name: "NYU Langone Hospital", category: "hospital", distance: "0.8 mi", detail: "Top-ranked medical center" },
    ],
  },
  Miami: {
    walkScore: 76,
    transitScore: 57,
    schoolScore: 79,
    safetyScore: 73,
    description: "Vibrant arts district with a buzzing cultural scene, eclectic dining, and year-round warm weather. The Metromover and Metrorail provide solid connectivity.",
    mapTheme: "coastal",
    places: [
      { name: "Design & Architecture Senior HS", category: "school", distance: "0.5 mi", rating: 9, detail: "Magnet school, top-ranked" },
      { name: "Brickell City Centre Elementary", category: "school", distance: "0.7 mi", rating: 7, detail: "IB programme" },
      { name: "Zuma Miami", category: "restaurant", distance: "0.3 mi", rating: 5, detail: "Waterfront Japanese" },
      { name: "Cvi.che 105", category: "restaurant", distance: "0.4 mi", rating: 4, detail: "Award-winning Peruvian" },
      { name: "Bayfront Park", category: "park", distance: "0.2 mi", detail: "32-acre bayfront green" },
      { name: "Virginia Key Beach Park", category: "park", distance: "4.2 mi", detail: "Historic oceanfront park" },
      { name: "Brickell City Centre Station", category: "transit", distance: "0.2 mi", detail: "Metromover + Metrorail" },
      { name: "Brickell City Centre Mall", category: "shop", distance: "0.3 mi", detail: "Luxury retail & dining" },
    ],
  },
  Aspen: {
    walkScore: 68,
    transitScore: 55,
    schoolScore: 94,
    safetyScore: 97,
    description: "One of America's most exclusive mountain communities. Exceptional schools, world-class skiing, and a charming downtown core with walkable boutiques and fine dining.",
    mapTheme: "mountain",
    places: [
      { name: "Aspen High School", category: "school", distance: "0.9 mi", rating: 10, detail: "Best mountain school in the US" },
      { name: "Aspen Elementary", category: "school", distance: "0.7 mi", rating: 9, detail: "Arts-integrated curriculum" },
      { name: "Element 47", category: "restaurant", distance: "1.1 mi", rating: 5, detail: "Wine Spectator Grand Award" },
      { name: "Meat & Cheese", category: "restaurant", distance: "0.8 mi", rating: 4, detail: "Farm restaurant & market" },
      { name: "Aspen Mountain (Ajax)", category: "park", distance: "0.5 mi", detail: "76 trails, 3,267 ft vertical" },
      { name: "Maroon Bells Wilderness", category: "park", distance: "9.0 mi", detail: "Most-photographed peaks in CO" },
      { name: "RFTA Silver Line Bus", category: "transit", distance: "0.3 mi", detail: "Free city shuttle network" },
      { name: "Clark's Market", category: "shop", distance: "0.6 mi", detail: "Local favorite grocery" },
    ],
  },
  "Jackson Hole": {
    walkScore: 29,
    transitScore: 24,
    schoolScore: 82,
    safetyScore: 95,
    description: "Pristine mountain wilderness with dramatic Teton views. An adventurer's paradise — skiing, hiking, and wildlife just outside the door. Car essential, but the experience is unmatched.",
    mapTheme: "mountain",
    places: [
      { name: "Jackson Hole High School", category: "school", distance: "2.1 mi", rating: 8, detail: "98% college placement rate" },
      { name: "Munger Mountain Elementary", category: "school", distance: "2.8 mi", rating: 7, detail: "Strong outdoor education" },
      { name: "The Handle Bar", category: "restaurant", distance: "1.8 mi", rating: 4, detail: "Mountain resort dining" },
      { name: "Piste Mountain Bistro", category: "restaurant", distance: "2.0 mi", rating: 4, detail: "Ski-in/ski-out" },
      { name: "Grand Teton National Park", category: "park", distance: "3.5 mi", detail: "485 sq miles of wilderness" },
      { name: "Bridger-Teton National Forest", category: "park", distance: "1.0 mi", detail: "3.4M acres of backcountry" },
      { name: "START Bus", category: "transit", distance: "0.8 mi", detail: "Regional transit connector" },
      { name: "Smith's Food & Drug", category: "shop", distance: "3.2 mi", detail: "Main grocery hub" },
    ],
  },
  Boston: {
    walkScore: 90,
    transitScore: 86,
    schoolScore: 96,
    safetyScore: 82,
    description: "America's most walkable historic city. World-renowned universities, the MBTA subway, and iconic neighborhoods like Back Bay and Beacon Hill all within reach.",
    mapTheme: "urban",
    places: [
      { name: "Boston Latin School", category: "school", distance: "0.6 mi", rating: 10, detail: "Oldest school in America (1635)" },
      { name: "O'Bryant School of Math & Science", category: "school", distance: "0.4 mi", rating: 9, detail: "Exam school, top STEM" },
      { name: "Menton", category: "restaurant", distance: "0.3 mi", rating: 5, detail: "Barbara Lynch's flagship" },
      { name: "Tasting Counter", category: "restaurant", distance: "0.8 mi", rating: 5, detail: "Intimate 10-seat experience" },
      { name: "Boston Common", category: "park", distance: "0.4 mi", detail: "50-acre historic public garden" },
      { name: "Charles River Esplanade", category: "park", distance: "0.5 mi", detail: "17-mile riverfront greenway" },
      { name: "Park Street Station (Green/Red Line)", category: "transit", distance: "0.2 mi", detail: "MBTA hub — 4 lines" },
      { name: "Whole Foods Beacon Hill", category: "shop", distance: "0.3 mi", detail: "Premium grocer" },
      { name: "Massachusetts General Hospital", category: "hospital", distance: "0.9 mi", detail: "#1 hospital in New England" },
    ],
  },
  "San Diego": {
    walkScore: 71,
    transitScore: 48,
    schoolScore: 85,
    safetyScore: 86,
    description: "Laid-back coastal city with near-perfect weather year-round. Strong public schools, growing transit network, and easy beach access make it one of America's most livable cities.",
    mapTheme: "coastal",
    places: [
      { name: "The Preuss School UCSD", category: "school", distance: "1.4 mi", rating: 9, detail: "UC-affiliated charter school" },
      { name: "Torrey Pines High School", category: "school", distance: "1.8 mi", rating: 9, detail: "Top IB programme" },
      { name: "Addison Restaurant", category: "restaurant", distance: "2.0 mi", rating: 5, detail: "California's only 2-star Michelin" },
      { name: "Born & Raised", category: "restaurant", distance: "0.9 mi", rating: 5, detail: "Prime steakhouse, breathtaking views" },
      { name: "La Jolla Cove", category: "park", distance: "0.4 mi", detail: "Snorkeling & cliff diving" },
      { name: "Torrey Pines State Reserve", category: "park", distance: "3.2 mi", detail: "1,500 acres of coastal bluffs" },
      { name: "UTC Transit Center", category: "transit", distance: "1.6 mi", detail: "Blue & Green Trolley lines" },
      { name: "Westfield UTC Mall", category: "shop", distance: "1.4 mi", detail: "350+ shops & dining" },
    ],
  },
  Chicago: {
    walkScore: 94,
    transitScore: 89,
    schoolScore: 83,
    safetyScore: 71,
    description: "A true world-class city with extraordinary architecture, deep-dish culture, and one of the best public transit systems in North America. Elevated CTA trains connect every corner.",
    mapTheme: "urban",
    places: [
      { name: "Walter Payton College Prep", category: "school", distance: "0.5 mi", rating: 10, detail: "#1 public HS in Illinois" },
      { name: "Lincoln Park High School", category: "school", distance: "0.3 mi", rating: 8, detail: "IB World School" },
      { name: "Alinea", category: "restaurant", distance: "0.7 mi", rating: 5, detail: "3 Michelin stars, world top 10" },
      { name: "Smyth & The Loyalist", category: "restaurant", distance: "0.4 mi", rating: 5, detail: "2 Michelin stars" },
      { name: "Lincoln Park", category: "park", distance: "0.2 mi", detail: "1,200-acre lakefront park + zoo" },
      { name: "Millennium Park", category: "park", distance: "1.8 mi", detail: "Cloud Gate, Crown Fountain" },
      { name: "Fullerton (Red/Brown/Purple Line)", category: "transit", distance: "0.1 mi", detail: "3 CTA L lines" },
      { name: "Treasure Island Foods", category: "shop", distance: "0.3 mi", detail: "Beloved independent grocer" },
      { name: "Northwestern Memorial Hospital", category: "hospital", distance: "1.2 mi", detail: "#1 hospital in Illinois" },
    ],
  },
};

export function getNeighborhood(city: string): NeighborhoodData {
  return neighborhoods[city] || {
    walkScore: 65, transitScore: 52, schoolScore: 75, safetyScore: 80,
    description: "A vibrant community with a mix of urban amenities and residential charm.",
    mapTheme: "suburban",
    places: [
      { name: "Local Elementary School", category: "school", distance: "0.5 mi", rating: 7, detail: "Well-regarded public school" },
      { name: "Town Center", category: "shop", distance: "0.4 mi", detail: "Shops & dining" },
      { name: "Community Park", category: "park", distance: "0.3 mi", detail: "Green space & trails" },
      { name: "Bus Stop", category: "transit", distance: "0.2 mi", detail: "Local transit route" },
    ],
  };
}
