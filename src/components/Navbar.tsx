import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Train, 
  UtensilsCrossed, 
  CloudSun, 
  CalendarDays, 
  Wrench, 
  Sparkles, 
  Bookmark, 
  Search, 
  Clock, 
  MapPin,
  X
} from 'lucide-react';
import { NavigationTab, Attraction } from '../types/travel';

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  savedAttractions: Attraction[];
  onSelectAttraction: (attraction: Attraction) => void;
  onSearchGlobal: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedAttractions,
  onSelectAttraction,
  onSearchGlobal
}) => {
  const [sgtTime, setSgtTime] = useState<string>('');
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Real Singapore Time (UTC+8)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-SG', {
        timeZone: 'Asia/Singapore',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setSgtTime(formatter.format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems: { id: NavigationTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'explore', label: 'Attractions', icon: Compass },
    { id: 'mrt', label: 'MRT Transit', icon: Train },
    { id: 'food', label: 'Hawker Food', icon: UtensilsCrossed },
    { id: 'weather', label: 'NEA Weather', icon: CloudSun },
    { id: 'itinerary', label: 'Itinerary', icon: CalendarDays },
    { id: 'toolkit', label: 'Travel Toolkit', icon: Wrench },
    { id: 'ai-concierge', label: 'AI Concierge', icon: Sparkles },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchGlobal(searchQuery.trim());
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        {/* Top Info Bar */}
        <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 font-medium text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Singapore (SGT UTC+8)
              </span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="text-slate-300 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-mono font-semibold text-white">{sgtTime || '12:00:00'}</span>
              </span>
              <span className="text-slate-400 hidden md:inline">•</span>
              <span className="text-slate-300 hidden md:inline">
                NEA Status: <strong className="text-emerald-300 font-medium">Fair & Tropical (31°C)</strong>
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <span className="hidden lg:inline text-slate-400">Public Transit: SimplyGo / Contactless Visa & Mastercard accepted islandwide</span>
              <div className="flex items-center gap-1 text-amber-300 text-[11px] font-semibold bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/50">
                <span>SGD 1 = ~0.74 USD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Primary Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Logo */}
            <button 
              id="brand-logo-btn"
              onClick={() => setActiveTab('explore')}
              className="flex items-center gap-2.5 text-left group focus:outline-hidden"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center text-white font-black text-lg shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform">
                SG
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-slate-900 text-lg tracking-tight">SG Travel</span>
                  <span className="bg-red-50 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-red-200">
                    Singapore
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium hidden sm:block">The Modern Singapore Travel & Transit Companion</p>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-tab-${item.id}`}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive 
                        ? 'bg-red-600 text-white shadow-sm shadow-red-600/30' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                    {item.id === 'ai-concierge' && (
                      <span className={`text-[10px] font-bold px-1 rounded ${isActive ? 'bg-red-800 text-amber-200' : 'bg-amber-100 text-amber-800'}`}>
                        AI
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              {/* Search Toggle */}
              <button
                id="search-toggle-btn"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="Search Singapore attractions, food, stations"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Saved Attractions Bookmark Button */}
              <button
                id="saved-bookmarks-btn"
                onClick={() => setIsSavedDrawerOpen(true)}
                className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors"
              >
                <Bookmark className="w-4 h-4 text-red-600 fill-red-600" />
                <span className="hidden sm:inline">Saved</span>
                <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center">
                  {savedAttractions.length}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Global Search Bar Dropdown */}
        {isSearchOpen && (
          <div className="border-t border-slate-200 bg-slate-50 p-4 animate-in fade-in duration-150">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="global-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search attractions (e.g. Marina Bay, Sentosa, Maxwell Chicken Rice, MRT stations)..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-red-500 focus:border-red-500 shadow-xs"
                    autoFocus
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  id="global-search-submit"
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-xl transition-colors shadow-xs"
                >
                  Search
                </button>
              </form>
              <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Quick queries:</span>
                {['Gardens by the Bay', 'Maxwell Chicken Rice', 'Lau Pa Sat Satay', 'Jewel Rain Vortex', 'Sentosa Luge', 'SimplyGo MRT'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      onSearchGlobal(tag);
                      setIsSearchOpen(false);
                    }}
                    className="px-2 py-1 bg-white border border-slate-200 hover:border-red-300 hover:text-red-600 rounded-md transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Sub-Navigation (Horizontally scrollable) */}
        <div className="lg:hidden flex items-center gap-1 overflow-x-auto px-4 py-2 bg-slate-100/90 border-t border-slate-200 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive 
                    ? 'bg-red-600 text-white shadow-xs' 
                    : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Saved Attractions Slide-over Drawer */}
      {isSavedDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsSavedDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              <div className="p-4 sm:p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <Bookmark className="w-5 h-5 text-red-600 fill-red-600" />
                  <h3 className="font-bold text-slate-900 text-lg">Saved Attractions</h3>
                  <span className="px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full">
                    {savedAttractions.length}
                  </span>
                </div>
                <button
                  onClick={() => setIsSavedDrawerOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
                {savedAttractions.length === 0 ? (
                  <div className="text-center py-16 px-4">
                    <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h4 className="font-semibold text-slate-800 mb-1">No Saved Places Yet</h4>
                    <p className="text-xs text-slate-500 mb-4">
                      Browse attractions and click the bookmark button to build your personal Singapore wishlist.
                    </p>
                    <button
                      onClick={() => {
                        setIsSavedDrawerOpen(false);
                        setActiveTab('explore');
                      }}
                      className="px-4 py-2 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700"
                    >
                      Explore Attractions
                    </button>
                  </div>
                ) : (
                  savedAttractions.map((attraction) => (
                    <div
                      key={attraction.id}
                      className="flex gap-3 p-3 bg-slate-50 hover:bg-red-50/50 rounded-xl border border-slate-200 transition-colors cursor-pointer group"
                      onClick={() => {
                        onSelectAttraction(attraction);
                        setIsSavedDrawerOpen(false);
                      }}
                    >
                      <img
                        src={attraction.imageUrl}
                        alt={attraction.name}
                        className="w-20 h-20 object-cover rounded-lg shrink-0 group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="text-[10px] font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded">
                            {attraction.neighborhood}
                          </span>
                          <span className="text-xs font-bold text-slate-700">★ {attraction.rating}</span>
                        </div>
                        <h4 className="font-semibold text-sm text-slate-900 truncate group-hover:text-red-700 transition-colors">
                          {attraction.name}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{attraction.nearestMrt.station} ({attraction.nearestMrt.walkMinutes} min walk)</span>
                        </div>
                        <div className="text-xs font-bold text-slate-900 mt-1">
                          {attraction.priceSGD === 'Free' ? 'Free Admission' : `$${attraction.priceSGD} SGD`}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {savedAttractions.length > 0 && (
                <div className="p-4 border-t border-slate-200 bg-slate-50">
                  <button
                    onClick={() => {
                      setIsSavedDrawerOpen(false);
                      setActiveTab('itinerary');
                    }}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <CalendarDays className="w-4 h-4" />
                    Open in Itinerary Planner
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
