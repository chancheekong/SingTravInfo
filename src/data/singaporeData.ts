import { Attraction, HawkerCentre, SingaporeDish, MrtStation, TripItinerary, SinglishTerm, SingaporeRuleFine, WeatherTownData, BundlePass } from '../types/travel';

export const SINGAPORE_ATTRACTIONS: Attraction[] = [
  {
    id: 'gardens-by-the-bay',
    name: 'Gardens by the Bay (Cloud Forest & Flower Dome)',
    category: 'Nature & Parks',
    neighborhood: 'Marina Bay',
    description: 'An awe-inspiring 101-hectare horticultural attraction featuring the mist-filled Cloud Forest with a 35m indoor waterfall, Flower Dome, and the futuristic Supertree Grove.',
    imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
    rating: 4.9,
    reviewsCount: 142000,
    priceSGD: 32,
    childPriceSGD: 18,
    openingHours: '09:00 - 21:00 Daily (Supertree Grove: 05:00 - 02:00)',
    nearestMrt: {
      station: 'Gardens by the Bay (TE22) / Bayfront (CE1/DT16)',
      lineCode: 'TEL / DTL',
      exit: 'Exit 1 (TE22) or Exit B (Bayfront)',
      walkMinutes: 4,
    },
    isIndoor: true,
    crowdLevel: 'Moderate',
    bestTimeToVisit: '16:30 - 20:00 (Catch Garden Rhapsody Light Show at 19:45 & 20:45)',
    highlights: ['Cloud Mountain Waterfall', 'Supertree Grove Light & Sound Show', 'OCBC Skyway Canopy Walk', 'Flower Dome changing floral displays'],
    insiderTip: 'The outdoor Supertree Grove is completely free to walk around! Bring a light cardigan as Cloud Forest is kept at a cool 23°C.',
    coordinates: { lat: 1.2816, lng: 103.8636 },
    cancellationPolicy: '100% full refund up to 24 hours prior to visit date. Instant mobile barcode scan at turnstile.',
    dressCode: 'Comfortable walking shoes recommended. Light jacket advised for indoor conservatory climate (23°C).',
    validityInfo: 'Direct entry e-ticket valid for 60 days from purchase. Same-day re-entry allowed with hand stamp.',
    liveCapacity: {
      capacityPercentage: 58,
      status: 'Available Now',
      estimatedWaitMins: 5,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 4 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
        caption: 'Sunny Sky & Supertree Canopies',
        vibeDescription: 'Bright tropical sunlight illuminating the glass domes and lush outdoor heritage gardens.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Misty Cloud Forest Rain Refuge',
        vibeDescription: 'Completely sheltered inside climate-controlled 23°C glass biomes while tropical downpours wash outside.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
        caption: 'Garden Rhapsody Light & Sound Show',
        vibeDescription: 'Kaleidoscopic Supertrees pulsing to synchronized orchestral symphonies at 19:45 and 20:45.'
      }
    ],
    ticketTiers: [
      {
        id: 'gbb-standard-twin',
        name: 'Standard All-Access Pass (Flower Dome + Cloud Forest)',
        badge: 'Most Popular',
        priceSGD: 32,
        childPriceSGD: 18,
        remainingSlots: 42,
        termsSummary: 'Instant QR entry • 100% refundable up to 24h before visit • Valid all day',
        inclusions: [
          'Full access to Flower Dome Mediterranean gardens',
          'Full access to mist-filled Cloud Forest & 35m Waterfall',
          'Free outdoor Supertree Grove access'
        ]
      },
      {
        id: 'gbb-fast-track',
        name: 'Direct Priority FastTrack Pass + Floral Fantasy',
        badge: 'Skip Peak Lines',
        priceSGD: 48,
        childPriceSGD: 30,
        remainingSlots: 15,
        isFastSelling: true,
        termsSummary: 'Express priority turnstile lane • Mobile direct scan • Includes 4D Flight of the Dragonfly',
        inclusions: [
          'Priority express lane entry at both main conservatories',
          'Access to Floral Fantasy suspended hanging bouquets',
          'Complimentary shuttle ride between Bayfront MRT and Domes'
        ]
      },
      {
        id: 'gbb-ocbc-skyway',
        name: 'Supertree OCBC Skyway Aerial Walk Add-On',
        priceSGD: 14,
        childPriceSGD: 10,
        remainingSlots: 8,
        isFastSelling: true,
        termsSummary: 'Timed 15-minute scenic bridge pass • Subject to weather clearance',
        inclusions: [
          'Suspended 22m-high walkway connecting Supertrees',
          'Unobstructed 360-degree panorama of Marina Bay Sands & Straits'
        ]
      }
    ]
  },
  {
    id: 'marina-bay-sands-skypark',
    name: 'Marina Bay Sands SkyPark Observation Deck',
    category: 'Iconic',
    neighborhood: 'Marina Bay',
    description: 'Perched 200 meters above ground on the 57th floor of Tower 3, offering 360-degree panoramic views of Marina Bay, the Singapore Strait, and the city skyline.',
    imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviewsCount: 98000,
    priceSGD: 32,
    childPriceSGD: 24,
    openingHours: '11:00 - 21:00 Daily',
    nearestMrt: {
      station: 'Bayfront (CE1/DT16)',
      lineCode: 'DTL / CCL',
      exit: 'Exit C or D (Underground link to Hotel Tower 3)',
      walkMinutes: 3,
    },
    isIndoor: false,
    crowdLevel: 'Busy',
    bestTimeToVisit: '18:30 - 19:30 (Watch the golden sunset transition into city night lights)',
    highlights: ['57th floor cantilever view', 'Spectra Light & Water Show view from above', 'CÉ LA VI Bar access', 'Marina South panoramic views'],
    insiderTip: 'Book the 18:30 time slot in advance to catch both golden hour and the twinkling evening cityscape.',
    coordinates: { lat: 1.2834, lng: 103.8607 },
    cancellationPolicy: 'Free cancellation up to 24 hours in advance. Rain check issued in event of lightning warnings.',
    dressCode: 'Smart casual recommended. No bare feet or swimwear.',
    validityInfo: 'Timed admission slot. Please arrive within 15 minutes of your chosen entry window.',
    liveCapacity: {
      capacityPercentage: 79,
      status: 'Fast Selling',
      estimatedWaitMins: 12,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 2 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
        caption: '57th Floor Sunlit Vista',
        vibeDescription: 'Endless horizons across the Singapore Strait with hundreds of cargo ships on open ocean.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Dramatic Storm Front & Lightning Glass Gallery',
        vibeDescription: 'Watching monsoon rain fronts roll over the skyscrapers from sheltered 57th floor observation lounge.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1000&q=80',
        caption: 'Glittering CBD Night Skyline',
        vibeDescription: 'Million-dollar view of brightly lit financial towers, laser shows, and illuminated marina.'
      }
    ],
    ticketTiers: [
      {
        id: 'mbs-standard-timed',
        name: 'Standard Observation Deck Admission',
        badge: 'Best Value',
        priceSGD: 32,
        childPriceSGD: 24,
        remainingSlots: 26,
        termsSummary: 'Direct elevator express • Instant mobile e-ticket • Free audio guide app download',
        inclusions: [
          'Direct elevator access to 57th-floor cantilever deck',
          'Interactive digital photo souvenir background download',
          'Unobstructed vantage point for Spectra Light Show'
        ]
      },
      {
        id: 'mbs-sunset-cocktail',
        name: 'Sunset Sky Experience + CÉ LA VI Signature Beverage',
        badge: 'Staff Pick',
        priceSGD: 49,
        childPriceSGD: 35,
        remainingSlots: 9,
        isFastSelling: true,
        termsSummary: 'Valid for 17:30 - 20:00 prime sunset window • Includes 1 mocktail or cocktail',
        inclusions: [
          'Observation deck admission during prime golden hour',
          '1 signature cocktail, glass of prosecco, or artisanal mocktail at rooftop bar',
          'Priority bar seating queue'
        ]
      }
    ]
  },
  {
    id: 'jewel-changi-airport',
    name: 'Jewel Changi Airport & Rain Vortex',
    category: 'Iconic',
    neighborhood: 'Changi',
    description: 'The world’s tallest indoor waterfall (40 meters high) cascading through a lush 4-story indoor forest, surrounded by world-class shopping, dining, and canopy attractions.',
    imageUrl: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1000&q=80',
    rating: 4.9,
    reviewsCount: 165000,
    priceSGD: 'Free',
    openingHours: '24 Hours (Rain Vortex runs 10:00 - 22:00 Mon-Thu, until 23:00 Fri-Sun)',
    nearestMrt: {
      station: 'Changi Airport (CG2)',
      lineCode: 'EWL branch',
      exit: 'Linked directly to T1, T2 & T3 via pedestrian bridges',
      walkMinutes: 2,
    },
    isIndoor: true,
    crowdLevel: 'Moderate',
    bestTimeToVisit: 'Morning arrivals or 3 hours before flight departure (Light show starts 19:30)',
    highlights: ['40m HSBC Rain Vortex Waterfall', 'Shiseido Forest Valley', 'Canopy Park Sky Nets & Mirror Maze', 'Early Check-In Lounge'],
    insiderTip: 'The waterfall and forest valley are 100% free! Level 2 and Level 5 viewing decks give the cleanest camera angles.',
    coordinates: { lat: 1.3602, lng: 103.9898 },
    cancellationPolicy: 'Canopy attractions are 100% refundable up to 24h prior. Ground waterfall and forest walk are free forever.',
    dressCode: 'Casual wear. Flat covered shoes required for Manulife Walking Nets and Sky Nets.',
    validityInfo: 'No booking required for Rain Vortex. Canopy Park e-tickets valid all day.',
    liveCapacity: {
      capacityPercentage: 45,
      status: 'Available Now',
      estimatedWaitMins: 0,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 5 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1000&q=80',
        caption: 'Natural Sunlight Cascading Through Glass Oculus',
        vibeDescription: 'Crystal clear daylight streaming through the geodesic glass dome with occasional indoor rainbows.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1000&q=80',
        caption: 'Tropical Storm Harvested by Dome Vortex',
        vibeDescription: 'Rainwater channeled directly from the roof into the vortex for recycling, creating a cozy rainforest shelter.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
        caption: 'HSBC Rain Vortex Light & Sound Choreography',
        vibeDescription: 'Spectacular nightly light choreography mapping vibrant geometric colors directly on sheet of falling water.'
      }
    ],
    ticketTiers: [
      {
        id: 'jewel-free-walk',
        name: 'Rain Vortex & Shiseido Forest Valley Walk',
        badge: '100% Free Entry',
        priceSGD: 'Free',
        childPriceSGD: 'Free',
        remainingSlots: 999,
        termsSummary: 'No ticket or reservation required • Open 24/7 • Accessible to public & transit travelers',
        inclusions: [
          'Full access to 40m HSBC Rain Vortex waterfall viewpoints on levels 1, 2, and B1',
          'Forest Valley walking trails amidst 2,000+ exotic trees',
          'Free viewing of nightly Rain Vortex Light & Music Shows'
        ]
      },
      {
        id: 'jewel-canopy-all-inclusive',
        name: 'Canopy Park + Bouncing Nets & Mirror Maze Bundle',
        badge: 'Popular for Families',
        priceSGD: 36,
        childPriceSGD: 26,
        remainingSlots: 35,
        termsSummary: 'Valid for 1 full day • Instant mobile barcode • Free luggage storage voucher included',
        inclusions: [
          'Canopy Park discovery slides, foggy bowls & petal garden',
          'Manulife Bouncing Sky Nets (250m suspended trampoline net)',
          'Hedge Maze & Mirror Maze immersive labyrinths',
          'Mastercard Canopy Bridge glass-bottom crossing'
        ]
      }
    ]
  },
  {
    id: 'merlion-park',
    name: 'Merlion Park & Marina Bay Waterfront',
    category: 'Free Admission',
    neighborhood: 'Civic District',
    description: 'Singapore’s iconic mythical half-lion, half-fish statue spouting water into Marina Bay with Marina Bay Sands and the CBD skyline as your backdrop.',
    imageUrl: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1000&q=80',
    rating: 4.7,
    reviewsCount: 110000,
    priceSGD: 'Free',
    openingHours: '24 Hours Daily',
    nearestMrt: {
      station: 'Raffles Place (NS26/EW14)',
      lineCode: 'NSL / EWL',
      exit: 'Exit H (walk past Fullerton Hotel)',
      walkMinutes: 6,
    },
    isIndoor: false,
    crowdLevel: 'Busy',
    bestTimeToVisit: '08:00 (for quiet morning photos) or 20:00 (Spectra water show across the bay)',
    highlights: ['Original 8.6m Merlion Statue', 'Panoramic Bay views', 'Jubilee Bridge promenade', 'Spectra Light & Water Show vantage point'],
    insiderTip: 'Walk along the Jubilee Bridge towards Esplanade for a wider angle that fits both the Merlion and MBS into one shot.',
    coordinates: { lat: 1.2868, lng: 103.8545 },
    cancellationPolicy: 'Public landmark. Zero booking or ticket fees forever.',
    dressCode: 'Open outdoor boardwalk. Sun protection and umbrellas recommended.',
    validityInfo: 'Open 24/7 365 days a year. Best early mornings before 09:00 for crowd-free photography.',
    liveCapacity: {
      capacityPercentage: 70,
      status: 'Available Now',
      estimatedWaitMins: 0,
      dataSource: 'Computed Historical Peak Model',
      lastUpdated: 'Updated 10 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1000&q=80',
        caption: 'Classic Merlion Waterfront Shot',
        vibeDescription: 'Bright blue tropical skies contrasting against the white Merlion and sapphire waters of Marina Bay.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80',
        caption: 'Sheltered Fullerton Heritage Arcades Nearby',
        vibeDescription: 'Watch rain showers from the historic colonnades of The Fullerton Hotel with warm kaya toast.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
        caption: 'Marina Bay Waterfront at Night',
        vibeDescription: 'Illuminated backdrop of Marina Bay Sands laser show beaming directly across the bay.'
      }
    ],
    ticketTiers: [
      {
        id: 'merlion-free',
        name: 'Public Waterfront Promenade Access',
        badge: '100% Free Public Sight',
        priceSGD: 'Free',
        childPriceSGD: 'Free',
        remainingSlots: 999,
        termsSummary: 'Zero admission fees • Open 24/7 • Public landmark',
        inclusions: [
          'Full access to Merlion pier and viewing platform',
          'Access to Jubilee Bridge and Fullerton Heritage promenade',
          'Free front-row viewing of nightly Spectra Light & Water Show'
        ]
      }
    ]
  },
  {
    id: 'singapore-botanic-gardens',
    name: 'Singapore Botanic Gardens (UNESCO Heritage)',
    category: 'Nature & Parks',
    neighborhood: 'Orchard',
    description: 'A 165-year-old tropical botanical garden and Singapore’s first UNESCO World Heritage Site. Features the National Orchid Garden with over 1,000 species.',
    imageUrl: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1000&q=80',
    rating: 4.9,
    reviewsCount: 75000,
    priceSGD: 'Free',
    childPriceSGD: 'Free',
    openingHours: '05:00 - 00:00 Daily (National Orchid Garden: 08:30 - 19:00, $15)',
    nearestMrt: {
      station: 'Botanic Gardens (CC19/DT9)',
      lineCode: 'CCL / DTL',
      exit: 'Exit A (Right at the Eco Garden entrance)',
      walkMinutes: 1,
    },
    isIndoor: false,
    crowdLevel: 'Low',
    bestTimeToVisit: '07:30 - 10:00 or 17:00 - 18:30 (Cooler morning breeze and birdsong)',
    highlights: ['National Orchid Garden', 'Swan Lake', 'Symphony Lake Pavillion', 'Ginger Garden & Rain Forest Trail'],
    insiderTip: 'Entry to the entire 82-hectare botanical park is free. Students and seniors get discounted entry to the VIP Orchid Garden.',
    coordinates: { lat: 1.3138, lng: 103.8159 },
    cancellationPolicy: 'Main garden is free. National Orchid Garden tickets fully refundable up to 24 hours prior.',
    dressCode: 'Comfortable outdoor attire. Insect repellent recommended for rainforest trails.',
    validityInfo: 'Park open from 5:00 AM to midnight daily. National Orchid Garden open 8:30 AM to 7:00 PM.',
    liveCapacity: {
      capacityPercentage: 25,
      status: 'Available Now',
      estimatedWaitMins: 0,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 12 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1000&q=80',
        caption: 'Morning Sunlight over Swan Lake',
        vibeDescription: 'Peaceful morning sun filtering through heritage rain trees with chirping sunbirds.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
        caption: 'Lush Tropical Canopy & Sheltered Pavilions',
        vibeDescription: 'Verdant green foliage glowing after rain showers with sheltered colonial gazebos.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1533552633747-118cb92828c1?auto=format&fit=crop&w=1000&q=80',
        caption: 'Twilight Symphony Lake Promenade',
        vibeDescription: 'Tranquil evening strolls along lantern-lit boardwalks with cool park breezes.'
      }
    ],
    ticketTiers: [
      {
        id: 'botanic-free-park',
        name: 'UNESCO Main Heritage Park Entry',
        badge: '100% Free Entry',
        priceSGD: 'Free',
        childPriceSGD: 'Free',
        remainingSlots: 999,
        termsSummary: 'Zero admission fees • Open 05:00 to midnight • UNESCO Heritage Site',
        inclusions: [
          'Access to all 82 hectares including Swan Lake, Symphony Lake & Ginger Garden',
          'Access to historic rainforest virgin jungle boardwalk trail',
          'Free picnic lawn access'
        ]
      },
      {
        id: 'botanic-orchid-garden',
        name: 'National Orchid Garden VIP Admission',
        badge: 'Top Botanical Exhibit',
        priceSGD: 15,
        childPriceSGD: 'Free',
        remainingSlots: 60,
        termsSummary: 'Free entry for children under 12 • 100% refundable up to 24h prior',
        inclusions: [
          'Entry to the world-famous collection of over 1,000 orchid species & 2,000 hybrids',
          'VIP Orchid Garden dedicated to world leaders and dignitaries',
          'Sembcorp Cool House featuring high-elevation rare cloud forest orchids'
        ]
      }
    ]
  },
  {
    id: 'sentosa-island-beaches',
    name: 'Sentosa Island (Siloso Beach & Palawan)',
    category: 'Entertainment',
    neighborhood: 'Sentosa',
    description: 'Singapore’s premier resort island featuring sun-drenched golden beaches, coastal beach clubs, suspension bridges to the Southernmost Point of Continental Asia, and mega thrill rides.',
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80',
    rating: 4.7,
    reviewsCount: 88000,
    priceSGD: 'Free',
    openingHours: '24 Hours Daily (Beach trams & activities run 09:00 - 21:00)',
    nearestMrt: {
      station: 'HarbourFront (NE1/CC29)',
      lineCode: 'NEL / CCL',
      exit: 'Exit E to VivoCity L3 (Board Sentosa Express or stroll boardwalk for free)',
      walkMinutes: 5,
    },
    isIndoor: false,
    crowdLevel: 'Moderate',
    bestTimeToVisit: '15:00 - 19:30 (Beach fun followed by sunset at Tanjong Beach Club)',
    highlights: ['Southernmost Point of Continental Asia bridge', 'Skyline Luge & Skyride', 'Siloso Beach Walk', 'Free Sentosa Beach Tram'],
    insiderTip: 'Walking across the Sentosa Boardwalk from VivoCity is free and scenic with travelators and shaded ocean views!',
    coordinates: { lat: 1.2494, lng: 103.8303 },
    cancellationPolicy: 'Free island boardwalk and beach entry. Activity tickets have instant mobile barcodes.',
    dressCode: 'Beachwear and casual summer attire.',
    validityInfo: 'Free beach trams run every 10-15 mins connecting Siloso, Palawan, and Tanjong beaches.',
    liveCapacity: {
      capacityPercentage: 52,
      status: 'Available Now',
      estimatedWaitMins: 0,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 6 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80',
        caption: 'Palawan Beach Coconut Palms & Lagoon',
        vibeDescription: 'Golden sand, turquoise lagoons, and suspension bridge to the Southernmost Point of Asia.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80',
        caption: 'Sheltered Beach Club Dining & Indoor Arcades',
        vibeDescription: 'Enjoy coconut smoothies under covered beach cabanas with relaxing rainfall sounds.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
        caption: 'Wings of Time Oceanic Fireworks Show',
        vibeDescription: 'Pyrotechnics, water jets, and lasers projected over open sea at Siloso Beach.'
      }
    ],
    ticketTiers: [
      {
        id: 'sentosa-free-island',
        name: 'Sentosa Free Boardwalk & Beach Access',
        badge: '100% Free Entry',
        priceSGD: 'Free',
        childPriceSGD: 'Free',
        remainingSlots: 999,
        termsSummary: 'Zero admission fees • Free intra-island beach tram rides included',
        inclusions: [
          'Free walk via covered Sentosa Boardwalk with ocean views',
          'Full access to Siloso, Palawan, and Tanjong beaches',
          'Access to Southernmost Point of Continental Asia suspension bridge'
        ]
      },
      {
        id: 'sentosa-skyline-luge',
        name: 'Skyline Luge (3 Rides) + Skyride Aerial Chairlift',
        badge: 'Top Adventure Pick',
        priceSGD: 34,
        childPriceSGD: 24,
        remainingSlots: 22,
        termsSummary: 'Direct turnstile scan • Helmets included • Operates in light rain',
        inclusions: [
          '3 thrilling gravity luge cart descents along purpose-built tracks',
          '3 scenic open-air Skyride chairlift rides over Sentosa jungle canopy',
          'Night Luge LED illuminated track access after 19:00'
        ]
      }
    ]
  },
  {
    id: 'universal-studios-singapore',
    name: 'Universal Studios Singapore (USS)',
    category: 'Entertainment',
    neighborhood: 'Sentosa',
    description: 'Southeast Asia’s first and only Universal Studios theme park featuring 6 themed zones, including Sci-Fi City with Battlestar Galactica, Ancient Egypt, and Minion Land.',
    imageUrl: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviewsCount: 92000,
    priceSGD: 83,
    childPriceSGD: 62,
    openingHours: '10:00 - 19:00 Daily',
    nearestMrt: {
      station: 'HarbourFront (NE1/CC29) -> Sentosa Express to Resorts World Station',
      lineCode: 'NEL / CCL',
      exit: 'Resorts World Station',
      walkMinutes: 3,
    },
    isIndoor: false,
    crowdLevel: 'Peak',
    bestTimeToVisit: 'Weekdays at 09:45 (Arrive right before opening to hit TRANSFORMERS The Ride first)',
    highlights: ['Battlestar Galactica: HUMAN vs CYLON dueling coasters', 'TRANSFORMERS The Ride: The Ultimate 3D Battle', 'Revenge of the Mummy', 'Jurassic Park Rapids Adventure'],
    insiderTip: 'Download the Universal Studios Singapore app to check real-time ride wait times and show schedules.',
    coordinates: { lat: 1.2540, lng: 103.8238 },
    cancellationPolicy: '100% full refund up to 24 hours prior to chosen date. Free date modification allowed.',
    dressCode: 'Comfortable walking shoes and lightweight summer clothing. Lockers available at high-thrill rides.',
    validityInfo: 'Direct turnstile mobile QR code scan. Hand stamp required for same-day re-entry.',
    liveCapacity: {
      capacityPercentage: 86,
      status: 'Peak Queue',
      estimatedWaitMins: 35,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 1 min ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80',
        caption: 'Universal Globe & Hollywood Boulevard',
        vibeDescription: 'Vibrant theme park atmosphere with character meet-and-greets and high-speed outdoor rollercoasters.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Indoor 3D Dark Rides & Sci-Fi City Shelters',
        vibeDescription: 'Major blockbuster rides (Transformers 3D, Mummy Dark Coaster, Sesame Street) are 100% fully indoor and rain-proof.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
        caption: 'New York City Lights & Neon Signs',
        vibeDescription: 'Illuminated retro cinema facades and sunset parades through themed streets.'
      }
    ],
    ticketTiers: [
      {
        id: 'uss-1day-standard',
        name: '1-Day All-Access Park Admission',
        badge: 'Official Admission',
        priceSGD: 83,
        childPriceSGD: 62,
        remainingSlots: 45,
        termsSummary: 'Instant barcode scan • All 6 zones & regular queue rides included',
        inclusions: [
          'Full-day admission to all themed zones and attractions',
          'All live street performances, character photo meets & stunt shows',
          'Free Universal Studios Singapore souvenir lanyard voucher'
        ]
      },
      {
        id: 'uss-express-pass',
        name: '1-Day Ticket + Universal Express Pass (Skip Queues)',
        badge: 'Saves 2-3 Hours',
        priceSGD: 145,
        childPriceSGD: 125,
        remainingSlots: 7,
        isFastSelling: true,
        termsSummary: 'Limited daily quota • Dedicated express lane at 10 participating rides',
        inclusions: [
          'Full 1-Day park admission ticket included',
          'One-time express skip-the-line access at each participating ride',
          'Includes Battlestar Galactica, Transformers 3D, and Revenge of the Mummy'
        ]
      }
    ]
  },
  {
    id: 'chinatown-buddha-tooth-temple',
    name: 'Buddha Tooth Relic Temple & Chinatown',
    category: 'Culture & Heritage',
    neighborhood: 'Chinatown',
    description: 'A stunning Tang Dynasty-styled Buddhist temple housing what is believed to be the Sacred Buddha Tooth Relic, set in the vibrant heart of Chinatown’s heritage shophouses.',
    imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviewsCount: 64000,
    priceSGD: 'Free',
    openingHours: '07:00 - 17:00 Daily (Relic Chamber: 09:00 - 17:00)',
    nearestMrt: {
      station: 'Maxwell (TE18) / Chinatown (NE4/DT19)',
      lineCode: 'TEL / NEL / DTL',
      exit: 'Maxwell Exit 2 or Chinatown Exit A',
      walkMinutes: 2,
    },
    isIndoor: true,
    crowdLevel: 'Moderate',
    bestTimeToVisit: '10:00 - 12:00 (Catch monk chanting rituals, then have lunch at Maxwell Food Centre across the street)',
    highlights: ['100% Solid Gold Sacred Stupa', 'Rooftop Pagoda & Vairocana Prayer Wheel', 'Buddhist Culture Museum on 3rd floor', 'Free vegetarian meals in basement'],
    insiderTip: 'Modest dress is required (shoulders and knees covered). Free sarongs and shawls are provided at the entrance.',
    coordinates: { lat: 1.2815, lng: 103.8443 },
    cancellationPolicy: 'Sacred temple & cultural site. 100% free admission.',
    dressCode: 'Strict modest dress: Shoulders and knees must be covered. Free sarongs available at main entrance.',
    validityInfo: 'Open daily 7am - 5pm. Relic chamber on 4th floor accessible 9am - 5pm.',
    liveCapacity: {
      capacityPercentage: 40,
      status: 'Available Now',
      estimatedWaitMins: 0,
      dataSource: 'Computed Historical Peak Model',
      lastUpdated: 'Updated 15 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80',
        caption: 'Tang Dynasty Crimson Architecture',
        vibeDescription: 'Brilliant red and gold lacquered wood glowing under bright Chinatown skies.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Peaceful Incense Halls & Rain Covered Shophouse Arcades',
        vibeDescription: 'Soothing aroma of sandalwood incense with chanting monks while rain trickles down Chinatown eaves.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1533552633747-118cb92828c1?auto=format&fit=crop&w=1000&q=80',
        caption: 'Chinatown Red Lantern Street Canopy',
        vibeDescription: 'Hundreds of traditional glowing red silk lanterns hanging across South Bridge Road.'
      }
    ],
    ticketTiers: [
      {
        id: 'temple-free',
        name: 'Temple, Museum & Rooftop Stupa Entry',
        badge: '100% Free Entry',
        priceSGD: 'Free',
        childPriceSGD: 'Free',
        remainingSlots: 999,
        termsSummary: 'Zero admission fees • Open to all visitors of all backgrounds',
        inclusions: [
          'Full access to 1st-floor Main Hall & 100 Solid Gold Sacred Stupa chamber',
          '3rd-floor Buddhist Culture Museum & Sacred Relic artifact galleries',
          'Rooftop Orchid Garden & Vairocana Prayer Wheel'
        ]
      }
    ]
  },
  {
    id: 'kampong-glam-haji-lane',
    name: 'Kampong Glam, Sultan Mosque & Haji Lane',
    category: 'Culture & Heritage',
    neighborhood: 'Kampong Glam',
    description: 'Singapore’s historic Muslim quarter blending the majestic golden dome of Sultan Mosque with vibrant street art, hipster indie boutiques, and Turkish cafes along Haji Lane.',
    imageUrl: 'https://images.unsplash.com/photo-1533552633747-118cb92828c1?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviewsCount: 52000,
    priceSGD: 'Free',
    openingHours: 'Shops: 11:00 - 21:00; Sultan Mosque: 10:00 - 12:00, 14:00 - 16:00 (Sat-Thu)',
    nearestMrt: {
      station: 'Bugis (EW12/DT14) / Jalan Besar (DT22)',
      lineCode: 'EWL / DTL',
      exit: 'Bugis Exit B',
      walkMinutes: 5,
    },
    isIndoor: false,
    crowdLevel: 'Moderate',
    bestTimeToVisit: '16:00 - 20:00 (Catch street art in golden light, then enjoy live music and Turkish tea)',
    highlights: ['Sultan Mosque golden dome (built with glass bottle bases donated by poor Muslims)', 'Haji Lane vibrant murals & selfie cafes', 'Arab Street textile & perfume shops', 'Singapore Zam Zam famous Murtabak across the road'],
    insiderTip: 'Try traditional Teh Tarik (pulled milk tea) at Bhai Sarbat on Baghdad Street for only $1.40!',
    coordinates: { lat: 1.3023, lng: 103.8590 },
    cancellationPolicy: 'Heritage neighborhood and mosque visit are 100% free of charge.',
    dressCode: 'For Sultan Mosque interior: Long pants/skirts and covered shoulders. Free robes provided at entrance.',
    validityInfo: 'Shops and cafes open throughout afternoon and evening until late night.',
    liveCapacity: {
      capacityPercentage: 48,
      status: 'Available Now',
      estimatedWaitMins: 0,
      dataSource: 'Computed Historical Peak Model',
      lastUpdated: 'Updated 8 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1533552633747-118cb92828c1?auto=format&fit=crop&w=1000&q=80',
        caption: 'Golden Dome of Sultan Mosque in Sunshine',
        vibeDescription: 'Palm-lined Muscat Street framing the shining gold domes with lively sidewalk artisan stalls.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80',
        caption: 'Turkish Cafes & Aromatic Coffee Arcades',
        vibeDescription: 'Cozy up with warm Turkish sand-brewed coffee and apple tea beneath colorful shaded awnings.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1000&q=80',
        caption: 'Haji Lane Street Art by Fairy Lights',
        vibeDescription: 'Acoustic guitar tunes and fairy lights illuminating huge murals across conserved 1920s shophouses.'
      }
    ],
    ticketTiers: [
      {
        id: 'kampong-free',
        name: 'Kampong Glam & Sultan Mosque Heritage Walk',
        badge: '100% Free Entry',
        priceSGD: 'Free',
        childPriceSGD: 'Free',
        remainingSlots: 999,
        termsSummary: 'Zero admission fees • Open daily • Historic conservation area',
        inclusions: [
          'Self-guided walking trail of historic Haji Lane and Arab Street',
          'Free entry to Sultan Mosque prayer hall during visitor visiting hours',
          'Access to famous street art murals along Gelam Gallery'
        ]
      }
    ]
  },
  {
    id: 'artscience-museum',
    name: 'ArtScience Museum (Future World)',
    category: 'Museums',
    neighborhood: 'Marina Bay',
    description: 'The iconic lotus-shaped architectural marvel at Marina Bay hosting "Future World: Where Art Meets Science" created with teamLab, featuring interactive digital art installations.',
    imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1000&q=80',
    rating: 4.7,
    reviewsCount: 48000,
    priceSGD: 25,
    childPriceSGD: 20,
    openingHours: '10:00 - 19:00 Daily',
    nearestMrt: {
      station: 'Bayfront (CE1/DT16)',
      lineCode: 'DTL / CCL',
      exit: 'Exit D',
      walkMinutes: 7,
    },
    isIndoor: true,
    crowdLevel: 'Busy',
    bestTimeToVisit: 'Morning slots (10:00) or during afternoon tropical rainstorms',
    highlights: ['teamLab Crystal Universe installation', 'Sketch Aquarium interactive drawing scanner', 'Lotus petal architectural reflection pool', 'Rotating international exhibitions'],
    insiderTip: 'Wear white or light-colored clothes so the dynamic digital light projections display vibrantly on you in photos.',
    coordinates: { lat: 1.2863, lng: 103.8593 },
    cancellationPolicy: '100% refund up to 24h before your booked time slot. Free time slot rescheduling.',
    dressCode: 'Light-colored clothes recommended for crystal projection photography.',
    validityInfo: 'Timed entry ticket. Please arrive at least 10 minutes prior to slot.',
    liveCapacity: {
      capacityPercentage: 72,
      status: 'Fast Selling',
      estimatedWaitMins: 10,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 3 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Iconic Lotus Structure Reflecting Marina Bay',
        vibeDescription: 'Sculptural lotus petals surrounded by blooming floating water lilies under clear skies.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
        caption: 'Rain Channeling Lotus Oculus & Future World',
        vibeDescription: 'Rainwater cascades through the center of the lotus into a 35m indoor pool while you enjoy digital art.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
        caption: 'Architectural Light Projections & Night Reflections',
        vibeDescription: 'Lotus petals glowing with illuminated digital artworks against the dark bay.'
      }
    ],
    ticketTiers: [
      {
        id: 'asm-future-world',
        name: 'Future World: Where Art Meets Science (teamLab)',
        badge: 'Most Popular',
        priceSGD: 25,
        childPriceSGD: 20,
        remainingSlots: 18,
        termsSummary: 'Timed entry QR pass • 100% refundable up to 24h prior',
        inclusions: [
          'Full admission to permanent Future World teamLab installation',
          'Interactive Crystal Universe and Sketch Aquarium scanners',
          'Access to City in A Garden and Park interactive zones'
        ]
      },
      {
        id: 'asm-all-exhibitions',
        name: 'All-Access Combo: Future World + Special Feature Exhibition',
        badge: 'Best Value',
        priceSGD: 38,
        childPriceSGD: 28,
        remainingSlots: 12,
        termsSummary: 'Valid for all open galleries in ArtScience Museum on chosen date',
        inclusions: [
          'Entry to Future World (teamLab)',
          'Entry to rotating international blockbuster special exhibition',
          'Curated exhibition brochure & digital audio commentary'
        ]
      }
    ]
  },
  {
    id: 'singapore-night-safari',
    name: 'Mandai Wildlife Reserve (Night Safari & Zoo)',
    category: 'Nature & Parks',
    neighborhood: 'Mandai',
    description: 'The world’s very first nocturnal wildlife park. Home to over 900 nocturnal animals from across the globe in open-air naturalistic habitats accessible by guided tram and walking trails.',
    imageUrl: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviewsCount: 82000,
    priceSGD: 55,
    childPriceSGD: 38,
    openingHours: '19:15 - 00:00 Daily (Last entry 23:15)',
    nearestMrt: {
      station: 'Khatib (NS14) -> Mandai Khatib Shuttle ($1)',
      lineCode: 'NSL',
      exit: 'Exit A to Mandai Shuttle Bus Bay',
      walkMinutes: 2,
    },
    isIndoor: false,
    crowdLevel: 'Busy',
    bestTimeToVisit: 'Book the 19:15 first entry slot to maximize walking trail exploration',
    highlights: ['Guided Safari Tram Ride with audio commentary', 'Fishing Cat & Leopard Walking Trails', 'Creatures of the Night live presentation', 'Malayan Tapir & Asian Elephants'],
    insiderTip: 'Do NOT use camera flash as it blinds the animals and flash photography is strictly prohibited.',
    coordinates: { lat: 1.4022, lng: 103.7881 },
    cancellationPolicy: '100% full refund up to 24 hours prior. Operates in light rain with covered trams.',
    dressCode: 'Comfortable outdoor walking shoes, light clothing, and insect repellent.',
    validityInfo: 'Timed admission entry slot. Direct turnstile barcode scan.',
    liveCapacity: {
      capacityPercentage: 88,
      status: 'Sold Out for Afternoon Slot',
      estimatedWaitMins: 20,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 5 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1000&q=80',
        caption: 'Mandai Rainforest Canopy by Dusk',
        vibeDescription: 'Tropical jungle surroundings as twilight settles over Mandai Lake.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80',
        caption: 'Covered Safari Trams with Rainforest Mist',
        vibeDescription: 'Sheltered safari tram ride through the damp nocturnal jungle with active rainforest animals.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1000&q=80',
        caption: 'Nocturnal Moonlight Lighting & Safari Tram',
        vibeDescription: 'Specially engineered subtle moonlighting designed not to disturb nocturnal wildlife behaviors.'
      }
    ],
    ticketTiers: [
      {
        id: 'mandai-night-standard',
        name: 'Night Safari Standard Admission + Tram Ride',
        badge: 'Includes Tram',
        priceSGD: 55,
        childPriceSGD: 38,
        remainingSlots: 14,
        isFastSelling: true,
        termsSummary: 'Includes complete guided tram loop with live/audio commentary • 100% refundable up to 24h prior',
        inclusions: [
          'Full-park admission to Night Safari',
          'Unlimited guided Safari Tram rides with multi-language audio',
          'Access to all 4 walking trails: Fishing Cat, Leopard, East Lodge, and Wallaby',
          'Creatures of the Night presentation seat reservation'
        ]
      },
      {
        id: 'mandai-twin-pass',
        name: 'Mandai 2-Park Pass: Singapore Zoo + Night Safari',
        badge: 'Save $25 SGD',
        priceSGD: 86,
        childPriceSGD: 60,
        remainingSlots: 20,
        termsSummary: 'Visit both parks on same day or within 7 consecutive days • Instant QR scan',
        inclusions: [
          'Full day admission to world-famous open-concept Singapore Zoo',
          'Evening admission + tram ride to Night Safari',
          'Complimentary shuttle bus connection between Mandai parks'
        ]
      }
    ]
  },
  {
    id: 'clarke-quay-river-cruise',
    name: 'Clarke Quay & Singapore River Cruise',
    category: 'Entertainment',
    neighborhood: 'Civic District',
    description: 'Historic riverside commercial quay now buzzing with pastel shophouse bistros, live entertainment, and traditional bumboat cruises tracing Singapore’s maritime history.',
    imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80',
    rating: 4.7,
    reviewsCount: 41000,
    priceSGD: 28,
    childPriceSGD: 18,
    openingHours: '13:00 - 22:00 Daily (Bumboats run every 30 mins)',
    nearestMrt: {
      station: 'Clarke Quay (NE5) / Fort Canning (DT20)',
      lineCode: 'NEL / DTL',
      exit: 'Clarke Quay Exit G or Fort Canning Exit A',
      walkMinutes: 3,
    },
    isIndoor: false,
    crowdLevel: 'Moderate',
    bestTimeToVisit: '19:00 - 21:00 (Enjoy river breeze as bridges and Marina Bay skyline light up)',
    highlights: ['40-minute traditional electric bumboat tour', 'Marina Bay & Merlion water views', 'Historic Anderson and Cavenagh Bridges', 'Nightlife dining along Read Street'],
    insiderTip: 'Sit at the open-air stern (back) of the electric bumboat for unobstructed 360 photography.',
    coordinates: { lat: 1.2905, lng: 103.8467 },
    cancellationPolicy: '100% full refund up to 24 hours prior. Operates in light showers with sheltered cabin.',
    dressCode: 'Casual wear.',
    validityInfo: 'Flexible departure every 30 minutes from Clarke Quay Jetty.',
    liveCapacity: {
      capacityPercentage: 55,
      status: 'Available Now',
      estimatedWaitMins: 5,
      dataSource: 'Real-time NEA/STB Sensor Feed',
      lastUpdated: 'Updated 7 mins ago'
    },
    weatherPhotos: [
      {
        weatherCondition: 'Sunny Day',
        imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80',
        caption: 'Historic Pastel Shophouses by River',
        vibeDescription: 'Sunny cruise past conserved 19th-century godowns and bridges along Singapore River.'
      },
      {
        weatherCondition: 'Rainy / Cosy',
        imageUrl: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1000&q=80',
        caption: 'Sheltered Bumboat Cabins & Riverside Awnings',
        vibeDescription: 'Covered seating inside traditional wooden bumboats keeping you dry while cruising past riverside bistros.'
      },
      {
        weatherCondition: 'Night Illumination',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=1000&q=80',
        caption: 'Marina Bay Skyline from the Water at Night',
        vibeDescription: 'Glittering evening cruise under illuminated historical bridges out into the open bay.'
      }
    ],
    ticketTiers: [
      {
        id: 'river-cruise-standard',
        name: '40-Minute Singapore River & Marina Bay Bumboat Cruise',
        badge: 'Most Popular',
        priceSGD: 28,
        childPriceSGD: 18,
        remainingSlots: 30,
        termsSummary: 'Flexible board time • Instant mobile QR code • Departures every 30 mins',
        inclusions: [
          'Full 40-minute scenic cruise from Clarke Quay out into Marina Bay',
          'Water views of Merlion, Marina Bay Sands, Fullerton Hotel, and Esplanade',
          'Audio commentary on Singapore’s river trading history'
        ]
      }
    ]
  }
];

