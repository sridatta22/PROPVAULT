export interface TourHotspot {
  label: string;
  x: number;
  y: number;
}

export interface TourRoom {
  id: string;
  label: string;
  icon: string;
  image: string;
  hotspots: TourHotspot[];
}

type PropertyType = "villa" | "penthouse" | "apartment" | "house" | "cabin" | "townhouse";

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=85`;

const TOUR_ROOMS: Record<PropertyType, TourRoom[]> = {
  villa: [
    {
      id: "exterior",
      label: "Exterior",
      icon: "🏡",
      image: U("1613490493576-5ebb09a38b29"),
      hotspots: [
        { label: "Cliffside Architecture", x: 48, y: 35 },
        { label: "Private Entry Gate", x: 20, y: 72 },
      ],
    },
    {
      id: "living",
      label: "Living Room",
      icon: "🛋️",
      image: U("1555041469-a586c61ea9bc"),
      hotspots: [
        { label: "Floor-to-Ceiling Windows", x: 72, y: 28 },
        { label: "Custom Italian Marble", x: 30, y: 80 },
        { label: "Smart Lighting System", x: 55, y: 18 },
      ],
    },
    {
      id: "kitchen",
      label: "Chef's Kitchen",
      icon: "🍳",
      image: U("1556909114-f6e7ad7d3136"),
      hotspots: [
        { label: "Sub-Zero Refrigeration", x: 75, y: 40 },
        { label: "Wolf 6-Burner Range", x: 45, y: 55 },
        { label: "Calacatta Marble Island", x: 25, y: 70 },
      ],
    },
    {
      id: "master",
      label: "Master Suite",
      icon: "🛏️",
      image: U("1631049307264-da0ec9d70304"),
      hotspots: [
        { label: "Ocean-View Balcony", x: 68, y: 30 },
        { label: "Walk-in Wardrobe", x: 20, y: 50 },
      ],
    },
    {
      id: "bath",
      label: "Master Bath",
      icon: "🛁",
      image: U("1552321554-5fefe8c9ef14"),
      hotspots: [
        { label: "Freestanding Soaking Tub", x: 58, y: 55 },
        { label: "Heated Stone Floors", x: 30, y: 82 },
        { label: "Rain Shower System", x: 78, y: 35 },
      ],
    },
    {
      id: "pool",
      label: "Infinity Pool",
      icon: "🏊",
      image: U("1570129477492-45c003edd2be"),
      hotspots: [
        { label: "Infinity Edge Design", x: 60, y: 42 },
        { label: "Outdoor Spa", x: 25, y: 65 },
      ],
    },
    {
      id: "view",
      label: "Ocean View",
      icon: "🌊",
      image: U("1507525428034-b723cf961d3e"),
      hotspots: [
        { label: "180° Pacific Panorama", x: 50, y: 38 },
        { label: "Private Beach Access", x: 22, y: 78 },
      ],
    },
  ],

  penthouse: [
    {
      id: "entry",
      label: "Entry Foyer",
      icon: "🚪",
      image: U("1600607687939-ce8a6c25db50"),
      hotspots: [
        { label: "Private Elevator Access", x: 65, y: 45 },
        { label: "Bespoke Millwork", x: 30, y: 60 },
      ],
    },
    {
      id: "living",
      label: "Living Room",
      icon: "🛋️",
      image: U("1618219908412-a29a1bb7b86e"),
      hotspots: [
        { label: "Double-Height Ceilings", x: 55, y: 20 },
        { label: "Hand-Knotted Silk Rug", x: 35, y: 78 },
        { label: "Lutron Smart Shades", x: 75, y: 38 },
      ],
    },
    {
      id: "kitchen",
      label: "Kitchen",
      icon: "🍳",
      image: U("1556909172-54557c7e4fb7"),
      hotspots: [
        { label: "Miele Integrated Appliances", x: 65, y: 48 },
        { label: "Waterfall Island", x: 35, y: 70 },
      ],
    },
    {
      id: "master",
      label: "Master Suite",
      icon: "🛏️",
      image: U("1540518614846-7eded433c457"),
      hotspots: [
        { label: "City Skyline Views", x: 72, y: 30 },
        { label: "Dressing Room", x: 20, y: 55 },
      ],
    },
    {
      id: "bath",
      label: "Spa Bathroom",
      icon: "🛁",
      image: U("1552321554-5fefe8c9ef14"),
      hotspots: [
        { label: "Heated Marble Floors", x: 32, y: 78 },
        { label: "Steam Shower", x: 68, y: 40 },
      ],
    },
    {
      id: "terrace",
      label: "Rooftop Terrace",
      icon: "🌆",
      image: U("1582268611958-ebfd161ef9cf"),
      hotspots: [
        { label: "360° City Views", x: 55, y: 28 },
        { label: "Al-Fresco Dining Area", x: 28, y: 72 },
        { label: "Outdoor Kitchen", x: 75, y: 62 },
      ],
    },
    {
      id: "skyline",
      label: "Skyline View",
      icon: "🌃",
      image: U("1477959858617-67f85cf4f1df"),
      hotspots: [
        { label: "Manhattan Skyline", x: 50, y: 40 },
      ],
    },
  ],

  apartment: [
    {
      id: "living",
      label: "Living & Dining",
      icon: "🛋️",
      image: U("1502672260266-1c1ef2d93688"),
      hotspots: [
        { label: "Open-Concept Layout", x: 52, y: 35 },
        { label: "Polished Concrete Floors", x: 28, y: 78 },
        { label: "Designer Light Fixtures", x: 68, y: 20 },
      ],
    },
    {
      id: "kitchen",
      label: "Kitchen",
      icon: "🍳",
      image: U("1556909114-f6e7ad7d3136"),
      hotspots: [
        { label: "Quartz Countertops", x: 40, y: 65 },
        { label: "Bosch Appliances", x: 70, y: 42 },
      ],
    },
    {
      id: "master",
      label: "Master Bedroom",
      icon: "🛏️",
      image: U("1540518614846-7eded433c457"),
      hotspots: [
        { label: "Blackout Shades", x: 72, y: 28 },
        { label: "Custom Closet System", x: 22, y: 55 },
      ],
    },
    {
      id: "bath",
      label: "Bathroom",
      icon: "🛁",
      image: U("1552321554-5fefe8c9ef14"),
      hotspots: [
        { label: "Rainfall Showerhead", x: 65, y: 32 },
        { label: "Heated Towel Rail", x: 25, y: 65 },
      ],
    },
    {
      id: "balcony",
      label: "Balcony",
      icon: "🌴",
      image: U("1545324418-cc1a3fa10c00"),
      hotspots: [
        { label: "City Panorama", x: 55, y: 38 },
        { label: "Outdoor Seating", x: 30, y: 72 },
      ],
    },
  ],

  house: [
    {
      id: "exterior",
      label: "Exterior",
      icon: "🏡",
      image: U("1564013799919-ab600027ffc6"),
      hotspots: [
        { label: "Mountain Backdrop", x: 55, y: 28 },
        { label: "3-Car Garage", x: 20, y: 72 },
      ],
    },
    {
      id: "great-room",
      label: "Great Room",
      icon: "🛋️",
      image: U("1484101403633-562f891dc89a"),
      hotspots: [
        { label: "Ledgestone Fireplace", x: 62, y: 38 },
        { label: "Vaulted Timber Ceilings", x: 48, y: 15 },
        { label: "Panoramic Windows", x: 78, y: 42 },
      ],
    },
    {
      id: "kitchen",
      label: "Gourmet Kitchen",
      icon: "🍳",
      image: U("1556909114-f6e7ad7d3136"),
      hotspots: [
        { label: "La Cornue Range", x: 48, y: 55 },
        { label: "Butcher Block Island", x: 28, y: 72 },
        { label: "Butler's Pantry", x: 75, y: 45 },
      ],
    },
    {
      id: "master",
      label: "Master Bedroom",
      icon: "🛏️",
      image: U("1631049307264-da0ec9d70304"),
      hotspots: [
        { label: "Sitting Area", x: 25, y: 60 },
        { label: "Mountain Views", x: 70, y: 32 },
      ],
    },
    {
      id: "bath",
      label: "Master Bath",
      icon: "🛁",
      image: U("1552321554-5fefe8c9ef14"),
      hotspots: [
        { label: "Soaking Tub", x: 55, y: 52 },
        { label: "Heated Floors", x: 30, y: 80 },
      ],
    },
    {
      id: "garden",
      label: "Garden & Grounds",
      icon: "🌿",
      image: U("1416879595882-3373a0480b5b"),
      hotspots: [
        { label: "Manicured Gardens", x: 45, y: 55 },
        { label: "Fire Pit Terrace", x: 22, y: 78 },
        { label: "Guest Cottage", x: 72, y: 60 },
      ],
    },
  ],

  cabin: [
    {
      id: "exterior",
      label: "Exterior",
      icon: "🏔️",
      image: U("1449824913935-59a10b8d2000"),
      hotspots: [
        { label: "A-Frame Architecture", x: 50, y: 30 },
        { label: "Wrap-Around Deck", x: 25, y: 68 },
      ],
    },
    {
      id: "living",
      label: "Living Room",
      icon: "🛋️",
      image: U("1449158743715-0a90ebb6d2d8"),
      hotspots: [
        { label: "Stone Fireplace", x: 55, y: 42 },
        { label: "Exposed Timber Beams", x: 48, y: 15 },
        { label: "Wool & Hide Rugs", x: 32, y: 78 },
      ],
    },
    {
      id: "master",
      label: "Bedroom",
      icon: "🛏️",
      image: U("1521783988139-89397d761dce"),
      hotspots: [
        { label: "Lofted Sleeping Area", x: 58, y: 22 },
        { label: "Reclaimed Wood Accent Wall", x: 28, y: 52 },
      ],
    },
    {
      id: "kitchen",
      label: "Kitchen",
      icon: "🍳",
      image: U("1556909114-f6e7ad7d3136"),
      hotspots: [
        { label: "Live-Edge Countertops", x: 40, y: 65 },
        { label: "Farmhouse Sink", x: 65, y: 48 },
      ],
    },
    {
      id: "deck",
      label: "Mountain Deck",
      icon: "⛰️",
      image: U("1499696010180-025ef6e1a8f9"),
      hotspots: [
        { label: "Hot Tub", x: 72, y: 62 },
        { label: "Teton Peak Views", x: 48, y: 28 },
        { label: "Outdoor Fire Table", x: 28, y: 75 },
      ],
    },
    {
      id: "view",
      label: "Mountain View",
      icon: "🌄",
      image: U("1506905925346-21bda4d32df4"),
      hotspots: [
        { label: "Grand Teton Panorama", x: 50, y: 38 },
      ],
    },
  ],

  townhouse: [
    {
      id: "exterior",
      label: "Exterior",
      icon: "🏙️",
      image: U("1600585154340-be6161a56a0c"),
      hotspots: [
        { label: "Historic Facade", x: 48, y: 32 },
        { label: "Private Entry", x: 28, y: 75 },
      ],
    },
    {
      id: "living",
      label: "Living Room",
      icon: "🛋️",
      image: U("1493809842364-78817add7ffb"),
      hotspots: [
        { label: "Marble Fireplace", x: 58, y: 40 },
        { label: "Antique Wide Plank Floors", x: 32, y: 78 },
        { label: "Bespoke Shelving", x: 20, y: 42 },
      ],
    },
    {
      id: "kitchen",
      label: "Kitchen",
      icon: "🍳",
      image: U("1556909172-54557c7e4fb7"),
      hotspots: [
        { label: "Integrated Appliances", x: 65, y: 42 },
        { label: "Breakfast Bar", x: 35, y: 68 },
      ],
    },
    {
      id: "master",
      label: "Master Bedroom",
      icon: "🛏️",
      image: U("1540518614846-7eded433c457"),
      hotspots: [
        { label: "Garden Views", x: 70, y: 32 },
        { label: "Built-In Wardrobes", x: 22, y: 55 },
      ],
    },
    {
      id: "bath",
      label: "Bathroom",
      icon: "🛁",
      image: U("1552321554-5fefe8c9ef14"),
      hotspots: [
        { label: "Clawfoot Bathtub", x: 55, y: 52 },
        { label: "Mosaic Tile Floors", x: 30, y: 80 },
      ],
    },
    {
      id: "courtyard",
      label: "Courtyard",
      icon: "🌸",
      image: U("1416879595882-3373a0480b5b"),
      hotspots: [
        { label: "Private Garden Patio", x: 45, y: 58 },
        { label: "Mature Trees", x: 68, y: 35 },
        { label: "Al-Fresco Dining", x: 25, y: 72 },
      ],
    },
  ],
};

export function getTourRooms(propertyType: string, heroImage: string): TourRoom[] {
  const type = propertyType as PropertyType;
  const rooms = TOUR_ROOMS[type] ?? TOUR_ROOMS.apartment;
  return rooms.map((r, i) =>
    i === 0 && (type === "villa" || type === "house" || type === "cabin" || type === "townhouse")
      ? { ...r, image: heroImage }
      : r
  );
}
