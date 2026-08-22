import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  MapPin, 
  Clock, 
  DollarSign, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  Umbrella, 
  Users, 
  ExternalLink, 
  Check, 
  SlidersHorizontal,
  Info,
  CalendarPlus,
  Navigation,
  Sun,
  CloudRain,
  Moon,
  Ticket,
  ShieldCheck,
  Zap,
  Tag,
  ChevronDown,
  ChevronUp,
  Radio,
  ArrowRight,
  Sparkle,
  Percent,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Attraction, BundlePass, TicketTier } from '../types/travel';
import { SINGAPORE_ATTRACTIONS, SINGAPORE_BUNDLE_PASSES } from '../data/singaporeData';

interface AttractionsExplorerProps {
  savedAttractions: Attraction[];
  onToggleSave: (attraction: Attraction) => void;
  onAddToItinerary: (attraction: Attraction) => void;
  onNavigateToMrt: (stationName: string) => void;
  initialSearchQuery?: string;
}

export const AttractionsExplorer: React.FC<AttractionsExplorerProps> = ({
  savedAttractions,
  onToggleSave,
  onAddToItinerary,
  onNavigateToMrt,
  initialSearchQuery = ''
}) => {
  // Explorer View mode: 'all' | 'bundles' | 'spontaneous'
  const [activeViewMode, setActiveViewMode] = useState<'all' | 'bundles' | 'spontaneous'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('All');
  const [onlyIndoor, setOnlyIndoor] = useState<boolean>(false);
  const [onlyFree, setOnlyFree] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'rating' | 'reviews' | 'price' | 'capacity'>('rating');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  
  // Expanded inline detail attraction ID (Inline inspection without interrupting modals)
  const [expandedAttractionId, setExpandedAttractionId] = useState<string | null>(null);
  
  // Selected weather perspective per attraction: { [attractionId]: 'Sunny Day' | 'Rainy / Cosy' | 'Night Illumination' }
  const [weatherPerspective, setWeatherPerspective] = useState<Record<string, 'Sunny Day' | 'Rainy / Cosy' | 'Night Illumination'>>({});
  
  // Selected ticket tier per attraction: { [attractionId]: string (tierId) }
  const [selectedTicketTiers, setSelectedTicketTiers] = useState<Record<string, string>>({});

  // Toast notification state
  const [addedToast, setAddedToast] = useState<{ message: string; sub?: string } | null>(null);

  const categories = ['All', 'Iconic', 'Nature & Parks', 'Culture & Heritage', 'Entertainment', 'Museums', 'Free Admission'];
  const neighborhoods = ['All', 'Marina Bay', 'Sentosa', 'Civic District', 'Chinatown', 'Little India', 'Kampong Glam', 'Orchard', 'Changi', 'Mandai'];

  const filteredAttractions = useMemo(() => {
    return SINGAPORE_ATTRACTIONS.filter((attr) => {
      // Spontaneous / Low planning filter mode
      if (activeViewMode === 'spontaneous') {
        const isSpontaneousFriendly = attr.priceSGD === 'Free' || (attr.liveCapacity?.capacityPercentage && attr.liveCapacity.capacityPercentage < 75);
        if (!isSpontaneousFriendly) return false;
      }

      if (selectedCategory !== 'All' && attr.category !== selectedCategory) return false;
      if (selectedNeighborhood !== 'All' && attr.neighborhood !== selectedNeighborhood) return false;
      if (onlyIndoor && !attr.isIndoor) return false;
      if (onlyFree && attr.priceSGD !== 'Free' && attr.priceSGD !== 0) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = attr.name.toLowerCase().includes(q);
        const matchesDesc = attr.description.toLowerCase().includes(q);
        const matchesNeigh = attr.neighborhood.toLowerCase().includes(q);
        const matchesMrt = attr.nearestMrt.station.toLowerCase().includes(q);
        const matchesHighlights = attr.highlights.some((h) => h.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesNeigh && !matchesMrt && !matchesHighlights) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
      if (sortBy === 'capacity') {
        const capA = a.liveCapacity?.capacityPercentage ?? 50;
        const capB = b.liveCapacity?.capacityPercentage ?? 50;
        return capA - capB; // lowest capacity / least crowded first
      }
      if (sortBy === 'price') {
        const priceA = a.priceSGD === 'Free' ? 0 : Number(a.priceSGD);
        const priceB = b.priceSGD === 'Free' ? 0 : Number(b.priceSGD);
        return priceA - priceB;
      }
      return 0;
    });
  }, [activeViewMode, selectedCategory, selectedNeighborhood, onlyIndoor, onlyFree, sortBy, searchQuery]);

  const handleAddItineraryWithToast = (attr: Attraction, tierName?: string) => {
    onAddToItinerary(attr);
    setAddedToast({
      message: `Added "${attr.name}" to your Itinerary!`,
      sub: tierName ? `Selected: ${tierName}` : 'Standard Admission'
    });
    setTimeout(() => setAddedToast(null), 3500);
  };

  const handleAddBundleToPlan = (bundle: BundlePass) => {
    // Add all included attractions
    bundle.includedAttractions.forEach((inc) => {
      const match = SINGAPORE_ATTRACTIONS.find((a) => a.id === inc.id);
      if (match) {
        onAddToItinerary(match);
      }
    });
    setAddedToast({
      message: `Added Bundle "${bundle.title}"!`,
      sub: `${bundle.includedAttractions.length} sights queued in your Day Planner.`
    });
    setTimeout(() => setAddedToast(null), 3500);
  };

  const getCapacityBadge = (capacity?: Attraction['liveCapacity']) => {
    if (!capacity) return null;
    switch (capacity.status) {
      case 'Available Now':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available Now ({capacity.capacityPercentage}% load)
          </span>
        );
      case 'Fast Selling':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Fast Selling ({capacity.capacityPercentage}% load)
          </span>
        );
      case 'Peak Queue':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-orange-700 border border-orange-200">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            Peak Queue (~{capacity.estimatedWaitMins}m wait)
          </span>
        );
      case 'Sold Out for Afternoon Slot':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Sold Out for Afternoon Slot
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {addedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{addedToast.message}</div>
            {addedToast.sub && <div className="text-xs text-slate-300">{addedToast.sub}</div>}
          </div>
        </div>
      )}

      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-red-950 to-slate-900 text-white p-6 sm:p-10 border border-slate-800 shadow-md">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-semibold border border-red-500/30">
            <Compass className="w-3.5 h-3.5 text-red-400" />
            Live Singapore Sightseeing & Experiences
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Lion City Wonders with Live Capacity & Plain Terms
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Instant capacity tracking, plain-language ticket options, transparent cancellation policies, and weather-adaptive photography. No hidden fees or modal popups.
          </p>

          {/* View Mode Switcher Pills */}
          <div className="pt-3 flex flex-wrap gap-2">
            <button
              id="view-all-attractions-btn"
              onClick={() => setActiveViewMode('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeViewMode === 'all'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              All Attractions ({SINGAPORE_ATTRACTIONS.length})
            </button>

            <button
              id="view-bundles-btn"
              onClick={() => setActiveViewMode('bundles')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeViewMode === 'bundles'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              Combo Passes & Deals ({SINGAPORE_BUNDLE_PASSES.length})
            </button>

            <button
              id="view-spontaneous-btn"
              onClick={() => setActiveViewMode('spontaneous')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeViewMode === 'spontaneous'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              Low-Planning / Spontaneous Route
            </button>
          </div>
        </div>
      </div>

      {/* BUNDLES & COMBO PASSES SECTION (If bundles mode active or pinned) */}
      {activeViewMode === 'bundles' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Tag className="w-5 h-5 text-red-600" />
                Curated Multi-Sight Passes with Clear Qualifying Terms
              </h2>
              <p className="text-xs text-slate-500">
                Straightforward bundled pricing with transparent cancellation policies and direct contactless barcode scan.
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Zero Hidden Booking Fees
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SINGAPORE_BUNDLE_PASSES.map((bundle) => (
              <div 
                key={bundle.id}
                id={`bundle-card-${bundle.id}`}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Top Header */}
                  <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-red-600/90 text-white px-2.5 py-0.5 rounded-md">
                        {bundle.categoryTag}
                      </span>
                      <span className="text-xs font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                        {bundle.badge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {bundle.title}
                    </h3>
                    <p className="text-xs text-slate-300">
                      {bundle.subtitle}
                    </p>

                    {/* Price banner */}
                    <div className="pt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-white">${bundle.bundlePriceSGD} SGD</span>
                      <span className="text-xs text-slate-400 line-through">${bundle.originalPriceSGD} SGD</span>
                      <span className="text-xs font-bold text-emerald-400">Save ${bundle.savingsSGD} SGD</span>
                    </div>
                  </div>

                  {/* Included Sights Thumbnails */}
                  <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-2">
                      Included Attractions ({bundle.includedAttractions.length}):
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {bundle.includedAttractions.map((inc) => (
                        <div key={inc.id} className="flex items-center gap-2 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs">
                          <img 
                            src={inc.imageUrl} 
                            alt={inc.name}
                            className="w-8 h-8 rounded-md object-cover shrink-0" 
                          />
                          <div className="min-w-0">
                            <span className="text-[11px] font-semibold text-slate-800 line-clamp-1 block">{inc.name}</span>
                            <span className="text-[9px] text-slate-500">{inc.neighborhood}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Plain Language Qualifying Terms */}
                  <div className="p-4 space-y-2.5 text-xs">
                    <div className="bg-amber-50/80 rounded-xl p-3 border border-amber-200/60 space-y-1.5 text-slate-800">
                      <div className="font-bold text-amber-900 flex items-center gap-1.5 text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                        Plain-Language Qualifying Terms
                      </div>
                      <p className="text-[11px] text-slate-700 leading-relaxed">
                        • {bundle.plainLanguageTerms.qualifies}
                      </p>
                      <p className="text-[11px] text-slate-700 leading-relaxed">
                        • <strong className="text-emerald-800 font-semibold">Refund Policy:</strong> {bundle.plainLanguageTerms.cancellation}
                      </p>
                      <p className="text-[11px] text-slate-700 leading-relaxed">
                        • <strong className="text-slate-900 font-semibold">Entry:</strong> {bundle.plainLanguageTerms.redemption}
                      </p>
                    </div>

                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Included Perks:</span>
                      {bundle.plainLanguageTerms.inclusions.map((inc, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 pt-0">
                  <button
                    id={`add-bundle-btn-${bundle.id}`}
                    onClick={() => handleAddBundleToPlan(bundle)}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    Add Entire Bundle to Day Planner ($ {bundle.bundlePriceSGD} SGD)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SEARCH & FILTERS PANEL */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <input
              id="attractions-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, neighborhood, MRT..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-red-500 focus:bg-white transition-colors"
            />
            <Compass className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <button
              id="filter-indoor-btn"
              onClick={() => setOnlyIndoor(!onlyIndoor)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                onlyIndoor 
                  ? 'bg-sky-50 text-sky-700 border-sky-300 ring-2 ring-sky-500/20' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Umbrella className="w-3.5 h-3.5 text-sky-500" />
              Indoor / A/C Rainy Day
            </button>

            <button
              id="filter-free-btn"
              onClick={() => setOnlyFree(!onlyFree)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                onlyFree 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300 ring-2 ring-emerald-500/20' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
              Free Admission Only
            </button>

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <select
                id="attractions-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-red-500"
              >
                <option value="rating">Highest Rated (★ 4.9+)</option>
                <option value="reviews">Most Reviewed & Popular</option>
                <option value="capacity">Lowest Live Crowd First</option>
                <option value="price">Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] shrink-0 mr-1">
            Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition-colors shrink-0 ${
                selectedCategory === cat 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Neighborhood Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs border-t border-slate-100 pt-2">
          <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] shrink-0 mr-1">
            Area:
          </span>
          {neighborhoods.map((nh) => (
            <button
              key={nh}
              onClick={() => setSelectedNeighborhood(nh)}
              className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors shrink-0 ${
                selectedNeighborhood === nh 
                  ? 'bg-red-600 text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {nh}
            </button>
          ))}
        </div>
      </div>

      {/* Spontaneous mode prompt banner */}
      {activeViewMode === 'spontaneous' && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between text-xs text-emerald-900">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <span className="font-bold block">Spontaneous / Low-Planning Mode Active</span>
              <span>Showing sights with immediate walk-in availability, short queues, or free admission.</span>
            </div>
          </div>
          <button
            onClick={() => setActiveViewMode('all')}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shrink-0 text-[11px]"
          >
            Show All
          </button>
        </div>
      )}

      {/* ATTRACTIONS LIST / GRID WITH INLINE EXPANSION */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAttractions.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-slate-200 p-8">
            <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No attractions matched your filter criteria</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">Try resetting filters or searching for another neighborhood like "Marina Bay" or "Sentosa".</p>
            <button
              id="reset-filters-btn"
              onClick={() => {
                setActiveViewMode('all');
                setSelectedCategory('All');
                setSelectedNeighborhood('All');
                setOnlyIndoor(false);
                setOnlyFree(false);
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800"
            >
              Reset All Filters (1-Click Recovery)
            </button>
          </div>
        ) : (
          filteredAttractions.map((attraction) => {
            const isSaved = savedAttractions.some((s) => s.id === attraction.id);
            const isExpanded = expandedAttractionId === attraction.id;
            const currentPerspective = weatherPerspective[attraction.id] || 'Sunny Day';

            // Find current image according to weather toggle if available
            const activePhoto = attraction.weatherPhotos?.find((p) => p.weatherCondition === currentPerspective) || {
              imageUrl: attraction.imageUrl,
              caption: attraction.name,
              vibeDescription: ''
            };

            const selectedTierId = selectedTicketTiers[attraction.id] || (attraction.ticketTiers?.[0]?.id);
            const selectedTier = attraction.ticketTiers?.find((t) => t.id === selectedTierId) || attraction.ticketTiers?.[0];

            return (
              <div
                key={attraction.id}
                id={`attraction-card-${attraction.id}`}
                className={`bg-white rounded-2xl border transition-all flex flex-col overflow-hidden group ${
                  isExpanded 
                    ? 'col-span-1 md:col-span-2 lg:col-span-3 border-red-500/50 ring-2 ring-red-500/10 shadow-lg' 
                    : 'border-slate-200 shadow-xs hover:shadow-md'
                }`}
              >
                {/* Visual Header Image Container */}
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={activePhoto.imageUrl}
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
                      {attraction.neighborhood}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        id={`bookmark-btn-${attraction.id}`}
                        onClick={() => onToggleSave(attraction)}
                        className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-red-600 shadow-xs transition-colors"
                        title={isSaved ? 'Remove from Saved' : 'Save Attraction'}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4 text-red-600 fill-red-600" />
                        ) : (
                          <Bookmark className="w-4 h-4 text-slate-700" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Weather Perspective Switcher Pills on Image */}
                  {attraction.weatherPhotos && attraction.weatherPhotos.length > 0 && (
                    <div className="absolute top-12 left-3 flex items-center gap-1 bg-black/40 backdrop-blur-md p-1 rounded-lg border border-white/20">
                      <button
                        title="Sunny daylight atmosphere"
                        onClick={(e) => {
                          e.stopPropagation();
                          setWeatherPerspective((prev) => ({ ...prev, [attraction.id]: 'Sunny Day' }));
                        }}
                        className={`p-1 rounded text-[10px] font-semibold flex items-center gap-1 ${
                          currentPerspective === 'Sunny Day' ? 'bg-amber-500 text-white' : 'text-slate-200 hover:text-white'
                        }`}
                      >
                        <Sun className="w-3 h-3" />
                        <span className="hidden sm:inline">Sunny</span>
                      </button>
                      <button
                        title="Sheltered rainy day / cozy atmosphere"
                        onClick={(e) => {
                          e.stopPropagation();
                          setWeatherPerspective((prev) => ({ ...prev, [attraction.id]: 'Rainy / Cosy' }));
                        }}
                        className={`p-1 rounded text-[10px] font-semibold flex items-center gap-1 ${
                          currentPerspective === 'Rainy / Cosy' ? 'bg-sky-500 text-white' : 'text-slate-200 hover:text-white'
                        }`}
                      >
                        <CloudRain className="w-3 h-3" />
                        <span className="hidden sm:inline">Rainy</span>
                      </button>
                      <button
                        title="Night illumination view"
                        onClick={(e) => {
                          e.stopPropagation();
                          setWeatherPerspective((prev) => ({ ...prev, [attraction.id]: 'Night Illumination' }));
                        }}
                        className={`p-1 rounded text-[10px] font-semibold flex items-center gap-1 ${
                          currentPerspective === 'Night Illumination' ? 'bg-indigo-600 text-white' : 'text-slate-200 hover:text-white'
                        }`}
                      >
                        <Moon className="w-3 h-3" />
                        <span className="hidden sm:inline">Night</span>
                      </button>
                    </div>
                  )}

                  {/* Bottom Image Info Bar */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white text-xs">
                    <div>
                      <div className="flex items-center gap-1 font-bold bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-md inline-flex mb-1">
                        <span className="text-amber-400">★</span>
                        <span>{attraction.rating}</span>
                        <span className="text-slate-300 font-normal text-[10px]">({(attraction.reviewsCount / 1000).toFixed(0)}k reviews)</span>
                      </div>
                      {activePhoto.caption && (
                        <span className="block text-[10px] text-slate-200 font-medium truncate max-w-[200px]">
                          📷 {activePhoto.caption}
                        </span>
                      )}
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-300 block">Starting from</span>
                      <div className="font-extrabold text-sm bg-red-600/90 backdrop-blur-sm px-2.5 py-0.5 rounded-md shadow-xs inline-block">
                        {attraction.priceSGD === 'Free' ? 'FREE' : `$${attraction.priceSGD} SGD`}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Main Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {/* Live Capacity & Status Header (Visible before selection) */}
                    <div className="flex items-center justify-between flex-wrap gap-1.5">
                      {getCapacityBadge(attraction.liveCapacity)}
                      {attraction.isIndoor && (
                        <span className="bg-sky-100 text-sky-800 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Umbrella className="w-3 h-3" /> Indoor A/C
                        </span>
                      )}
                    </div>

                    {/* Data Source Transparency Indicator */}
                    {attraction.liveCapacity && (
                      <div className="text-[10px] text-slate-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>Source: {attraction.liveCapacity.dataSource} • {attraction.liveCapacity.lastUpdated}</span>
                      </div>
                    )}

                    <h3 className="font-bold text-slate-900 text-base group-hover:text-red-600 transition-colors leading-snug">
                      {attraction.name}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {attraction.description}
                    </p>
                  </div>

                  {/* Transit & Timing Quick Summary */}
                  <div className="bg-slate-50 rounded-xl p-3 space-y-2 text-xs border border-slate-100">
                    <div className="flex items-start gap-2 text-slate-700">
                      <Navigation className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="font-semibold text-slate-900">{attraction.nearestMrt.station}</span>
                        <span className="text-slate-500 block text-[11px]">
                          {attraction.nearestMrt.exit} • {attraction.nearestMrt.walkMinutes} min walk
                        </span>
                      </div>
                      <button
                        onClick={() => onNavigateToMrt(attraction.nearestMrt.station.split('(')[0].trim())}
                        className="text-[10px] text-red-700 hover:text-red-800 font-bold underline shrink-0"
                      >
                        Plan MRT
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600 text-[11px] pt-1 border-t border-slate-200/60">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{attraction.openingHours}</span>
                    </div>
                  </div>

                  {/* INLINE EXPANDED DETAILS (NO MODALS - ALL TERMS INLINE) */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t-2 border-slate-100 space-y-5 animate-in fade-in-50 duration-200">
                      {/* 1. Ticket Type Chooser with Live Capacity & Plain Terms */}
                      {attraction.ticketTiers && attraction.ticketTiers.length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                              <Ticket className="w-3.5 h-3.5 text-red-600" />
                              Select Admission Pass Type:
                            </h4>
                            <span className="text-[11px] text-emerald-700 font-semibold">
                              ✓ Instant Barcode Delivery
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {attraction.ticketTiers.map((tier) => {
                              const isTierSelected = selectedTier?.id === tier.id;
                              return (
                                <div
                                  key={tier.id}
                                  id={`ticket-tier-${tier.id}`}
                                  onClick={() => setSelectedTicketTiers((prev) => ({ ...prev, [attraction.id]: tier.id }))}
                                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                                    isTierSelected
                                      ? 'border-red-600 bg-red-50/40 shadow-xs'
                                      : 'border-slate-200 hover:border-slate-300 bg-white'
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                        isTierSelected ? 'border-red-600 bg-red-600' : 'border-slate-300'
                                      }`}>
                                        {isTierSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                      </div>
                                      <span className="font-bold text-xs text-slate-900">{tier.name}</span>
                                    </div>

                                    {tier.badge && (
                                      <span className="text-[9px] font-bold bg-red-100 text-red-800 px-2 py-0.5 rounded-md shrink-0">
                                        {tier.badge}
                                      </span>
                                    )}
                                  </div>

                                  <div className="mt-2 flex items-baseline justify-between">
                                    <div className="text-sm font-extrabold text-slate-900">
                                      {tier.priceSGD === 'Free' ? 'FREE' : `$${tier.priceSGD} SGD`}
                                      {tier.childPriceSGD && (
                                        <span className="text-[11px] text-slate-500 font-normal ml-1.5">
                                          (Child: {tier.childPriceSGD === 'Free' ? 'Free' : `$${tier.childPriceSGD}`})
                                        </span>
                                      )}
                                    </div>

                                    {tier.remainingSlots && tier.remainingSlots < 50 && (
                                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                        ⚡ {tier.remainingSlots} slots remaining
                                      </span>
                                    )}
                                  </div>

                                  {/* Plain language terms summary */}
                                  <p className="text-[11px] text-slate-600 mt-1.5 bg-white/80 p-2 rounded-lg border border-slate-100 leading-snug">
                                    {tier.termsSummary}
                                  </p>

                                  {/* Inclusions list */}
                                  <div className="mt-2 space-y-1">
                                    {tier.inclusions.map((inc, idx) => (
                                      <div key={idx} className="flex items-start gap-1.5 text-[10px] text-slate-600">
                                        <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                                        <span>{inc}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 2. Transparent Policy & Practical Info Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Cancellation & Refund Policy
                          </span>
                          <p className="text-[11px] text-slate-800 leading-relaxed font-medium">
                            {attraction.cancellationPolicy || '100% full refund up to 24 hours prior to visit date.'}
                          </p>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Dress Code & Practical Notes
                          </span>
                          <p className="text-[11px] text-slate-800 leading-relaxed font-medium">
                            {attraction.dressCode || 'Comfortable walking attire. Hydration recommended.'}
                          </p>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Ticket Validity & Re-entry
                          </span>
                          <p className="text-[11px] text-slate-800 leading-relaxed font-medium">
                            {attraction.validityInfo || 'Mobile QR entry valid for the selected date.'}
                          </p>
                        </div>
                      </div>

                      {/* 3. Insider Tip */}
                      <div className="bg-amber-50 rounded-xl p-3.5 border border-amber-200 space-y-1">
                        <div className="flex items-center gap-1.5 text-amber-900 font-bold text-[11px] uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                          Local Insider Tip
                        </div>
                        <p className="text-xs text-amber-950 leading-relaxed font-medium">
                          {attraction.insiderTip}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Action Bar (One Unmistakable Primary Action) */}
                  <div className="pt-2 flex items-center gap-2 border-t border-slate-100">
                    <button
                      id={`toggle-inline-details-${attraction.id}`}
                      onClick={() => setExpandedAttractionId(isExpanded ? null : attraction.id)}
                      className={`flex-1 py-2 px-3 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                        isExpanded
                          ? 'bg-slate-800 text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>{isExpanded ? 'Hide Pass Options & Terms' : 'Ticket Tiers & Inline Terms'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      id={`quick-add-itinerary-${attraction.id}`}
                      onClick={() => handleAddItineraryWithToast(attraction, selectedTier?.name)}
                      className="py-2 px-4 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                      title="Instant Quick Pass / Add to Itinerary"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>Instant Add to Plan</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