export const SINGAPORE_BUNDLE_PASSES: BundlePass[] = [
  {
    id: 'bundle-marina-bay-duo',
    title: 'Marina Bay Iconic Duo (Gardens by the Bay + SkyPark)',
    subtitle: 'Twin Domes + 57th Floor Observation Deck in one pass',
    badge: 'Save 22% • Most Popular',
    categoryTag: 'Iconic Skyline',
    originalPriceSGD: 64,
    bundlePriceSGD: 50,
    savingsSGD: 14,
    includedAttractions: [
      {
        id: 'gardens-by-the-bay',
        name: 'Gardens by the Bay (Cloud Forest & Flower Dome)',
        neighborhood: 'Marina Bay',
        imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'marina-bay-sands-skypark',
        name: 'MBS SkyPark Observation Deck (57th Floor)',
        neighborhood: 'Marina Bay',
        imageUrl: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=600&q=80'
      }
    ],
    plainLanguageTerms: {
      qualifies: 'Qualifies: Any 1 Adult traveler. Valid for 30 consecutive days from first turnstile scan.',
      cancellation: '100% refundable anytime before the first attraction barcode is scanned.',
      redemption: 'Direct contactless mobile barcode scan at both entry turnstiles. No physical ticket exchange.',
      inclusions: [
        'Full admission to Cloud Forest & Flower Dome conservatories',
        'Direct express elevator to MBS SkyPark 57th-floor observation deck',
        'Same-day or split across different days within 30 days'
      ]
    }
  },
  {
    id: 'bundle-rain-proof-cultural',
    title: 'Rain-Proof Culture & Future Arts Pass',
    subtitle: 'ArtScience Museum + Buddha Tooth Relic Temple + Jewel Changi',
    badge: 'Zero Weather Stress • 100% Indoor A/C',
    categoryTag: 'Spontaneous / Low Planning',
    originalPriceSGD: 45,
    bundlePriceSGD: 25,
    savingsSGD: 20,
    includedAttractions: [
      {
        id: 'artscience-museum',
        name: 'ArtScience Museum (Future World: teamLab)',
        neighborhood: 'Marina Bay',
        imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chinatown-buddha-tooth-temple',
        name: 'Buddha Tooth Relic Temple & Museum',
        neighborhood: 'Chinatown',
        imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'jewel-changi-airport',
        name: 'Jewel Changi 40m Rain Vortex & Forest Valley',
        neighborhood: 'Changi',
        imageUrl: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=600&q=80'
      }
    ],
    plainLanguageTerms: {
      qualifies: 'Qualifies: Solo, couples, or families looking for guaranteed cool air-conditioned comfort during afternoon tropical rains.',
      cancellation: '100% refundable up to 24h prior to selected ArtScience Museum time slot.',
      redemption: 'Mobile QR code for ArtScience Museum + free walk-in for Temple & Jewel.',
      inclusions: [
        'teamLab Future World permanent interactive digital exhibition pass',
        'Free curated Chinatown cultural trail guide map download',
        'Complimentary baggage storage discount voucher at Jewel Changi'
      ]
    }
  },
  {
    id: 'bundle-wildlife-nature',
    title: 'UNESCO Green & Nocturnal Wildlife Pass',
    subtitle: 'Singapore Botanic Gardens + Mandai Night Safari with Tram',
    badge: 'Save $20 SGD • Nature Lover',
    categoryTag: 'Nature & Outdoors',
    originalPriceSGD: 70,
    bundlePriceSGD: 55,
    savingsSGD: 15,
    includedAttractions: [
      {
        id: 'singapore-botanic-gardens',
        name: 'Singapore Botanic Gardens & National Orchid Garden',
        neighborhood: 'Orchard',
        imageUrl: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'singapore-night-safari',
        name: 'Mandai Night Safari + Guided Tram Tour',
        neighborhood: 'Mandai',
        imageUrl: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=600&q=80'
      }
    ],
    plainLanguageTerms: {
      qualifies: 'Qualifies: Valid for 1 Adult entry. Child bundle passes also available with 30% reduction.',
      cancellation: '100% full refund up to 24h before your booked Night Safari tram date.',
      redemption: 'Direct QR turnstile entry at Night Safari. Open walk-in at Botanic Gardens.',
      inclusions: [
        'Complete National Orchid Garden VIP admission ticket included',
        'Night Safari admission + unlimited guided safari tram loop with audio',
        'Free Mandai Khatib shuttle bus roundtrip transfer voucher'
      ]
    }
  },
  {
    id: 'bundle-spontaneous-hopper',
    title: 'Spontaneous Lion City Hopper (Low-Planning Favorite)',
    subtitle: 'River Cruise + Merlion Promenade + Kampong Glam & Haji Lane',
    badge: 'Fast & Easy • Zero Stress',
    categoryTag: 'Spontaneous / Low Planning',
    originalPriceSGD: 42,
    bundlePriceSGD: 26,
    savingsSGD: 16,
    includedAttractions: [
      {
        id: 'clarke-quay-river-cruise',
        name: 'Singapore River & Marina Bay Bumboat Cruise',
        neighborhood: 'Civic District',
        imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'merlion-park',
        name: 'Merlion Park & Waterfront Bay Walk',
        neighborhood: 'Civic District',
        imageUrl: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'kampong-glam-haji-lane',
        name: 'Kampong Glam & Haji Lane Street Art Discovery',
        neighborhood: 'Kampong Glam',
        imageUrl: 'https://images.unsplash.com/photo-1533552633747-118cb92828c1?auto=format&fit=crop&w=600&q=80'
      }
    ],
    plainLanguageTerms: {
      qualifies: 'Qualifies: Anyone who wants a flexible, zero-stress day in Singapore without rigid timed bookings.',
      cancellation: '100% flexible refund anytime before scanning onto the bumboat.',
      redemption: 'Simply hop on any bumboat at Clarke Quay jetty every 30 minutes with your digital barcode.',
      inclusions: [
        'Full 40-minute scenic electric bumboat cruise past colonial bridges & Merlion',
        'Free curated Singlish & Foodie audio walking trail guide',
        'Complimentary Teh Tarik drink voucher at Haji Lane partner stall'
      ]
    }
  }
];

