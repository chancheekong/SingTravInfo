import React, { useState, useMemo } from 'react';
import { 
  UtensilsCrossed, 
  Sparkles, 
  MapPin, 
  Clock, 
  Award, 
  Flame, 
  Info, 
  Check, 
  ShieldCheck, 
  Search,
  Coffee,
  Navigation
} from 'lucide-react';
import { FAMOUS_HAWKER_CENTRES, SINGAPORE_DISHES } from '../data/singaporeData';
import { HawkerCentre, SingaporeDish } from '../types/travel';

interface HawkerFoodGuideProps {
  onNavigateToMrt: (stationName: string) => void;
}

export const HawkerFoodGuide: React.FC<HawkerFoodGuideProps> = ({ onNavigateToMrt }) => {
  const [activeTab, setActiveTab] = useState<'dishes' | 'centres' | 'chope-guide'>('dishes');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [onlyHalal, setOnlyHalal] = useState<boolean>(false);
  const [onlyVegetarian, setOnlyVegetarian] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDishModal, setSelectedDishModal] = useState<SingaporeDish | null>(null);

  const categories = ['All', 'Rice', 'Noodles', 'Seafood', 'Snacks & Breakfast', 'Soups & Stews'];

  const filteredDishes = useMemo(() => {
    return SINGAPORE_DISHES.filter((dish) => {
      if (selectedCategory !== 'All' && dish.category !== selectedCategory) return false;
      if (onlyHalal && !dish.isHalalOption) return false;
      if (onlyVegetarian && !dish.isVegetarianOption) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = dish.name.toLowerCase().includes(q);
        const matchesDesc = dish.description.toLowerCase().includes(q);
        const matchesCat = dish.category.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      return true;
    });
  }, [selectedCategory, onlyHalal, onlyVegetarian, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Hawker Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-950 via-red-950 to-slate-900 text-white p-6 sm:p-10 border border-amber-900/50 shadow-md">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            UNESCO Representative List of Intangible Cultural Heritage
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Singapore Hawker Culture & Food Trail
          </h1>
          <p className="text-amber-100/90 text-xs sm:text-sm leading-relaxed">
            Feast like a true local on Hainanese chicken rice, sizzling chilli crab, charcoal kaya toast, and Michelin Bib Gourmand delicacies. Discover Singapore's unique culinary etiquette.
          </p>

          {/* Navigation Pill Tabs */}
          <div className="pt-2 flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => setActiveTab('dishes')}
              className={`px-4 py-2 rounded-xl font-bold transition-colors ${
                activeTab === 'dishes' 
                  ? 'bg-amber-500 text-slate-950 shadow-xs' 
                  : 'bg-slate-800/80 text-white hover:bg-slate-800 border border-slate-700'
              }`}
            >
              Must-Try Singapore Dishes ({SINGAPORE_DISHES.length})
            </button>
            <button
              onClick={() => setActiveTab('centres')}
              className={`px-4 py-2 rounded-xl font-bold transition-colors ${
                activeTab === 'centres' 
                  ? 'bg-amber-500 text-slate-950 shadow-xs' 
                  : 'bg-slate-800/80 text-white hover:bg-slate-800 border border-slate-700'
              }`}
            >
              Famous Hawker Centres ({FAMOUS_HAWKER_CENTRES.length})
            </button>
            <button
              onClick={() => setActiveTab('chope-guide')}
              className={`px-4 py-2 rounded-xl font-bold transition-colors ${
                activeTab === 'chope-guide' 
                  ? 'bg-amber-500 text-slate-950 shadow-xs' 
                  : 'bg-slate-800/80 text-white hover:bg-slate-800 border border-slate-700'
              }`}
            >
              Hawker Etiquette & "Chope" Guide
            </button>
          </div>
        </div>
      </div>

      {/* Tab: Must-Try Dishes */}
      {activeTab === 'dishes' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food (e.g. laksa, crab, chicken rice)..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => setOnlyHalal(!onlyHalal)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  onlyHalal 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300 ring-2 ring-emerald-500/20' 
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Halal Available
              </button>

              <button
                onClick={() => setOnlyVegetarian(!onlyVegetarian)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  onlyVegetarian 
                    ? 'bg-green-50 text-green-700 border-green-300 ring-2 ring-green-500/20' 
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Vegetarian Friendly
              </button>
            </div>
          </div>

          {/* Dish Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-slate-900 text-white shadow-xs' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Dishes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group cursor-pointer"
                onClick={() => setSelectedDishModal(dish)}
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={dish.imageUrl}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex gap-1">
                    <span className="bg-white/90 backdrop-blur-xs text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {dish.category}
                    </span>
                    {dish.isHalalOption && (
                      <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                        Halal
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-amber-300 font-medium">
                        {dish.chineseName || dish.malayName || dish.tamilName}
                      </span>
                      <span className="bg-amber-500 text-slate-950 font-extrabold text-xs px-2 py-0.5 rounded">
                        {dish.typicalPriceSGD}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-white leading-tight mt-0.5">
                      {dish.name}
                    </h3>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {dish.description}
                  </p>

                  <div className="bg-amber-50/70 p-2.5 rounded-xl border border-amber-200/60 text-xs space-y-1">
                    <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">
                      Taste Profile:
                    </span>
                    <p className="text-amber-950 text-xs">{dish.tasteProfile}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 text-slate-500">
                      <span>Spiciness:</span>
                      <div className="flex text-red-500">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <Flame
                            key={i}
                            className={`w-3.5 h-3.5 ${i < dish.spicyLevel ? 'text-red-500 fill-red-500' : 'text-slate-200'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-amber-700 font-bold text-[11px] group-hover:underline">
                      Where to Eat →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Famous Hawker Centres */}
      {activeTab === 'centres' && (
        <div className="space-y-6">
          {FAMOUS_HAWKER_CENTRES.map((centre) => (
            <div
              key={centre.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs p-6 space-y-6"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <img
                  src={centre.imageUrl}
                  alt={centre.name}
                  className="w-full md:w-64 h-48 object-cover rounded-xl shrink-0"
                />
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                        {centre.neighborhood}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {centre.name}
                      </h2>
                    </div>
                    <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full border border-slate-200">
                      {centre.stallsCount}+ Food Stalls
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {centre.description}
                  </p>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-red-600" />
                      <span>{centre.nearestMrt.station} ({centre.nearestMrt.walkMinutes} min walk)</span>
                      <button
                        onClick={() => onNavigateToMrt(centre.nearestMrt.station.split('(')[0].trim())}
                        className="text-red-700 font-bold underline ml-1"
                      >
                        Navigate
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{centre.openingHours}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Famous Stalls in this Hawker Centre */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Must-Try Legend & Michelin Stalls
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {centre.famousStalls.map((stall, idx) => (
                    <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs">{stall.name}</h4>
                          <span className="text-[11px] text-amber-800 font-semibold block">{stall.dish}</span>
                        </div>
                        <span className="text-[10px] bg-slate-200 text-slate-700 font-mono font-bold px-1.5 py-0.5 rounded">
                          {stall.stallNumber}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-bold text-slate-900">{stall.priceRange}</span>
                        {stall.isMichelin && (
                          <span className="bg-red-100 text-red-700 text-[10px] font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5">
                            <Award className="w-3 h-3" /> Michelin Bib
                          </span>
                        )}
                        {stall.isHalal && (
                          <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-1.5 py-0.2 rounded">
                            Halal
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-600 leading-tight">
                        {stall.tips}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Hawker Etiquette & Chope Guide */}
      {activeTab === 'chope-guide' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">How to Eat at a Singapore Hawker Centre</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Follow these simple local customs to eat like a Singapore native!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1: Choping */}
            <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-sm">
                1
              </div>
              <h3 className="font-bold text-amber-950 text-sm">Step 1: "Chope" (Reserve) Your Table First</h3>
              <p className="text-xs text-amber-900 leading-relaxed">
                During busy lunch and dinner hours, place a packet of tissue paper, umbrella, or lanyard on an empty table. In Singapore culture, this universally marks the table as occupied while you order!
              </p>
            </div>

            {/* Step 2: Ordering */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-black flex items-center justify-center text-sm">
                2
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Step 2: Order & Pay at the Stall</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Queue up at the stall. Specify if you want to eat there ("Have here") or takeaway ("Dabao"). Carry some small $2, $5, and $10 SGD cash notes as small traditional stalls may not take foreign credit cards.
              </p>
            </div>

            {/* Step 3: Tray Return */}
            <div className="p-5 rounded-2xl bg-red-50/80 border border-red-200 space-y-3">
              <div className="w-8 h-8 rounded-full bg-red-600 text-white font-black flex items-center justify-center text-sm">
                3
              </div>
              <h3 className="font-bold text-red-950 text-sm">Step 3: Return Your Trays (National Law)</h3>
              <p className="text-xs text-red-900 leading-relaxed">
                It is legally required in Singapore to return dirty plates, bowls, cutlery, and drink cups to the designated <strong>Tray Return Racks</strong> when finished. Failure to do so carries a $300 fine.
              </p>
            </div>
          </div>

          {/* Ordering Kopi / Teh Language Cheatsheet */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Coffee className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-base text-white">How to Order Singapore Coffee (Kopi) & Tea (Teh)</h3>
            </div>
            <p className="text-xs text-slate-300">
              Singapore coffee shops (Kopitiams) use a unique Hokkien/Malay dialect code for coffee and tea customization:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Kopi</strong>
                <span className="text-slate-300 text-[11px]">Coffee + Condensed Sweet Milk</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Kopi O</strong>
                <span className="text-slate-300 text-[11px]">Black Coffee + Sugar (No milk)</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Kopi C</strong>
                <span className="text-slate-300 text-[11px]">Coffee + Evaporated Milk + Sugar</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Kopi O Kosong</strong>
                <span className="text-slate-300 text-[11px]">Pure Black Coffee (Zero sugar, zero milk)</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Kopi Peng</strong>
                <span className="text-slate-300 text-[11px]">Iced Coffee</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Kopi Siew Dai</strong>
                <span className="text-slate-300 text-[11px]">Less Sweet / Reduced sugar</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Teh Tarik</strong>
                <span className="text-slate-300 text-[11px]">Pulled Frothy Milk Tea</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <strong className="text-amber-300 block mb-0.5">Milo Dinosaur</strong>
                <span className="text-slate-300 text-[11px]">Iced chocolate Milo topped with dry Milo powder</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dish Detail Modal */}
      {selectedDishModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setSelectedDishModal(null)}
          />
          <div className="relative bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl z-10 border border-slate-200 space-y-4 animate-in zoom-in-95">
            <div className="relative h-48 -mx-6 -mt-6 mb-3 overflow-hidden rounded-t-2xl">
              <img
                src={selectedDishModal.imageUrl}
                alt={selectedDishModal.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-black/40 to-transparent" />
              <button
                onClick={() => setSelectedDishModal(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center font-bold"
              >
                ✕
              </button>
              <div className="absolute bottom-3 left-6 right-6 text-white">
                <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2 py-0.5 rounded">
                  {selectedDishModal.typicalPriceSGD} SGD
                </span>
                <h2 className="text-xl font-bold mt-1 text-white">
                  {selectedDishModal.name}
                </h2>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              {selectedDishModal.description}
            </p>

            <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200/80 space-y-1 text-xs">
              <span className="font-bold text-amber-900 uppercase text-[10px] tracking-wider block">
                How to Eat (Local Etiquette)
              </span>
              <p className="text-amber-950">{selectedDishModal.eatingEtiquette}</p>
            </div>

            <div className="space-y-2 text-xs">
              <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">
                Top Recommended Stalls to Taste This Dish:
              </span>
              <div className="space-y-1.5">
                {selectedDishModal.bestWhereToEat.map((place, i) => (
                  <div key={i} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200 text-slate-800 font-medium">
                    <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span>{place}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedDishModal(null)}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
