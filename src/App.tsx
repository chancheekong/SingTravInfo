import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AttractionsExplorer } from './components/AttractionsExplorer';
import { MrtNavigator } from './components/MrtNavigator';
import { HawkerFoodGuide } from './components/HawkerFoodGuide';
import { WeatherRadar } from './components/WeatherRadar';
import { ItineraryPlanner } from './components/ItineraryPlanner';
import { TravelToolkit } from './components/TravelToolkit';
import { AiTravelConcierge } from './components/AiTravelConcierge';
import { NavigationTab, Attraction, TripItinerary } from './types/travel';
import { SINGAPORE_ATTRACTIONS, CURATED_ITINERARIES } from './data/singaporeData';
import { Heart, Compass, Train, UtensilsCrossed, Shield, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('explore');
  const [savedAttractions, setSavedAttractions] = useState<Attraction[]>(() => {
    try {
      const stored = localStorage.getItem('sg_saved_attractions');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Error loading saved attractions', e);
    }
    // Default initial saved attractions
    return [SINGAPORE_ATTRACTIONS[0], SINGAPORE_ATTRACTIONS[1], SINGAPORE_ATTRACTIONS[2]];
  });

  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [targetMrtStation, setTargetMrtStation] = useState<string>('');
  const [currentItinerary, setCurrentItinerary] = useState<TripItinerary>(CURATED_ITINERARIES[0]);

  // Persist bookmarks
  useEffect(() => {
    try {
      localStorage.setItem('sg_saved_attractions', JSON.stringify(savedAttractions));
    } catch (e) {
      console.error('Error saving attractions', e);
    }
  }, [savedAttractions]);

  const handleToggleSave = (attraction: Attraction) => {
    setSavedAttractions((prev) => {
      const exists = prev.some((a) => a.id === attraction.id);
      if (exists) {
        return prev.filter((a) => a.id !== attraction.id);
      } else {
        return [...prev, attraction];
      }
    });
  };

  const handleAddToItinerary = (attraction: Attraction) => {
    setCurrentItinerary((prev) => {
      const day1 = prev.days[0];
      const newStop = {
        id: `attr-${Date.now()}`,
        title: attraction.name,
        category: 'Attraction' as const,
        timeSlot: 'Afternoon' as const,
        durationHours: 2,
        costSGD: attraction.priceSGD === 'Free' ? 0 : Number(attraction.priceSGD),
        locationName: attraction.name,
        notes: attraction.insiderTip,
        nearestMrt: `${attraction.nearestMrt.station} (${attraction.nearestMrt.exit})`
      };

      const updatedDays = prev.days.map((d, i) => {
        if (i === 0) {
          return { ...d, stops: [...d.stops, newStop] };
        }
        return d;
      });

      return { ...prev, days: updatedDays };
    });
  };

  const handleNavigateToMrt = (stationName: string) => {
    setTargetMrtStation(stationName);
    setActiveTab('mrt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchGlobal = (query: string) => {
    setGlobalSearch(query);
    setActiveTab('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateWithIndoor = (indoorOnly: boolean) => {
    setActiveTab('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans selection:bg-red-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedAttractions={savedAttractions}
        onSelectAttraction={(attr) => {
          setActiveTab('explore');
          setGlobalSearch(attr.name);
        }}
        onSearchGlobal={handleSearchGlobal}
      />

      {/* Main App Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'explore' && (
          <AttractionsExplorer
            savedAttractions={savedAttractions}
            onToggleSave={handleToggleSave}
            onAddToItinerary={handleAddToItinerary}
            onNavigateToMrt={handleNavigateToMrt}
            initialSearchQuery={globalSearch}
          />
        )}

        {activeTab === 'mrt' && (
          <MrtNavigator initialTargetStation={targetMrtStation} />
        )}

        {activeTab === 'food' && (
          <HawkerFoodGuide onNavigateToMrt={handleNavigateToMrt} />
        )}

        {activeTab === 'weather' && (
          <WeatherRadar onNavigateToAttractionsWithFilter={handleNavigateWithIndoor} />
        )}

        {activeTab === 'itinerary' && (
          <ItineraryPlanner
            savedAttractions={savedAttractions}
            onNavigateToMrt={handleNavigateToMrt}
            customItinerary={currentItinerary}
            onUpdateItinerary={setCurrentItinerary}
          />
        )}

        {activeTab === 'toolkit' && <TravelToolkit />}

        {activeTab === 'ai-concierge' && <AiTravelConcierge />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-10 px-4 sm:px-6 text-slate-600 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-red-600 text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
                SG
              </div>
              <span className="font-extrabold text-slate-900 text-base">SG Travel</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Your comprehensive, all-in-one Singapore travel & transit companion. Built with authentic local datasets and real-time public transit insights.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider">Quick Explorations</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li>
                <button onClick={() => { setActiveTab('explore'); setGlobalSearch('Marina Bay'); }} className="hover:text-red-600">
                  Marina Bay Sands & Gardens
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('food'); }} className="hover:text-red-600">
                  Maxwell & Lau Pa Sat Food Centres
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('explore'); setGlobalSearch('Sentosa'); }} className="hover:text-red-600">
                  Sentosa Island & USS Rides
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('explore'); setGlobalSearch('Jewel'); }} className="hover:text-red-600">
                  Jewel Changi 40m Rain Vortex
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider">Essential Transit & Tools</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li>
                <button onClick={() => setActiveTab('mrt')} className="hover:text-red-600">
                  MRT Route Planner & Fares
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('weather')} className="hover:text-red-600">
                  Live NEA Rain Radar & PSI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('toolkit')} className="hover:text-red-600">
                  SGD Live Currency Converter
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-concierge')} className="hover:text-red-600">
                  AI Smart Travel Concierge
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider">Singapore Emergency</h4>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] space-y-1 text-slate-700 font-mono">
              <div>• Police: <strong className="text-red-600">999</strong></div>
              <div>• Ambulance / Fire: <strong className="text-red-600">995</strong></div>
              <div>• STB Tourist Hotline: <strong>1800 736 2000</strong></div>
              <div>• Free Public Wi-Fi: <strong>Wireless@SGx</strong></div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} SG Travel Companion. Passion Made Possible 🇸🇬
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted for travelers exploring Singapore</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