export const FAMOUS_HAWKER_CENTRES: HawkerCentre[] = [
  {
    id: 'maxwell-food-centre',
    name: 'Maxwell Food Centre',
    neighborhood: 'Chinatown',
    address: '1 Kadayanallur St, Singapore 069184',
    nearestMrt: {
      station: 'Maxwell (TE18)',
      lineCode: 'TEL',
      exit: 'Exit 2 (Right across the street)',
      walkMinutes: 1,
    },
    openingHours: '08:00 - 02:00 Daily (Individual stalls vary)',
    stallsCount: 100,
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
    description: 'One of Singapore’s most celebrated hawker centres, located right across from Buddha Tooth Relic Temple. Legendary home of Michelin Bib Gourmand chicken rice.',
    famousStalls: [
      {
        name: 'Tian Tian Hainanese Chicken Rice',
        dish: 'Hainanese Chicken Rice',
        stallNumber: '#01-10/11',
        priceRange: '$4.50 - $8.50 SGD',
        isMichelin: true,
        rating: 4.8,
        tips: 'Anthony Bourdain famously praised their fragrant, chicken-stock-infused rice. Expect a 20-30 min queue between 11:30 - 13:30.'
      },
      {
        name: 'Ah Tai Hainanese Chicken Rice',
        dish: 'Steamed Chicken Rice',
        stallNumber: '#01-07',
        priceRange: '$4.00 - $7.00 SGD',
        rating: 4.7,
        tips: 'Founded by the former head chef of Tian Tian with virtually no queue and equally succulent chicken!'
      },
      {
        name: 'Zhen Zhen Porridge',
        dish: 'Century Egg & Shredded Chicken Porridge',
        stallNumber: '#01-54',
        priceRange: '$3.50 - $5.00 SGD',
        rating: 4.7,
        tips: 'Silky smooth Cantonese-style congee topped with crispy youtiao and spring onions.'
      },
      {
        name: 'Old Nyonya',
        dish: 'Laksa & Curry Chicken',
        stallNumber: '#01-04',
        priceRange: '$5.00 - $6.50 SGD',
        isMichelin: true,
        rating: 4.8,
        tips: 'Rich coconut broth with cockles and tofu puffs.'
      }
    ]
  },
  {
    id: 'lau-pa-sat-satay-street',
    name: 'Lau Pa Sat & Satay Street',
    neighborhood: 'Downtown / Marina Bay',
    address: '18 Raffles Quay, Singapore 048582',
    nearestMrt: {
      station: 'Telok Ayer (DT18) / Raffles Place (NS26/EW14)',
      lineCode: 'DTL / NSL / EWL',
      exit: 'Telok Ayer Exit A or Downtown Exit E',
      walkMinutes: 3,
    },
    openingHours: 'Open 24 Hours (Satay Street closes public road from 19:00 nightly)',
    stallsCount: 80,
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    description: 'A Victorian cast-iron architectural masterpiece from 1894 nestled amidst futuristic CBD skyscrapers. Every evening at 7 PM, Boon Tat Street closes to traffic and turns into an atmospheric open-air Satay BBQ party.',
    famousStalls: [
      {
        name: 'Satay Stall 7 & 8',
        dish: 'Chicken, Mutton, Beef & Tiger Prawn Satay with Peanut Sauce',
        stallNumber: 'Satay Street Outdoors',
        priceRange: '$0.90/stick (Platters $18 - $42 SGD)',
        isHalal: true,
        rating: 4.8,
        tips: 'Charcoal-grilled over blazing embers; dip with thick pineapple peanut gravy and compressed rice cakes (ketupat).'
      },
      {
        name: 'Seng Kee Local Delights',
        dish: 'Fried Carrot Cake (Black & White)',
        stallNumber: '#01-38',
        priceRange: '$4.50 - $6.00 SGD',
        rating: 4.6,
        tips: 'Get the "Yuan Yang" combo to taste both savory white and sweet dark sauce versions.'
      },
      {
        name: 'Butter & Bean',
        dish: 'Traditional Kopi O & Kaya Butter Toast',
        stallNumber: '#01-14',
        priceRange: '$1.80 - $4.00 SGD',
        rating: 4.7,
        tips: 'Dip crispy charcoal-toasted bread into soft-boiled eggs with dark soya sauce and white pepper.'
      }
    ]
  },
  {
    id: 'newton-food-centre',
    name: 'Newton Food Centre',
    neighborhood: 'Orchard / Newton',
    address: '500 Clemenceau Ave N, Singapore 229495',
    nearestMrt: {
      station: 'Newton (NS21/DT11)',
      lineCode: 'NSL / DTL',
      exit: 'Exit B',
      walkMinutes: 2,
    },
    openingHours: '12:00 - 02:00 Daily (Best bustling from 18:00)',
    stallsCount: 83,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    description: 'The famous open-air hawker centre featured in "Crazy Rich Asians". Renowned for sizzling seafood feasts, chilli crab, sambal stingray, and tiger beer under the stars.',
    famousStalls: [
      {
        name: 'Alliance Seafood',
        dish: 'Chilli Crab & Cereal Prawns',
        stallNumber: '#01-27',
        priceRange: '$40 - $70 SGD / kg',
        isMichelin: true,
        rating: 4.7,
        tips: 'Michelin Bib Gourmand winner. Order fried mantou buns to mop up the spicy, egg-ribboned chilli gravy!'
      },
      {
        name: 'Heng Carrot Cake',
        dish: 'Fried Radish Cake with Eggs',
        stallNumber: '#01-28',
        priceRange: '$5.00 - $8.00 SGD',
        isMichelin: true,
        rating: 4.8,
        tips: 'Handmade radish steamed in-house and pan-fried with garlic and preserved radish (chai poh).'
      },
      {
        name: 'Kwee Heng Duck Rice',
        dish: 'Braised Teochew Boneless Duck Rice',
        stallNumber: '#01-13',
        priceRange: '$5.00 - $7.00 SGD',
        rating: 4.6,
        tips: 'Tender braised duck drizzled with fragrant herbal dark gravy.'
      }
    ]
  },
  {
    id: 'old-airport-road-food-centre',
    name: 'Old Airport Road Food Centre',
    neighborhood: 'Geylang / Kallang',
    address: '51 Old Airport Rd, Singapore 390051',
    nearestMrt: {
      station: 'Dakota (CC8)',
      lineCode: 'CCL',
      exit: 'Exit B',
      walkMinutes: 3,
    },
    openingHours: '06:00 - 23:00 Daily',
    stallsCount: 168,
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=80',
    description: 'Consistently voted by Singapore locals as the #1 best all-around hawker centre on the island with the highest density of award-winning stalls.',
    famousStalls: [
      {
        name: 'Nam Sing Hokkien Fried Mee',
        dish: 'Yellow & Rice Noodles in Rich Prawn Broth',
        stallNumber: '#01-32',
        priceRange: '$5.00 - $9.00 SGD',
        rating: 4.8,
        tips: 'Famous for using fresh cut red chillies rather than sambal to preserve the pure sweetness of the seafood stock.'
      },
      {
        name: 'Lao Fu Zi Fried Kway Teow',
        dish: 'Char Kway Teow with Cockles & Lap Cheong',
        stallNumber: '#01-12',
        priceRange: '$5.00 - $8.00 SGD',
        isMichelin: true,
        rating: 4.7,
        tips: 'Mastery of "Wok Hei" (breath of the wok) smoky char aroma.'
      },
      {
        name: '51 Soya Bean',
        dish: 'Chilled Almond & Soya Bean Curd (Tau Huay)',
        stallNumber: '#01-72',
        priceRange: '$1.80 - $2.50 SGD',
        rating: 4.9,
        tips: 'Melts in your mouth like silky custard pudding.'
      }
    ]
  }
];

