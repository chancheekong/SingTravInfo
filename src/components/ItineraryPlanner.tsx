import React, { useState } from 'react';
import { 
  CalendarDays, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Copy, 
  Check, 
  DollarSign, 
  Clock, 
  Sparkles, 
  MapPin, 
  Share2, 
  Bookmark,
  FileText,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CURATED_ITINERARIES } from '../data/singaporeData';
import { TripItinerary, ItineraryDay, ItineraryStop, Attraction } from '../types/travel';

interface ItineraryPlannerProps {
  savedAttractions: Attraction[];
  onNavigateToMrt: (stationName: string) => void;
  customItinerary?: TripItinerary | null;
  onUpdateItinerary?: (itinerary: TripItinerary) => void;
}

export const ItineraryPlanner: React.FC<ItineraryPlannerProps> = ({
  savedAttractions,
  onNavigateToMrt,
  customItinerary,
  onUpdateItinerary
}) => {
  const [currentItinerary, setCurrentItinerary] = useState<TripItinerary>(
    customItinerary || CURATED_ITINERARIES[0]
  );
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New Stop Form State
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState<ItineraryStop['timeSlot']>('Morning');
  const [newCategory, setNewCategory] = useState<ItineraryStop['category']>('Attraction');
  const [newDuration, setNewDuration] = useState<number>(1.5);
  const [newCost, setNewCost] = useState<number>(0);
  const [newNotes, setNewNotes] = useState('');
  const [newNearestMrt, setNewNearestMrt] = useState('');

  const currentDay = currentItinerary.days.find((d) => d.dayNumber === selectedDayNumber) || currentItinerary.days[0];

  // Calculate Itinerary Totals
  const totalCost = currentItinerary.days.reduce((acc, day) => {
    return acc + day.stops.reduce((sum, stop) => sum + (stop.costSGD || 0), 0);
  }, 0);

  const totalStopsCount = currentItinerary.days.reduce((acc, day) => acc + day.stops.length, 0);

  const handleSelectPreset = (preset: TripItinerary) => {
    setCurrentItinerary(JSON.parse(JSON.stringify(preset)));
    setSelectedDayNumber(1);
  };

  const handleMoveStop = (index: number, direction: 'up' | 'down') => {
    const newStops = [...currentDay.stops];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newStops.length) return;

    const temp = newStops[index];
    newStops[index] = newStops[targetIndex];
    newStops[targetIndex] = temp;

    updateCurrentDayStops(newStops);
  };

  const handleDeleteStop = (stopId: string) => {
    const newStops = currentDay.stops.filter((s) => s.id !== stopId);
    updateCurrentDayStops(newStops);
  };

  const updateCurrentDayStops = (newStops: ItineraryStop[]) => {
    const updatedDays = currentItinerary.days.map((d) => {
      if (d.dayNumber === selectedDayNumber) {
        return { ...d, stops: newStops };
      }
      return d;
    });
    const updated = { ...currentItinerary, days: updatedDays };
    setCurrentItinerary(updated);
    if (onUpdateItinerary) onUpdateItinerary(updated);
  };

  const handleAddNewStopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newStop: ItineraryStop = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      locationName: newLocation.trim() || newTitle.trim(),
      timeSlot: newTimeSlot,
      category: newCategory,
      durationHours: Number(newDuration),
      costSGD: Number(newCost),
      notes: newNotes.trim(),
      nearestMrt: newNearestMrt.trim()
    };

    updateCurrentDayStops([...currentDay.stops, newStop]);

    // Reset Form
    setNewTitle('');
    setNewLocation('');
    setNewNotes('');
    setNewCost(0);
    setNewNearestMrt('');
    setShowAddModal(false);
  };

  const handleAddDay = () => {
    const newDayNum = currentItinerary.days.length + 1;
    const newDay: ItineraryDay = {
      dayNumber: newDayNum,
      theme: `Day ${newDayNum} Singapore Exploration`,
      stops: []
    };
    const updated = {
      ...currentItinerary,
      durationDays: newDayNum,
      days: [...currentItinerary.days, newDay]
    };
    setCurrentItinerary(updated);
    setSelectedDayNumber(newDayNum);
  };

  const handleCopySummary = () => {
    let text = `🇸🇬 ${currentItinerary.title}\n`;
    text += `Total Budget: $${totalCost} SGD | ${currentItinerary.days.length} Days\n\n`;

    currentItinerary.days.forEach((d) => {
      text += `📅 DAY ${d.dayNumber}: ${d.theme}\n`;
      d.stops.forEach((s) => {
        text += ` • [${s.timeSlot}] ${s.title} (${s.durationHours}h, $${s.costSGD} SGD)\n`;
        if (s.nearestMrt) text += `   MRT: ${s.nearestMrt}\n`;
        if (s.notes) text += `   Tip: ${s.notes}\n`;
      });
      text += '\n';
    });

    navigator.clipboard.writeText(text);
    setCopied(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 text-red-300 text-xs font-semibold border border-red-500/30">
              <CalendarDays className="w-3.5 h-3.5 text-red-400" />
              Singapore Day-by-Day Trip Builder
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {currentItinerary.title}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              {currentItinerary.description}
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="copy-itinerary-btn"
              onClick={handleCopySummary}
              className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
            >
              {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Itinerary summary'}</span>
            </button>
          </div>
        </div>

        {/* Preset Selectors */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-bold uppercase text-[10px] mr-1">Load Curated Preset:</span>
          {CURATED_ITINERARIES.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                currentItinerary.id === preset.id
                  ? 'bg-red-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {preset.title}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Duration</span>
          <span className="text-lg font-extrabold text-slate-900">{currentItinerary.days.length} Days</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Total Stops</span>
          <span className="text-lg font-extrabold text-red-600">{totalStopsCount} Activities</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Est. Trip Cost</span>
          <span className="text-lg font-extrabold text-emerald-600">${totalCost} SGD</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Pace</span>
          <span className="text-lg font-extrabold text-slate-900">{currentItinerary.targetPace}</span>
        </div>
      </div>

      {/* Days Tabs Header */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {currentItinerary.days.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => setSelectedDayNumber(day.dayNumber)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 flex items-center gap-2 ${
              selectedDayNumber === day.dayNumber
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>Day {day.dayNumber}</span>
            <span className="text-[10px] opacity-75 font-normal">({day.stops.length} stops)</span>
          </button>
        ))}

        <button
          onClick={handleAddDay}
          className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors shrink-0 flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Day</span>
        </button>
      </div>

      {/* Current Day Schedule Board */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold text-red-600 uppercase">Day {currentDay.dayNumber} Focus</span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
              {currentDay.theme}
            </h2>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-colors self-start sm:self-auto shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Stop</span>
          </button>
        </div>

        {/* Stops List */}
        {currentDay.stops.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl p-6">
            <CalendarDays className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h4 className="font-bold text-slate-800 text-sm">No stops scheduled for Day {currentDay.dayNumber} yet</h4>
            <p className="text-xs text-slate-500 mt-1 mb-4">Add your own stops or load saved wishlist attractions.</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800"
            >
              + Add First Stop
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {currentDay.stops.map((stop, index) => (
              <div
                key={stop.id}
                className="bg-slate-50 rounded-xl border border-slate-200 p-4 hover:border-slate-300 transition-all flex flex-col sm:flex-row gap-4 justify-between items-start"
              >
                {/* Left Time & Sequence */}
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-900 font-extrabold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                    {index + 1}
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                        {stop.timeSlot}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">
                        {stop.category}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {stop.costSGD === 0 ? 'Free' : `$${stop.costSGD} SGD`}
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      {stop.title}
                    </h3>

                    {stop.notes && (
                      <p className="text-xs text-slate-600 italic bg-white/80 p-2 rounded-lg border border-slate-200/60">
                        💡 {stop.notes}
                      </p>
                    )}

                    {stop.nearestMrt && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                        <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                        <span className="font-medium text-slate-700">{stop.nearestMrt}</span>
                        <button
                          onClick={() => onNavigateToMrt(stop.nearestMrt?.split('(')[0].trim() || '')}
                          className="text-[11px] text-red-700 font-bold underline ml-1 hover:text-red-800"
                        >
                          MRT Directions
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Reordering Controls */}
                <div className="flex sm:flex-col items-center gap-1 self-end sm:self-center shrink-0">
                  <button
                    onClick={() => handleMoveStop(index, 'up')}
                    disabled={index === 0}
                    className="p-1.5 rounded-md hover:bg-slate-200 text-slate-500 disabled:opacity-30 disabled:hover:bg-transparent"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleMoveStop(index, 'down')}
                    disabled={index === currentDay.stops.length - 1}
                    className="p-1.5 rounded-md hover:bg-slate-200 text-slate-500 disabled:opacity-30 disabled:hover:bg-transparent"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteStop(stop.id)}
                    className="p-1.5 rounded-md hover:bg-red-100 text-red-600 transition-colors"
                    title="Delete Stop"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Custom Stop Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setShowAddModal(false)}
          />
          <div className="relative bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl z-10 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Add Stop to Day {currentDay.dayNumber}</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddNewStopSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Activity / Place Name *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Afternoon Tea at Raffles Hotel"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Time Slot</label>
                  <select
                    value={newTimeSlot}
                    onChange={(e) => setNewTimeSlot(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                  >
                    <option value="Attraction">Attraction</option>
                    <option value="Food">Food / Dining</option>
                    <option value="Activity">Activity / Tour</option>
                    <option value="Transit">Transit</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Est. Cost (SGD)</label>
                  <input
                    type="number"
                    min="0"
                    value={newCost}
                    onChange={(e) => setNewCost(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Nearest MRT Station</label>
                  <input
                    type="text"
                    value={newNearestMrt}
                    onChange={(e) => setNewNearestMrt(e.target.value)}
                    placeholder="e.g. City Hall (NS25/EW13)"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Local Tips or Notes</label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="e.g. Dress code smart casual, reserve 2 weeks in advance."
                  rows={2}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700"
                >
                  Save to Itinerary
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
