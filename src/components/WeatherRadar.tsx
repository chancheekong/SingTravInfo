import React, { useState } from 'react';
import { 
  CloudSun, 
  CloudRain, 
  Sun, 
  Wind, 
  Droplets, 
  ShieldAlert, 
  Sparkles, 
  Umbrella, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle,
  Compass
} from 'lucide-react';
import { SINGAPORE_TOWNS_WEATHER } from '../data/singaporeData';
import { WeatherTownData } from '../types/travel';

interface WeatherRadarProps {
  onNavigateToAttractionsWithFilter: (indoorOnly: boolean) => void;
}

export const WeatherRadar: React.FC<WeatherRadarProps> = ({ onNavigateToAttractionsWithFilter }) => {
  const [selectedTown, setSelectedTown] = useState<WeatherTownData>(SINGAPORE_TOWNS_WEATHER[0]);
  const [activeWeatherTab, setActiveWeatherTab] = useState<'2hr' | '24hr' | '4day' | 'air-quality'>('2hr');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdated(new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' }));
    }, 600);
  };

  const getWeatherIcon = (forecast: string) => {
    if (forecast.includes('Rain') || forecast.includes('Showers')) {
      return <CloudRain className="w-6 h-6 text-sky-500" />;
    }
    if (forecast.includes('Cloudy')) {
      return <CloudSun className="w-6 h-6 text-amber-500" />;
    }
    return <Sun className="w-6 h-6 text-amber-500" />;
  };

  const getPsiStatus = (psi: number) => {
    if (psi <= 50) return { label: 'Good (Healthy)', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300', dot: 'bg-emerald-500' };
    if (psi <= 100) return { label: 'Moderate', bg: 'bg-blue-100 text-blue-800 border-blue-300', dot: 'bg-blue-500' };
    return { label: 'Unhealthy', bg: 'bg-amber-100 text-amber-800 border-amber-300', dot: 'bg-amber-500' };
  };

  return (
    <div className="space-y-6">
      {/* Weather Header */}
      <div className="bg-gradient-to-r from-sky-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 border border-sky-800/50 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold border border-sky-400/30">
              <CloudSun className="w-3.5 h-3.5" />
              National Environment Agency (NEA) Data
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Singapore Live Weather, Rain Radar & Air Quality
            </h1>
            <p className="text-sky-100/90 text-xs sm:text-sm max-w-2xl">
              Singapore has a warm tropical rainforest climate year-round with frequent passing afternoon rain showers. Check real-time 2-hr nowcasts by town and UV warnings.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-3 py-2 bg-slate-800/90 hover:bg-slate-700 text-sky-200 text-xs font-semibold rounded-xl border border-sky-700/50 transition-colors self-start sm:self-auto shrink-0 shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-sky-400' : ''}`} />
            <span>Updated {lastUpdated}</span>
          </button>
        </div>

        {/* Sub-nav Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {[
            { id: '2hr', label: '2-Hour Nowcast by Town' },
            { id: '24hr', label: '24-Hour Island Forecast' },
            { id: '4day', label: '4-Day Tropical Outlook' },
            { id: 'air-quality', label: 'PSI & UV Index' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveWeatherTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-colors ${
                activeWeatherTab === tab.id
                  ? 'bg-sky-500 text-slate-950 shadow-xs'
                  : 'bg-slate-800 text-sky-200 hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab: 2-Hour Nowcast by Town */}
      {activeWeatherTab === '2hr' && (
        <div className="space-y-6">
          {/* Selected Town Highlight Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                  {getWeatherIcon(selectedTown.forecast)}
                </div>
                <div>
                  <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
                    Selected Location
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {selectedTown.town}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600 mt-0.5">
                    {selectedTown.forecast} • Tropical Conditions
                  </p>
                </div>
              </div>

              {/* Live Metric Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Temperature</span>
                  <span className="text-xl font-extrabold text-slate-900">{selectedTown.temperature}°C</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Humidity</span>
                  <span className="text-xl font-extrabold text-blue-600">{selectedTown.humidity}%</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Wind Speed</span>
                  <span className="text-xl font-extrabold text-slate-700">{selectedTown.windSpeed} km/h</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">24-Hr PSI</span>
                  <span className="text-xl font-extrabold text-emerald-600">{selectedTown.psi}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Grid of Singapore Towns */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              All Singapore Tourist Districts (Click to View)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {SINGAPORE_TOWNS_WEATHER.map((t) => {
                const isSelected = selectedTown.town === t.town;
                return (
                  <button
                    key={t.town}
                    onClick={() => setSelectedTown(t)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-500/20 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className="font-bold text-xs text-slate-900 truncate">{t.town}</span>
                      {getWeatherIcon(t.forecast)}
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span className="text-[11px] font-medium truncate">{t.forecast}</span>
                      <span className="font-extrabold text-slate-900">{t.temperature}°C</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tropical Rain Preparedness Protocol */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-6 border border-indigo-800 space-y-4">
            <div className="flex items-center gap-2">
              <Umbrella className="w-5 h-5 text-sky-400" />
              <h3 className="font-bold text-base text-white">Tropical Rain Protocol: Staying Dry in Singapore</h3>
            </div>
            <p className="text-xs text-indigo-200 leading-relaxed max-w-3xl">
              Tropical rain in Singapore usually arrives in short 30-45 minute heavy bursts. The entire downtown core is connected by miles of air-conditioned underground walkways and subterranean MRT malls!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-1">
                <strong className="text-sky-300 block">Underground Links</strong>
                <p className="text-slate-300 text-[11px]">
                  Walk completely dry from Raffles Place to Marina Bay Sands or from Orchard to Somerset underground.
                </p>
              </div>
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-1">
                <strong className="text-sky-300 block">World-Class Indoor Domes</strong>
                <p className="text-slate-300 text-[11px]">
                  Cloud Forest, Flower Dome, Jewel Rain Vortex & ArtScience Museum are 100% climate-controlled.
                </p>
              </div>
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-1">
                <strong className="text-sky-300 block">Shaded Hawker Feasts</strong>
                <p className="text-slate-300 text-[11px]">
                  Lau Pa Sat and Maxwell are fully sheltered—enjoy hot peppery Bak Kut Teh while waiting for the rain to clear.
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigateToAttractionsWithFilter(true)}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl transition-colors shadow-xs"
            >
              <Compass className="w-3.5 h-3.5" />
              Filter All Indoor / Rain-Friendly Attractions
            </button>
          </div>
        </div>
      )}

      {/* Tab: 24-Hour Island Forecast */}
      {activeWeatherTab === '24hr' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">24-Hour Singapore Island Forecast</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              General islandwide outlook spanning morning, afternoon, evening, and night.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Morning (06:00 - 12:00)</span>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-base text-slate-900">Partly Cloudy</span>
                <CloudSun className="w-6 h-6 text-amber-500" />
              </div>
              <span className="text-xs text-slate-600 block">26°C - 29°C • Pleasant breeze</span>
            </div>

            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
              <span className="text-[10px] font-bold text-sky-800 uppercase">Afternoon (12:00 - 18:00)</span>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-base text-sky-950">Passing Showers</span>
                <CloudRain className="w-6 h-6 text-sky-500" />
              </div>
              <span className="text-xs text-sky-900 block">29°C - 32°C • Localized rain</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Evening (18:00 - 00:00)</span>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-base text-slate-900">Fair & Clear</span>
                <Sun className="w-6 h-6 text-amber-400" />
              </div>
              <span className="text-xs text-slate-600 block">28°C - 30°C • Great for Light Shows</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Night (00:00 - 06:00)</span>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-base text-slate-900">Fair / Calm</span>
                <CloudSun className="w-6 h-6 text-slate-400" />
              </div>
              <span className="text-xs text-slate-600 block">25°C - 27°C • Cool humidity</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab: 4-Day Outlook */}
      {activeWeatherTab === '4day' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">4-Day Singapore Weather Outlook</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Anticipated tropical conditions for upcoming travel planning.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { day: 'Day 1 (Today)', forecast: 'Afternoon Thundery Showers', temp: '25°C - 32°C', icon: CloudRain },
              { day: 'Day 2 (Tomorrow)', forecast: 'Passing Afternoon Showers', temp: '26°C - 31°C', icon: CloudSun },
              { day: 'Day 3', forecast: 'Fair & Sunny', temp: '26°C - 33°C', icon: Sun },
              { day: 'Day 4', forecast: 'Scattered Morning Showers', temp: '25°C - 31°C', icon: CloudRain }
            ].map((d, i) => {
              const Icon = d.icon;
              return (
                <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-slate-900 block">{d.day}</span>
                  <div className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-sky-600" />
                    <span className="text-xs font-medium text-slate-700">{d.forecast}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 pt-1 border-t border-slate-200">
                    Temp: {d.temp}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab: Air Quality & UV Index */}
      {activeWeatherTab === 'air-quality' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Singapore Air Quality (PSI) & UV Index</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Clean air metrics and tropical sun exposure advice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* PSI Metric */}
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900 uppercase">24-Hr PSI (Air Quality)</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-600 text-white">
                  Healthy / Good
                </span>
              </div>
              <div className="text-3xl font-extrabold text-emerald-950">
                41 <span className="text-sm font-normal text-emerald-800">PSI (0-50 Good)</span>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                Air quality is completely normal and safe for all outdoor sightseeing, cycling, and theme park activities.
              </p>
            </div>

            {/* UV Index */}
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900 uppercase">UV Index Meter</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-slate-950">
                  UV Level 8 (Very High)
                </span>
              </div>
              <div className="text-3xl font-extrabold text-amber-950">
                8.0 <span className="text-sm font-normal text-amber-800">Index</span>
              </div>
              <p className="text-xs text-amber-900 leading-relaxed">
                Singapore sits 1° north of the Equator. Apply SPF 50+ sunscreen, wear UV sunglasses, and stay hydrated between 11:00 AM and 15:00 PM.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