export const SINGAPORE_DISHES: SingaporeDish[] = [
  {
    id: 'hainanese-chicken-rice',
    name: 'Hainanese Chicken Rice',
    chineseName: '海南鸡饭',
    category: 'Rice',
    description: 'Singapore’s undisputed national dish. Poached succulent chicken served with fragrant oily rice cooked in chicken broth, ginger, and pandan leaves, accompanied by fiery chilli sauce, ginger paste, and dark sweet soya sauce.',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
    typicalPriceSGD: '$4.50 - $8.00',
    tasteProfile: 'Fragrant, savory, silky chicken texture with zesty garlic-lime chilli kick',
    isHalalOption: true,
    isVegetarianOption: false,
    spicyLevel: 1,
    bestWhereToEat: ['Tian Tian (Maxwell #01-10)', 'Boon Tong Kee (Balestier)', 'Loy Kee Chicken Rice', 'Tong Fong Fatt'],
    eatingEtiquette: 'Drizzle a spoonful of dark soya sauce over the rice and dip chicken slices into the chilli and ginger saucer.'
  },
  {
    id: 'singapore-chilli-crab',
    name: 'Singapore Chilli & Black Pepper Crab',
    chineseName: '辣椒螃蟹 / 黑胡椒螃蟹',
    category: 'Seafood',
    description: 'World-famous Mud Crabs stir-fried in a rich, sweet, savory, and spicy tomato-chilli gravy bound with ribbons of whisked egg, or dry-tossed in pungent crushed Sarawak black peppercorns.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    typicalPriceSGD: '$50 - $95 / crab',
    tasteProfile: 'Sweet, tangy, mildly spicy with deep umami crustacean sweetness',
    isHalalOption: true,
    isVegetarianOption: false,
    spicyLevel: 2,
    bestWhereToEat: ['Jumbo Seafood (Riverside Point)', 'Long Beach Seafood (East Coast)', 'Alliance Seafood (Newton #01-27)', 'Mellben Seafood'],
    eatingEtiquette: 'Always order a basket of deep-fried golden Mantou buns to soak up every drop of the luxurious egg chilli gravy.'
  },
  {
    id: 'laksa-singapore',
    name: 'Katong Laksa',
    chineseName: '加东叻沙',
    category: 'Noodles',
    description: 'Thick rice vermicelli noodles bathed in a fragrant, spicy, coconut-milk broth infused with dried shrimp, lemongrass, and laksa leaves, topped with prawns, cockles, fishcake, and tofu puffs (tau pok).',
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=80',
    typicalPriceSGD: '$5.00 - $8.00',
    tasteProfile: 'Creamy coconut richness balanced by spicy sambal and fresh aromatic laksa leaves',
    isHalalOption: true,
    isVegetarianOption: false,
    spicyLevel: 2,
    bestWhereToEat: ['328 Katong Laksa (51 E Coast Rd)', 'Sungei Road Laksa (Jalan Berseh)', 'George’s Katong Laksa'],
    eatingEtiquette: 'In authentic Katong Laksa, noodles are pre-cut into short strands so you eat the entire bowl with just a soup spoon—no chopsticks required!'
  },
  {
    id: 'kaya-toast-soft-boiled-eggs',
    name: 'Kaya Butter Toast & Soft Boiled Eggs',
    chineseName: '咖椰牛油烤面包 / 半熟蛋',
    category: 'Snacks & Breakfast',
    description: 'The quintessential Singaporean breakfast. Charcoal-grilled or toasted crispy bread slathered with coconut-egg pandan jam (kaya) and thick slabs of cold salted butter, paired with two wobbly soft-boiled eggs and hot Kopi.',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
    typicalPriceSGD: '$3.50 - $5.50 (Set with Kopi)',
    tasteProfile: 'Sweet coconut jam paired with rich melting salted butter and crispy warm toast',
    isHalalOption: true,
    isVegetarianOption: true,
    spicyLevel: 0,
    bestWhereToEat: ['Ya Kun Kaya Toast (China Street heritage store)', 'Tong Ah Eating House (Keong Saik)', 'Killiney Kopitiam'],
    eatingEtiquette: 'Crack the two eggs into the saucer, add a few drops of thick dark soya sauce and a dash of white pepper, whisk gently with your spoon, and dip your toast directly into the creamy yolk mixture!'
  },
  {
    id: 'roti-prata-murtabak',
    name: 'Roti Prata & Singapore Murtabak',
    malayName: 'Roti Canai / Murtabak',
    tamilName: 'பரோட்டா',
    category: 'Snacks & Breakfast',
    description: 'Crispy, flaky South-Indian influenced flatbread expertly flipped in the air and griddled on a flat iron stove until golden. Served with rich fish or mutton curry, or stuffed with minced mutton/chicken and eggs (Murtabak).',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    typicalPriceSGD: '$1.50 (Plain) - $8.00 (Murtabak)',
    tasteProfile: 'Crisp buttery exterior with doughy fluffy interior, complemented by spiced curry',
    isHalalOption: true,
    isVegetarianOption: true,
    spicyLevel: 2,
    bestWhereToEat: ['Singapore Zam Zam (Opposite Sultan Mosque, est. 1908)', 'Mr and Mrs Mohgan’s Super Crispy Roti Prata', 'Springleaf Prata Place'],
    eatingEtiquette: 'Tear with your right hand and dip generously into the curry bowl. Try dipping plain prata in white sugar for a nostalgic sweet crunch.'
  },
  {
    id: 'bak-kut-teh',
    name: 'Bak Kut Teh (Pork Rib Soup)',
    chineseName: '肉骨茶',
    category: 'Soups & Stews',
    description: 'Tender, fall-off-the-bone meaty pork ribs simmered for hours in a clear, peppery garlic broth (Teochew style) with whole garlic cloves. Served with steamed white rice, youtiao dough fritters, and braised peanuts.',
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80',
    typicalPriceSGD: '$8.00 - $14.00',
    tasteProfile: 'Intensely peppery, warming garlic kick, soothing on rainy days',
    isHalalOption: false,
    isVegetarianOption: false,
    spicyLevel: 1,
    bestWhereToEat: ['Song Fa Bak Kut Teh (11 New Bridge Rd)', 'Founder Bak Kut Teh', 'Ng Ah Sio (Rangoon Rd)'],
    eatingEtiquette: 'Hawkers will continuously top up your soup bowl with boiling hot peppery broth for free! Dip the crispy youtiao into the soup.'
  }
];

