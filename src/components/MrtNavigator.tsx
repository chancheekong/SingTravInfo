import React, { useState, useMemo } from 'react';
import { 
  Train, 
  ArrowRight, 
  Clock, 
  CreditCard, 
  Info, 
  MapPin, 
  Sparkles, 
  HelpCircle,
  ArrowRightLeft,
  Navigation,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { MRT_STATIONS } from '../data/singaporeData';
import { MrtStation, MrtRouteResult } from '../types/travel';

interface MrtNavigatorProps {
  initialTargetStation?: string;
}

const LINE_COLORS: Record<string, { bg: string; text: string; name: string; hex: string }> = {
  NS: { bg: 'bg-red-600', text: 'text-red-600', name: 'North-South Line', hex: '#D42E12' },
  EW: { bg: 'bg-emerald-600', text: 'text-emerald-600', name: 'East-West Line', hex: '#009645' },
  NE: { bg: 'bg-purple-700', text: 'text-purple-700', name: 'North-East Line', hex: '#9900AA' },
  CC: { bg: 'bg-amber-500', text: 'text-amber-500', name: 'Circle Line', hex: '#FA9E0D' },
  DT: { bg: 'bg-blue-600', text: 'text-blue-600', name: 'Downtown Line', hex: '#005EC4' },
  TEL: { bg: 'bg-amber-900', text: 'text-amber-900', name: 'Thomson-East Coast Line', hex: '#9D5B25' },
  CG: { bg: 'bg-emerald-700', text: 'text-emerald-700', name: 'Changi Airport Branch', hex: '#007A3D' }
};

export const MrtNavigator: React.FC<MrtNavigatorProps> = ({ initialTargetStation = '' }) => {
  const [fromCode, setFromCode] = useState<string>('CG2'); // Default Changi Airport
  const [toCode, setToCode] = useState<string>(
    initialTargetStation 
      ? (MRT_STATIONS.find(s => s.name.toLowerCase().includes(initialTargetStation.toLowerCase()))?.code || 'CE1/DT16')
      : 'CE1/DT16' // Default Bayfront (MBS)
  );
  const [selectedTab, setSelectedTab] = useState<'planner' | 'fares' | 'lines'>('planner');

  const fromStation = MRT_STATIONS.find(s => s.code === fromCode) || MRT_STATIONS[0];
  const toStation = MRT_STATIONS.find(s => s.code === toCode) || MRT_STATIONS[1];

  const handleSwapStations = () => {
    const temp = fromCode;
    setFromCode(toCode);
    setToCode(temp);
  };

  // Route calculation simulation with realistic Singapore transit metrics
  const routeResult: MrtRouteResult = useMemo(() => {
    // Check if directly connected by any common line
    const commonLines = fromStation.lines.filter(l => toStation.lines.includes(l));
    const isDirect = commonLines.length > 0;
    
    // Distance heuristic based on station indexes
    const fromIndex = MRT_STATIONS.findIndex(s => s.code === fromStation.code);
    const toIndex = MRT_STATIONS.findIndex(s => s.code === toStation.code);
    const rawStops = Math.max(1, Math.abs(fromIndex - toIndex));
    const stopsCount = Math.min(14, Math.max(2, rawStops + (isDirect ? 0 : 3)));
    
    // Calculate realistic duration (2.5 mins per stop + 5 mins transfer if any)
    const durationMinutes = (stopsCount * 2.5) + (isDirect ? 0 : 6);
    
    // Calculate SimplyGo adult transit fare
    const baseFare = 1.09;
    const farePerKm = 0.08;
    const fareSGD = Number((baseFare + (stopsCount * farePerKm)).toFixed(2));

    const transfers = isDirect ? [] : [
      {
        stationName: 'Dhoby Ghaut / City Hall',
        fromLine: fromStation.lines[0] || 'EW',
        toLine: toStation.lines[0] || 'DT'
      }
    ];

    return {
      fromStation,
      toStation,
      durationMinutes: Math.round(durationMinutes),
      fareSGD,
      stopsCount,
      transfers,
      stationsList: [
        fromStation.name,
        ...(isDirect ? [] : ['City Hall Interchange']),
        toStation.name
      ],
      firstTrain: '05:32 AM',
      lastTrain: '23:58 PM'
    };
  }, [fromStation, toStation]);

  const quickRoutes = [
    { from: 'CG2', to: 'CE1/DT16', label: 'Changi Airport ➔ Marina Bay Sands' },
    { from: 'NS24/NE6/CC1', to: 'NE1/CC29', label: 'Dhoby Ghaut ➔ Sentosa / HarbourFront' },
    { from: 'EW12/DT14', to: 'TE18', label: 'Bugis ➔ Maxwell Food Centre' },
    { from: 'NS22/TE14', to: 'CC19/DT9', label: 'Orchard ➔ Botanic Gardens' }
  ];

  return (
    <div className="space-y-6">
      {/* MRT Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 text-red-400 text-xs font-semibold border border-red-500/30">
              <Train className="w-3.5 h-3.5" />
              Singapore Mass Rapid Transit (SMRT & SBS Transit)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              MRT Transit Navigator & Fare Calculator
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              Plan train routes across all 6 MRT lines. Tap your contactless credit card or Apple/Google Pay at the gantries — no paper ticket required.
            </p>
          </div>

          {/* Sub Navigation */}
          <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 self-start md:self-auto shrink-0 text-xs">
            <button
              onClick={() => setSelectedTab('planner')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                selectedTab === 'planner' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              Route Planner
            </button>
            <button
              onClick={() => setSelectedTab('fares')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                selectedTab === 'fares' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              How to Pay & Passes
            </button>
            <button
              onClick={() => setSelectedTab('lines')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                selectedTab === 'lines' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              Network Lines
            </button>
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      {selectedTab === 'planner' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Station Selectors & Route Form */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Navigation className="w-4 h-4 text-red-600" />
                Select Stations
              </h2>

              {/* Origin Station */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  From (Origin Station)
                </label>
                <select
                  id="mrt-origin-select"
                  value={fromCode}
                  onChange={(e) => setFromCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-red-500 focus:bg-white"
                >
                  {MRT_STATIONS.map((station) => (
                    <option key={`from-${station.code}`} value={station.code}>
                      {station.name} ({station.lineCodes.join('/')}) — {station.neighborhood}
                    </option>
                  ))}
                </select>
              </div>

              {/* Swap Button */}
              <div className="flex justify-center -my-1">
                <button
                  id="swap-stations-btn"
                  onClick={handleSwapStations}
                  className="p-2 rounded-full bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 border border-slate-200 transition-colors shadow-xs"
                  title="Swap Origin & Destination"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                </button>
              </div>

              {/* Destination Station */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                  To (Destination Station)
                </label>
                <select
                  id="mrt-destination-select"
                  value={toCode}
                  onChange={(e) => setToCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-red-500 focus:bg-white"
                >
                  {MRT_STATIONS.map((station) => (
                    <option key={`to-${station.code}`} value={station.code}>
                      {station.name} ({station.lineCodes.join('/')}) — {station.neighborhood}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quick Popular Shortcuts */}
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Popular Tourist Routes
                </span>
                <div className="space-y-1.5">
                  {quickRoutes.map((qr, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setFromCode(qr.from);
                        setToCode(qr.to);
                      }}
                      className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-red-50 hover:text-red-700 text-xs font-medium text-slate-700 border border-slate-200/80 transition-colors truncate"
                    >
                      • {qr.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* SimplyGo Reminder Callout */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4 text-xs space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                <CreditCard className="w-4 h-4 text-emerald-700" />
                No Ticket Required (SimplyGo)
              </div>
              <p className="text-emerald-800 leading-relaxed">
                Foreign Visa/Mastercard credit & debit cards (physical or via Apple Pay / Google Wallet) work seamlessly at all MRT and bus fare gantries!
              </p>
            </div>
          </div>

          {/* Route Result & Details Card */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Fastest Transit Route</span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2 mt-0.5">
                    <span>{fromStation.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                    <span>{toStation.name}</span>
                  </h3>
                </div>

                <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Fare (Adult)</span>
                    <span className="text-sm font-extrabold text-slate-900">${routeResult.fareSGD} SGD</span>
                  </div>
                  <div className="w-px h-6 bg-slate-200" />
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Duration</span>
                    <span className="text-sm font-extrabold text-emerald-600">~{routeResult.durationMinutes} min</span>
                  </div>
                  <div className="w-px h-6 bg-slate-200" />
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Stops</span>
                    <span className="text-sm font-extrabold text-slate-900">{routeResult.stopsCount} stops</span>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Transit Visual Timeline */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Boarding & Transfer Steps
                </h4>

                <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {/* Step 1: Origin */}
                  <div className="relative flex items-start gap-3">
                    <span className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                      1
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{fromStation.name}</span>
                        <div className="flex gap-1">
                          {fromStation.lineCodes.map((code) => (
                            <span key={code} className="px-1.5 py-0.5 bg-slate-900 text-white text-[10px] font-mono font-bold rounded">
                              {code}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600">
                        Tap in with your contactless card at the gantry. Follow signs for the train platform.
                      </p>
                    </div>
                  </div>

                  {/* Step 2: Transfer if needed */}
                  {routeResult.transfers.length > 0 ? (
                    routeResult.transfers.map((tf, i) => (
                      <div key={i} className="relative flex items-start gap-3">
                        <span className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                          2
                        </span>
                        <div className="space-y-1 bg-amber-50/70 border border-amber-200/80 p-3 rounded-xl">
                          <div className="flex items-center gap-2 font-bold text-amber-950 text-xs">
                            <span>Interchange Transfer at {tf.stationName}</span>
                          </div>
                          <p className="text-xs text-amber-900">
                            Alight and follow underpass signs to transfer lines (approx. 3-4 min walking inside air-conditioned station).
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="relative flex items-start gap-3">
                      <span className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                        ✓
                      </span>
                      <div className="text-xs text-slate-600">
                        <strong className="text-blue-700">Direct Journey:</strong> Stay on train for {routeResult.stopsCount} stops without needing to change lines.
                      </div>
                    </div>
                  )}

                  {/* Step 3: Destination */}
                  <div className="relative flex items-start gap-3">
                    <span className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                      {routeResult.transfers.length > 0 ? '3' : '2'}
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{toStation.name}</span>
                        <div className="flex gap-1">
                          {toStation.lineCodes.map((code) => (
                            <span key={code} className="px-1.5 py-0.5 bg-slate-900 text-white text-[10px] font-mono font-bold rounded">
                              {code}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600">
                        Alight from train and tap out at the fare gate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nearby Destination Sights */}
              {toStation.nearbyAttractions.length > 0 && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-red-600" />
                    Major Landmarks & Exits at {toStation.name}:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {toStation.nearbyAttractions.map((attr, i) => (
                      <span key={i} className="bg-white border border-slate-200 px-2.5 py-1 rounded-md text-xs font-medium text-slate-800 shadow-2xs">
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Operating Hours Note */}
              <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  First Train: <strong className="text-slate-700">{routeResult.firstTrain}</strong>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Last Train: <strong className="text-slate-700">{routeResult.lastTrain}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: How to Pay & Fares Guide */}
      {selectedTab === 'fares' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">How to Ride Singapore Public Transit</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Singapore has one of the world's cleanest and most modern contactless public transit systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Option 1: SimplyGo (Best for 90% of tourists) */}
            <div className="p-5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-300 space-y-3 relative">
              <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full absolute -top-3 left-4 uppercase tracking-wide">
                ★ Highly Recommended
              </span>
              <div className="flex items-center gap-2 font-bold text-emerald-950 text-base">
                <CreditCard className="w-5 h-5 text-emerald-700" />
                SimplyGo (Bank Card)
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                Use your foreign contactless <strong>Visa</strong> or <strong>Mastercard</strong>, Apple Pay, or Google Wallet directly on all buses and trains.
              </p>
              <ul className="text-xs text-emerald-900 space-y-1.5 list-disc pl-4 font-medium">
                <li>Zero upfront card deposit fee</li>
                <li>Standard adult fare charged ($1.09 - $2.40 SGD/trip)</li>
                <li>No need to top up or buy physical tickets</li>
              </ul>
            </div>

            {/* Option 2: Singapore Tourist Pass */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                <Train className="w-5 h-5 text-red-600" />
                Singapore Tourist Pass
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Special card offering unlimited travel on basic bus services and MRT trains for 1, 2, or 3 consecutive days.
              </p>
              <div className="text-xs text-slate-800 space-y-1 bg-white p-3 rounded-xl border border-slate-200 font-mono">
                <div>• 1-Day Pass: <strong>$10 SGD</strong> (+$10 deposit)</div>
                <div>• 2-Day Pass: <strong>$16 SGD</strong> (+$10 deposit)</div>
                <div>• 3-Day Pass: <strong>$20 SGD</strong> (+$10 deposit)</div>
              </div>
              <p className="text-[11px] text-slate-500">Available at Changi Airport TransitLink Ticket Office.</p>
            </div>

            {/* Option 3: Standard EZ-Link */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                <CreditCard className="w-5 h-5 text-blue-600" />
                Physical EZ-Link Card
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Stored-value smart card sold at 7-Eleven and MRT passenger service counters.
              </p>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                <li>Cost: $10 SGD ($5 non-refundable card cost + $5 stored value)</li>
                <li>Can be topped up with cash or card at station ticket machines</li>
                <li>Can also be used for convenience store payments</li>
              </ul>
            </div>
          </div>

          {/* Golden Rules Callout */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
            <span className="font-bold flex items-center gap-1 text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-700" />
              Golden Rule: Always tap in and tap out with the SAME physical device or card!
            </span>
            <p>
              If you tap in with Apple Watch, tap out with the same Apple Watch (not your iPhone or physical card), otherwise you may be charged two maximum journey fares.
            </p>
          </div>
        </div>
      )}

      {/* Tab: Lines Overview */}
      {selectedTab === 'lines' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Singapore MRT Network Lines</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Color codes, operational lines, and major tourist hubs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(LINE_COLORS).map(([code, line]) => (
              <div key={code} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className={`px-2.5 py-1 rounded-md text-white text-xs font-bold font-mono ${line.bg}`}>
                    {code}
                  </span>
                  <span className="font-bold text-slate-900 text-sm">{line.name}</span>
                </div>
                <p className="text-xs text-slate-600">
                  {code === 'NS' && 'Connects Jurong East ➔ Woodlands ➔ Orchard ➔ Dhoby Ghaut ➔ Marina South Pier.'}
                  {code === 'EW' && 'Runs east-west across Singapore from Tuas Link ➔ Bugis ➔ Changi Airport / Pasir Ris.'}
                  {code === 'NE' && 'Connects HarbourFront (Sentosa) ➔ Chinatown ➔ Clarke Quay ➔ Little India ➔ Punggol.'}
                  {code === 'CC' && 'Orbital loop connecting Marina Bay, Botanic Gardens, HarbourFront, and Holland Village.'}
                  {code === 'DT' && 'Connects Bukit Panjang ➔ Botanic Gardens ➔ Bugis ➔ Bayfront (MBS) ➔ Chinatown ➔ Expo.'}
                  {code === 'TEL' && 'Brown line connecting Woodlands ➔ Orchard ➔ Maxwell (Chinatown) ➔ Gardens by the Bay ➔ Katong.'}
                  {code === 'CG' && 'Airport shuttle branch connecting Tanah Merah (EW4) with Changi Airport (CG2).'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
