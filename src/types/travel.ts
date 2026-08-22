export type NavigationTab = 
  | 'explore' 
  | 'mrt' 
  | 'food' 
  | 'weather' 
  | 'itinerary' 
  | 'toolkit' 
  | 'ai-concierge';

export interface TicketTier {
  id: string;
  name: string;
  badge?: string; // e.g. "Most Popular", "Best Value", "Fast Track", "Free Entry"
  priceSGD: number | 'Free';
  childPriceSGD?: number | 'Free';
  inclusions: string[];
  remainingSlots?: number; // e.g. 14 slots left
  isSoldOut?: boolean;
  isFastSelling?: boolean;
  termsSummary: string; // Plain language terms
  entryWindow?: string; // e.g. "Flexible all-day entry" or "Timed slot (16:00 - 18:00)"
}

export interface WeatherAlternativePhoto {
  weatherCondition: 'Sunny Day' | 'Rainy / Cosy' | 'Night Illumination';
  imageUrl: string;
  caption: string;
  vibeDescription: string;
}

export interface LiveCapacityMetric {
  capacityPercentage: number; // 0 - 100%
  status: 'Available Now' | 'Fast Selling' | 'Peak Queue' | 'Sold Out for Afternoon Slot';
  estimatedWaitMins: number;
  dataSource: 'Real-time NEA/STB Sensor Feed' | 'Computed Historical Peak Model';
  lastUpdated: string;
}

export interface Attraction {
  id: string;
  name: string;
  category: 'Iconic' | 'Nature & Parks' | 'Culture & Heritage' | 'Entertainment' | 'Museums' | 'Free Admission';
  neighborhood: 'Marina Bay' | 'Sentosa' | 'Civic District' | 'Chinatown' | 'Little India' | 'Kampong Glam' | 'Orchard' | 'Changi' | 'Mandai' | 'Jurong';
  description: string;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
  priceSGD: number | 'Free';
  childPriceSGD?: number | 'Free';
  openingHours: string;
  nearestMrt: {
    station: string;
    lineCode: string;
    exit: string;
    walkMinutes: number;
  };
  isIndoor: boolean;
  crowdLevel: 'Low' | 'Moderate' | 'Busy' | 'Peak';
  bestTimeToVisit: string;
  highlights: string[];
  insiderTip: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  ticketTiers?: TicketTier[];
  liveCapacity?: LiveCapacityMetric;
  weatherPhotos?: WeatherAlternativePhoto[];
  cancellationPolicy?: string;
  dressCode?: string;
  validityInfo?: string;
}

export interface BundlePass {
  id: string;
  title: string;
  subtitle: string;
  badge: string; // e.g. "Save 28%", "Staff Pick"
  categoryTag: 'Spontaneous / Low Planning' | 'Nature & Outdoors' | 'Iconic Skyline' | 'UNESCO Heritage & Food' | 'Family Fun';
  originalPriceSGD: number;
  bundlePriceSGD: number;
  savingsSGD: number;
  includedAttractions: {
    id: string;
    name: string;
    neighborhood: string;
    imageUrl: string;
  }[];
  plainLanguageTerms: {
    qualifies: string;
    cancellation: string;
    redemption: string;
    inclusions: string[];
  };
}

export interface HawkerCentre {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  nearestMrt: {
    station: string;
    lineCode: string;
    exit: string;
    walkMinutes: number;
  };
  openingHours: string;
  stallsCount: number;
  imageUrl: string;
  description: string;
  famousStalls: {
    name: string;
    dish: string;
    stallNumber: string;
    priceRange: string;
    isHalal?: boolean;
    isMichelin?: boolean;
    rating: number;
    tips: string;
  }[];
}

export interface SingaporeDish {
  id: string;
  name: string;
  chineseName?: string;
  malayName?: string;
  tamilName?: string;
  category: 'Noodles' | 'Rice' | 'Seafood' | 'Snacks & Breakfast' | 'Drinks & Desserts' | 'Soups & Stews';
  description: string;
  imageUrl: string;
  typicalPriceSGD: string;
  tasteProfile: string;
  isHalalOption: boolean;
  isVegetarianOption: boolean;
  spicyLevel: 0 | 1 | 2 | 3;
  bestWhereToEat: string[];
  eatingEtiquette: string;
}

export interface MrtStation {
  code: string; // e.g. "NS24/NE6/CC1"
  name: string;
  lines: ('NS' | 'EW' | 'NE' | 'CC' | 'DT' | 'TEL' | 'CG')[];
  lineCodes: string[];
  neighborhood: string;
  nearbyAttractions: string[];
}

export interface MrtRouteResult {
  fromStation: MrtStation;
  toStation: MrtStation;
  durationMinutes: number;
  fareSGD: number;
  stopsCount: number;
  transfers: {
    stationName: string;
    fromLine: string;
    toLine: string;
  }[];
  stationsList: string[];
  firstTrain: string;
  lastTrain: string;
}

export interface WeatherTownData {
  town: string;
  forecast: 'Fair' | 'Fair (Day)' | 'Fair (Night)' | 'Partly Cloudy' | 'Cloudy' | 'Hazy' | 'Slightly Hazy' | 'Windy' | 'Mist' | 'Light Rain' | 'Moderate Rain' | 'Heavy Rain' | 'Passing Showers' | 'Light Showers' | 'Showers' | 'Heavy Showers' | 'Thundery Showers' | 'Heavy Thundery Showers';
  temperature: number; // in Celsius
  humidity: number; // in %
  windSpeed: number; // in km/h
  psi: number; // Air Quality Index
  uvIndex: number;
}

export interface ItineraryStop {
  id: string;
  title: string;
  category: 'Attraction' | 'Food' | 'Transit' | 'Activity' | 'Break';
  timeSlot: 'Morning' | 'Afternoon' | 'Evening' | 'Night';
  durationHours: number;
  costSGD: number;
  notes: string;
  locationName: string;
  nearestMrt?: string;
}

export interface ItineraryDay {
  dayNumber: number;
  date?: string;
  theme: string;
  stops: ItineraryStop[];
}

export interface TripItinerary {
  id: string;
  title: string;
  durationDays: number;
  targetPace: 'Relaxed' | 'Balanced' | 'Fast-Paced';
  travelerType: 'Solo' | 'Couples' | 'Families' | 'Foodies' | 'Culture & Photo';
  description: string;
  days: ItineraryDay[];
}

export interface SinglishTerm {
  word: string;
  literalMeaning: string;
  usage: string;
  example: string;
  tone: 'Informal' | 'Emphasis' | 'Affectionate' | 'Humorous';
}

export interface SingaporeRuleFine {
  title: string;
  fineSGD: string;
  reason: string;
  howToAvoid: string;
  iconName: string;
  severity: 'Strictly Enforced' | 'High Fine' | 'Customs Law';
}