export const MRT_STATIONS: MrtStation[] = [
  { code: 'NS24/NE6/CC1', name: 'Dhoby Ghaut', lines: ['NS', 'NE', 'CC'], lineCodes: ['NS24', 'NE6', 'CC1'], neighborhood: 'Orchard / Civic District', nearbyAttractions: ['Plaza Singapura', 'Fort Canning Park', 'National Museum'] },
  { code: 'NS26/EW14', name: 'Raffles Place', lines: ['NS', 'EW'], lineCodes: ['NS26', 'EW14'], neighborhood: 'CBD / Marina Bay', nearbyAttractions: ['Merlion Park', 'Fullerton Hotel', 'Lau Pa Sat', 'Singapore River'] },
  { code: 'CE1/DT16', name: 'Bayfront', lines: ['CC', 'DT'], lineCodes: ['CE1', 'DT16'], neighborhood: 'Marina Bay', nearbyAttractions: ['Marina Bay Sands', 'Gardens by the Bay', 'ArtScience Museum', 'The Shoppes'] },
  { code: 'TE22', name: 'Gardens by the Bay', lines: ['TEL'], lineCodes: ['TE22'], neighborhood: 'Marina South', nearbyAttractions: ['Flower Dome', 'Cloud Forest', 'Marina Barrage'] },
  { code: 'CG2', name: 'Changi Airport', lines: ['CG', 'EW'], lineCodes: ['CG2'], neighborhood: 'Changi', nearbyAttractions: ['Jewel Changi Rain Vortex', 'Terminal 1-4', 'Canopy Park'] },
  { code: 'NE1/CC29', name: 'HarbourFront', lines: ['NE', 'CC'], lineCodes: ['NE1', 'CC29'], neighborhood: 'Sentosa Gateway', nearbyAttractions: ['VivoCity', 'Sentosa Express Monorail', 'Cable Car to Mount Faber', 'Cruise Centre'] },
  { code: 'NE4/DT19', name: 'Chinatown', lines: ['NE', 'DT'], lineCodes: ['NE4', 'DT19'], neighborhood: 'Chinatown', nearbyAttractions: ['Buddha Tooth Relic Temple', 'Chinatown Street Market', 'Chinatown Complex Hawker'] },
  { code: 'TE18', name: 'Maxwell', lines: ['TEL'], lineCodes: ['TE18'], neighborhood: 'Chinatown / Tanjong Pagar', nearbyAttractions: ['Maxwell Food Centre', 'Buddha Tooth Relic Temple', 'Duxton Hill'] },
  { code: 'EW12/DT14', name: 'Bugis', lines: ['EW', 'DT'], lineCodes: ['EW12', 'DT14'], neighborhood: 'Bugis / Kampong Glam', nearbyAttractions: ['Bugis Street Market', 'Sultan Mosque', 'Haji Lane', 'National Library'] },
  { code: 'NE7/DT12', name: 'Little India', lines: ['NE', 'DT'], lineCodes: ['NE7', 'DT12'], neighborhood: 'Little India', nearbyAttractions: ['Tekka Centre', 'Sri Veeramakaliamman Temple', 'Mustafa Centre (24h)'] },
  { code: 'NS22/TE14', name: 'Orchard', lines: ['NS', 'TEL'], lineCodes: ['NS22', 'TE14'], neighborhood: 'Orchard', nearbyAttractions: ['ION Orchard', 'Ngee Ann City (Takashimaya)', 'Orchard Road Shopping Belt'] },
  { code: 'CC19/DT9', name: 'Botanic Gardens', lines: ['CC', 'DT'], lineCodes: ['CC19', 'DT9'], neighborhood: 'Bukit Timah', nearbyAttractions: ['Singapore Botanic Gardens', 'National Orchid Garden', 'Jacob Ballas Children Garden'] },
  { code: 'NS21/DT11', name: 'Newton', lines: ['NS', 'DT'], lineCodes: ['NS21', 'DT11'], neighborhood: 'Newton', nearbyAttractions: ['Newton Food Centre', 'Sheraton Towers'] },
  { code: 'NE5', name: 'Clarke Quay', lines: ['NE'], lineCodes: ['NE5'], neighborhood: 'Riverside', nearbyAttractions: ['Clarke Quay Riverfront', 'Singapore River Bumboats', 'Central Mall'] },
  { code: 'NS16', name: 'Ang Mo Kio', lines: ['NS'], lineCodes: ['NS16'], neighborhood: 'Heartlands', nearbyAttractions: ['Bishan-Ang Mo Kio Park', 'AMK Hub'] },
  { code: 'NS14', name: 'Khatib', lines: ['NS'], lineCodes: ['NS14'], neighborhood: 'North', nearbyAttractions: ['Mandai Wildlife Reserve Shuttle (Night Safari / Singapore Zoo)'] },
  { code: 'EW24/NS1', name: 'Jurong East', lines: ['EW', 'NS'], lineCodes: ['EW24', 'NS1'], neighborhood: 'West', nearbyAttractions: ['Science Centre Singapore', 'Westgate', 'JEM Mall', 'Jurong Lake Gardens'] },
  { code: 'CC8', name: 'Dakota', lines: ['CC'], lineCodes: ['CC8'], neighborhood: 'East Coast', nearbyAttractions: ['Old Airport Road Food Centre', 'Geylang River Park Connector'] }
];

export const SINGAPORE_TOWNS_WEATHER: WeatherTownData[] = [
  { town: 'Marina Bay / City', forecast: 'Fair (Day)', temperature: 31, humidity: 72, windSpeed: 14, psi: 42, uvIndex: 8 },
  { town: 'Sentosa & HarbourFront', forecast: 'Partly Cloudy', temperature: 30, humidity: 75, windSpeed: 16, psi: 38, uvIndex: 8 },
  { town: 'Changi & Jewel', forecast: 'Fair (Day)', temperature: 30, humidity: 74, windSpeed: 18, psi: 40, uvIndex: 7 },
  { town: 'Orchard & Tanglin', forecast: 'Light Rain', temperature: 28, humidity: 82, windSpeed: 10, psi: 44, uvIndex: 5 },
  { town: 'Chinatown & Outram', forecast: 'Partly Cloudy', temperature: 31, humidity: 73, windSpeed: 12, psi: 41, uvIndex: 7 },
  { town: 'Bugis & Kampong Glam', forecast: 'Fair (Day)', temperature: 31, humidity: 71, windSpeed: 13, psi: 43, uvIndex: 8 },
  { town: 'Mandai & Woodlands', forecast: 'Thundery Showers', temperature: 27, humidity: 88, windSpeed: 9, psi: 45, uvIndex: 4 },
  { town: 'Jurong & West Coast', forecast: 'Cloudy', temperature: 29, humidity: 79, windSpeed: 11, psi: 46, uvIndex: 6 },
  { town: 'Bukit Timah / Botanic', forecast: 'Light Rain', temperature: 28, humidity: 84, windSpeed: 8, psi: 39, uvIndex: 5 },
  { town: 'Katong & Bedok', forecast: 'Fair (Day)', temperature: 31, humidity: 70, windSpeed: 15, psi: 37, uvIndex: 8 }
];

export const CURATED_ITINERARIES: TripItinerary[] = [
  {
    id: '3-day-highlights',
    title: '3-Day Classic Singapore Highlights',
    durationDays: 3,
    targetPace: 'Balanced',
    travelerType: 'Couples',
    description: 'The definitive first-time visitor route balancing world-class architecture at Marina Bay, cultural heritage neighborhoods, award-winning street food, and lush tropical greenery.',
    days: [
      {
        dayNumber: 1,
        theme: 'Futuristic Marina Bay & Gardens by the Bay',
        stops: [
          { id: 'd1-s1', title: 'Morning walk at Merlion Park & Jubilee Bridge', category: 'Attraction', timeSlot: 'Morning', durationHours: 1.5, costSGD: 0, locationName: 'Merlion Park', nearestMrt: 'Raffles Place (NS26/EW14)', notes: 'Take classic souvenir photos with MBS across the bay before the sun gets too strong.' },
          { id: 'd1-s2', title: 'Lunch at Lau Pa Sat Hawker Centre', category: 'Food', timeSlot: 'Afternoon', durationHours: 1.5, costSGD: 12, locationName: 'Lau Pa Sat', nearestMrt: 'Telok Ayer (DT18)', notes: 'Try Chicken Rice or Fried Carrot Cake under the Victorian iron arches.' },
          { id: 'd1-s3', title: 'Explore Cloud Forest & Flower Dome', category: 'Attraction', timeSlot: 'Afternoon', durationHours: 3, costSGD: 32, locationName: 'Gardens by the Bay', nearestMrt: 'Gardens by the Bay (TE22)', notes: 'Cool down in the 23°C mist-filled conservatories with the 35m indoor waterfall.' },
          { id: 'd1-s4', title: 'Supertree Grove Garden Rhapsody Light Show', category: 'Activity', timeSlot: 'Evening', durationHours: 1.5, costSGD: 0, locationName: 'Supertree Grove', nearestMrt: 'Bayfront (DT16)', notes: 'Light show runs at 19:45 and 20:45. Lie down under the Supertrees on the lawn!' },
          { id: 'd1-s5', title: 'Marina Bay Sands SkyPark Observation Deck', category: 'Attraction', timeSlot: 'Night', durationHours: 1.5, costSGD: 32, locationName: 'MBS Tower 3', nearestMrt: 'Bayfront (CE1/DT16)', notes: 'Marvel at the 360-degree Singapore skyline at 200m above ground.' }
        ]
      },
      {
        dayNumber: 2,
        theme: 'Culture & Food Trails: Chinatown, Kampong Glam & Little India',
        stops: [
          { id: 'd2-s1', title: 'Kaya Toast & Kopi Breakfast at Ya Kun', category: 'Food', timeSlot: 'Morning', durationHours: 1, costSGD: 5, locationName: 'China Street Ya Kun', nearestMrt: 'Telok Ayer (DT18)', notes: 'Dip crispy coconut butter toast into soft-boiled eggs seasoned with dark soya sauce.' },
          { id: 'd2-s2', title: 'Buddha Tooth Relic Temple & Chinatown Streets', category: 'Attraction', timeSlot: 'Morning', durationHours: 2, costSGD: 0, locationName: 'Buddha Tooth Relic Temple', nearestMrt: 'Maxwell (TE18)', notes: 'Marvel at the solid gold stupa and visit the tranquil rooftop orchid garden.' },
          { id: 'd2-s3', title: 'Michelin Chicken Rice Lunch at Maxwell Food Centre', category: 'Food', timeSlot: 'Afternoon', durationHours: 1.5, costSGD: 8, locationName: 'Maxwell Food Centre', nearestMrt: 'Maxwell (TE18)', notes: 'Try Tian Tian Chicken Rice or Zhen Zhen Porridge.' },
          { id: 'd2-s4', title: 'Haji Lane Street Art & Sultan Mosque in Kampong Glam', category: 'Attraction', timeSlot: 'Afternoon', durationHours: 2.5, costSGD: 0, locationName: 'Kampong Glam', nearestMrt: 'Bugis (EW12/DT14)', notes: 'Explore boutique shops, colorful murals, and grab a chilled Turkish tea.' },
          { id: 'd2-s5', title: 'Dinner at Singapore Zam Zam (Murtabak) & Little India Walk', category: 'Food', timeSlot: 'Evening', durationHours: 2, costSGD: 10, locationName: 'Singapore Zam Zam', nearestMrt: 'Bugis (EW12)', notes: 'Feast on legendary crispy mutton murtabak with chicken curry gravy.' },
          { id: 'd2-s6', title: 'Singapore River Cruise at Clarke Quay', category: 'Activity', timeSlot: 'Night', durationHours: 1.5, costSGD: 28, locationName: 'Clarke Quay Jetty', nearestMrt: 'Clarke Quay (NE5)', notes: 'Bumboat ride along the historic riverbanks under illuminated bridges.' }
        ]
      },
      {
        dayNumber: 3,
        theme: 'Tropical Paradise, Sentosa & Jewel Rain Vortex',
        stops: [
          { id: 'd3-s1', title: 'Morning walk at UNESCO Singapore Botanic Gardens', category: 'Attraction', timeSlot: 'Morning', durationHours: 2.5, costSGD: 0, locationName: 'Botanic Gardens', nearestMrt: 'Botanic Gardens (CC19/DT9)', notes: 'Visit the National Orchid Garden with over 1,000 hybrid species.' },
          { id: 'd3-s2', title: 'Katong Laksa Lunch at East Coast Road', category: 'Food', timeSlot: 'Afternoon', durationHours: 1.5, costSGD: 8, locationName: '328 Katong Laksa', nearestMrt: 'Marine Parade (TE26)', notes: 'Eat with just a soup spoon; admire Peranakan colorful shophouse facades.' },
          { id: 'd3-s3', title: 'Sentosa Siloso Beach & Skyline Luge Rides', category: 'Activity', timeSlot: 'Afternoon', durationHours: 3.5, costSGD: 30, locationName: 'Sentosa Beach Station', nearestMrt: 'HarbourFront (NE1/CC29)', notes: 'Take the scenic chairlift up and gravity-steer down downhill tracks.' },
          { id: 'd3-s4', title: 'Chilli Crab Feast at Newton Food Centre', category: 'Food', timeSlot: 'Evening', durationHours: 2, costSGD: 45, locationName: 'Newton Food Centre', nearestMrt: 'Newton (NS21/DT11)', notes: 'Order chilli crab with deep-fried mantou buns and tiger prawn satay.' },
          { id: 'd3-s5', title: 'Jewel Changi Airport Rain Vortex & Canopy Park', category: 'Attraction', timeSlot: 'Night', durationHours: 2, costSGD: 0, locationName: 'Jewel Changi', nearestMrt: 'Changi Airport (CG2)', notes: 'End the trip admiring the world’s tallest indoor waterfall illuminated in colorful lights.' }
        ]
      }
    ]
  },
  {
    id: '2-day-foodie-trail',
    title: '2-Day Michelin & Hawker Gourmet Trail',
    durationDays: 2,
    targetPace: 'Relaxed',
    travelerType: 'Foodies',
    description: 'An immersive culinary pilgrimage through UNESCO-inscribed Singapore hawker centres, Michelin Bib Gourmand stalls, and traditional heritage coffee shops.',
    days: [
      {
        dayNumber: 1,
        theme: 'Chinatown, Old Airport Road & Satay Street BBQ',
        stops: [
          { id: 'f1-s1', title: 'Charcoal Kaya Toast & Soft Boiled Eggs at Tong Ah', category: 'Food', timeSlot: 'Morning', durationHours: 1.5, costSGD: 5, locationName: 'Tong Ah Eating House', nearestMrt: 'Maxwell (TE18)', notes: 'Order crispy thin toast with traditional Hainanese Kopi C Kosong.' },
          { id: 'f1-s2', title: 'Tian Tian Chicken Rice & Zhen Zhen Porridge at Maxwell', category: 'Food', timeSlot: 'Afternoon', durationHours: 2, costSGD: 12, locationName: 'Maxwell Food Centre', nearestMrt: 'Maxwell (TE18)', notes: 'Compare Tian Tian against Ah Tai stall side-by-side!' },
          { id: 'f1-s3', title: 'Nam Sing Hokkien Mee & Soya Beancurd at Old Airport Rd', category: 'Food', timeSlot: 'Evening', durationHours: 2, costSGD: 9, locationName: 'Old Airport Road', nearestMrt: 'Dakota (CC8)', notes: 'Taste sweet prawn stock wok-tossed with yellow noodles and fresh cut chilli.' },
          { id: 'f1-s4', title: 'Satay Street Feast at Lau Pa Sat', category: 'Food', timeSlot: 'Night', durationHours: 2.5, costSGD: 25, locationName: 'Lau Pa Sat Satay Street', nearestMrt: 'Telok Ayer (DT18)', notes: 'Feast on charcoal-grilled chicken and tiger prawn satay with iced sugarcane juice.' }
        ]
      },
      {
        dayNumber: 2,
        theme: 'Peranakan Laksa, Malay Nasi Padang & Newton Chilli Crab',
        stops: [
          { id: 'f2-s1', title: 'Roti Prata & Teh Tarik at Mr and Mrs Mohgan', category: 'Food', timeSlot: 'Morning', durationHours: 1.5, costSGD: 4, locationName: 'Joo Chiat Road', nearestMrt: 'Eunos (EW7)', notes: 'Famous crispy coin prata with aromatic mutton curry.' },
          { id: 'f2-s2', title: '328 Katong Laksa & Nyonya Kueh in Joo Chiat', category: 'Food', timeSlot: 'Afternoon', durationHours: 2, costSGD: 10, locationName: 'Katong', nearestMrt: 'Marine Parade (TE26)', notes: 'Rich coconut broth with cockles and spicy sambal.' },
          { id: 'f2-s3', title: 'Geylang Serai Nasi Padang or Zam Zam Murtabak', category: 'Food', timeSlot: 'Evening', durationHours: 2, costSGD: 12, locationName: 'Geylang Serai Market', nearestMrt: 'Paya Lebar (EW8/CC9)', notes: 'Beef rendang, sayur lodeh, and sambal goreng.' },
          { id: 'f2-s4', title: 'Alliance Seafood Chilli Crab & Sambal Stingray at Newton', category: 'Food', timeSlot: 'Night', durationHours: 2.5, costSGD: 50, locationName: 'Newton Food Centre', nearestMrt: 'Newton (NS21/DT11)', notes: 'Michelin Bib Gourmand chilli crab with fried golden mantou buns.' }
        ]
      }
    ]
  }
];

export const SINGLISH_DICTIONARY: SinglishTerm[] = [
  { word: 'Chope', literalMeaning: 'To reserve a seat in advance', usage: 'Crucial in hawker centres. Placing a packet of tissue paper or an umbrella on a table claims it while you order food.', example: 'Quick, chope that table with your tissue pack before someone sits there!', tone: 'Informal' },
  { word: 'Lah / Leh / Lor', literalMeaning: 'Sentence-ending conversational particles', usage: '"Lah" adds reassurance/emphasis. "Leh" expresses doubt or inquiry. "Lor" expresses resignation or obviousness.', example: 'Don’t worry lah, the MRT comes every 2 minutes lor!', tone: 'Emphasis' },
  { word: 'Dabao (打包)', literalMeaning: 'To takeaway / pack food to go', usage: 'Say this to hawkers when you want your meal in a takeaway box or bag instead of eating there.', example: 'Uncle, one chicken rice dabao please!', tone: 'Informal' },
  { word: 'Shiok', literalMeaning: 'Extreme satisfaction or deliciousness', usage: 'Expresses sheer pleasure, especially when eating incredible food or stepping into air-conditioning from the heat.', example: 'This chilli crab sauce is so shiok!', tone: 'Humorous' },
  { word: 'Makan', literalMeaning: 'To eat / have a meal (Malay origin)', usage: 'Universally used across all races in Singapore to invite friends to eat.', example: 'Have you makan already? Let’s go to Maxwell!', tone: 'Affectionate' },
  { word: 'Paiseh (不好意思)', literalMeaning: 'Embarrassed / shy / excuse me (Hokkien origin)', usage: 'Used to apologize politely or express humility when troubling someone.', example: 'Paiseh ah, can you tell me which MRT exit goes to the Merlion?', tone: 'Affectionate' },
  { word: 'Kiasu (惊输)', literalMeaning: 'Fear of losing out / hyper-competitive', usage: 'A defining cultural trait describing Singaporeans’ love for snagging good deals, queuing early, and being prepared.', example: 'He queued 45 minutes for the new donut shop, super kiasu!', tone: 'Humorous' },
  { word: 'Auntie / Uncle', literalMeaning: 'Respectful term for older vendors or citizens', usage: 'Address hawker stall owners, taxi drivers, and elder locals respectfully as "Uncle" or "Auntie".', example: 'Thank you Uncle, the kopi is very good!', tone: 'Affectionate' }
];

export const SINGAPORE_RULES_FINES: SingaporeRuleFine[] = [
  {
    title: 'No Eating or Drinking on MRT Trains & Stations',
    fineSGD: 'Up to $500 SGD',
    reason: 'To maintain pristine cleanliness, eliminate pests, and keep trains hygienic.',
    howToAvoid: 'Finish all drinks, snacks, and even water sips before passing the station fare gantries.',
    iconName: 'Coffee',
    severity: 'Strictly Enforced'
  },
  {
    title: 'No Chewing Gum Import or Sale',
    fineSGD: 'Up to $1,000 SGD',
    reason: 'Chewing gum was historically stuck on train door sensors causing transit delays.',
    howToAvoid: 'Do not bring multiple packs of gum through Singapore customs (medicinal/dental nicotine gum with prescription is permitted).',
    iconName: 'Ban',
    severity: 'Customs Law'
  },
  {
    title: 'No Durians on Public Transportation',
    fineSGD: 'Confiscation / Refused Entry',
    reason: 'The strong pungent aroma of the King of Fruits permeates air-conditioned train cabins.',
    howToAvoid: 'Consume durians on-site at fruit stalls or transport them in sealed air-tight containers via private taxi.',
    iconName: 'AlertTriangle',
    severity: 'Strictly Enforced'
  },
  {
    title: 'No Littering & Returning Hawker Trays',
    fineSGD: '$300 SGD (1st offense) up to $2,000 SGD',
    reason: 'National law mandates returning food trays and crockery at all hawker centres, food courts, and coffee shops.',
    howToAvoid: 'Always return your used bowls, plates, and drink cups to designated tray return racks after dining.',
    iconName: 'Trash2',
    severity: 'Strictly Enforced'
  },
  {
    title: 'No Vaping / E-Cigarettes',
    fineSGD: 'Up to $2,000 SGD / Confiscation',
    reason: 'All e-cigarettes, vaporizers, and e-liquids are completely banned and illegal in Singapore.',
    howToAvoid: 'Do NOT pack any vapes or e-cigarettes in your luggage or carry-on.',
    iconName: 'Flame',
    severity: 'Customs Law'
  },
  {
    title: '100% Potable Tap Water',
    fineSGD: '$0 SGD (Safe & Free!)',
    reason: 'PUB Singapore maintains World Health Organization drinking water standards. Tap water is completely safe.',
    howToAvoid: 'Bring a reusable water bottle and refill anywhere for free to stay hydrated in the tropical heat.',
    iconName: 'Droplet',
    severity: 'Strictly Enforced'
  }
];

export const EXCHANGE_RATES_SGD: Record<string, { name: string; rate: number; symbol: string }> = {
  USD: { name: 'US Dollar', rate: 0.74, symbol: '$' },
  EUR: { name: 'Euro', rate: 0.69, symbol: '€' },
  GBP: { name: 'British Pound', rate: 0.59, symbol: '£' },
  AUD: { name: 'Australian Dollar', rate: 1.14, symbol: 'A$' },
  JPY: { name: 'Japanese Yen', rate: 114.50, symbol: '¥' },
  MYR: { name: 'Malaysian Ringgit', rate: 3.28, symbol: 'RM' },
  IDR: { name: 'Indonesian Rupiah', rate: 12100, symbol: 'Rp' },
  CNY: { name: 'Chinese Yuan', rate: 5.38, symbol: '¥' },
  KRW: { name: 'South Korean Won', rate: 1015, symbol: '₩' },
  THB: { name: 'Thai Baht', rate: 26.50, symbol: '฿' },
  INR: { name: 'Indian Rupee', rate: 62.80, symbol: '₹' },
  CAD: { name: 'Canadian Dollar', rate: 1.02, symbol: 'C$' }
};
