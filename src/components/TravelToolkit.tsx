import React, { useState } from 'react';
import { 
  Wrench, 
  DollarSign, 
  BookOpen, 
  ShieldAlert, 
  PhoneCall, 
  Wifi, 
  Volume2, 
  Check, 
  AlertTriangle, 
  Info,
  HelpCircle,
  Sparkles,
  ArrowRightLeft,
  Share2
} from 'lucide-react';
import { SINGLISH_DICTIONARY, SINGAPORE_RULES_FINES, EXCHANGE_RATES_SGD } from '../data/singaporeData';
import { SinglishTerm, SingaporeRuleFine } from '../types/travel';

export const TravelToolkit: React.FC = () => {
  const [activeToolkitTab, setActiveToolkitTab] = useState<'currency' | 'singlish' | 'rules' | 'emergency'>('currency');

  // Currency Converter State
  const [amountSGD, setAmountSGD] = useState<number>(100);
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);

  const targetRate = EXCHANGE_RATES_SGD[selectedCurrency] || EXCHANGE_RATES_SGD['USD'];
  const convertedAmount = (amountSGD * targetRate.rate).toFixed(2);

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      setSpeakingWord(text);
      utterance.onend = () => setSpeakingWord(null);
      utterance.onerror = () => setSpeakingWord(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolkit Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 text-red-300 text-xs font-semibold border border-red-500/30">
              <Wrench className="w-3.5 h-3.5 text-red-400" />
              Singapore Practical Travel Toolkit
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Currency, Local Slang, Customs & Helplines
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              Essential Singapore tourist tools: Live SGD currency calculator, audio Singlish dictionary, the "Fine City" customs rules, and free Wireless@SGx Wi-Fi connection guide.
            </p>
          </div>

          {/* Sub Navigation */}
          <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 self-start md:self-auto shrink-0 text-xs">
            <button
              onClick={() => setActiveToolkitTab('currency')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                activeToolkitTab === 'currency' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              SGD Converter
            </button>
            <button
              onClick={() => setActiveToolkitTab('singlish')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                activeToolkitTab === 'singlish' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              Singlish Slang
            </button>
            <button
              onClick={() => setActiveToolkitTab('rules')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                activeToolkitTab === 'rules' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              Laws & Fines
            </button>
            <button
              onClick={() => setActiveToolkitTab('emergency')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                activeToolkitTab === 'emergency' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              Emergency & Wi-Fi
            </button>
          </div>
        </div>
      </div>

      {/* Tab: SGD Currency Converter */}
      {activeToolkitTab === 'currency' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Live SGD Currency Calculator</h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Convert Singapore Dollars (SGD) instantly into major global currencies.
              </p>
            </div>

            {/* Converter Form */}
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase block">
                  Amount in Singapore Dollars (SGD $)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-slate-400">S$</span>
                  <input
                    type="number"
                    min="1"
                    value={amountSGD}
                    onChange={(e) => setAmountSGD(Math.max(0, Number(e.target.value)))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xl font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-red-500"
                  />
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-1.5 pt-2 text-xs">
                  <span className="text-[11px] text-slate-400 font-semibold mr-1">Common costs:</span>
                  {[
                    { label: 'Hawker Meal ($5)', val: 5 },
                    { label: 'Cloud Forest ($32)', val: 32 },
                    { label: 'Chilli Crab ($60)', val: 60 },
                    { label: 'USS Ticket ($83)', val: 83 },
                    { label: '$200 SGD', val: 200 }
                  ].map((p) => (
                    <button
                      key={p.label}
                      onClick={() => setAmountSGD(p.val)}
                      className="px-2.5 py-1 bg-white border border-slate-200 hover:border-red-300 hover:text-red-600 rounded-md font-medium text-slate-700 transition-colors"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Converted Output Card */}
              <div className="p-5 bg-gradient-to-br from-red-600 to-red-700 text-white rounded-2xl shadow-md space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-red-100 font-bold uppercase">Converted Result</span>
                  <select
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                    className="bg-white/20 text-white border border-white/30 rounded-lg px-3 py-1 text-xs font-bold focus:outline-hidden"
                  >
                    {Object.entries(EXCHANGE_RATES_SGD).map(([code, info]) => (
                      <option key={code} value={code} className="text-slate-900">
                        {code} — {info.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-3xl sm:text-4xl font-black tracking-tight">
                  {targetRate.symbol} {convertedAmount} <span className="text-lg font-semibold text-red-200">{selectedCurrency}</span>
                </div>

                <p className="text-xs text-red-100/90 pt-1 border-t border-white/20">
                  Exchange rate reference: 1 SGD ≈ {targetRate.rate} {selectedCurrency} ({targetRate.name})
                </p>
              </div>
            </div>
          </div>

          {/* Tipping & Payment Etiquette */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Info className="w-4 h-4 text-red-600" />
                Singapore Tipping & Tax Guide
              </h3>

              <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200/80 space-y-1">
                  <strong className="text-emerald-950 block font-bold">🚫 Zero Tipping Required</strong>
                  <p className="text-emerald-900">
                    Tipping is not customary in Singapore. Hawker stalls, taxi drivers, bars, and food courts do not expect tips.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <strong className="text-slate-900 block font-bold">The "++" (Plus Plus) in Restaurants</strong>
                  <p className="text-slate-600">
                    Sit-down restaurant menus display prices with "++" (e.g. $20++). This means <strong>10% Service Charge</strong> + <strong>9% GST (Goods and Services Tax)</strong> will be added to the final bill.
                  </p>
                </div>

                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-1">
                  <strong className="text-amber-950 block font-bold">GST Tourist Refund (eTRS)</strong>
                  <p className="text-amber-900">
                    Spend more than $100 SGD at participating retailers and claim back the 9% GST at Changi Airport electronic kiosks before flying home!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Singlish Slang Dictionary */}
      {activeToolkitTab === 'singlish' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Singlish Vocabulary & Audio Guide</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Singlish is Singapore’s colorful creole language blending English, Hokkien, Malay, Cantonese, and Tamil. Listen to pronunciations below!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SINGLISH_DICTIONARY.map((item) => (
              <div
                key={item.word}
                className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-base text-slate-900">{item.word}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">
                      {item.tone}
                    </span>
                  </div>

                  <button
                    onClick={() => handleSpeak(`${item.word}. ${item.example}`)}
                    className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold shadow-2xs transition-colors"
                    title="Listen to pronunciation"
                  >
                    <Volume2 className={`w-3.5 h-3.5 ${speakingWord?.includes(item.word) ? 'text-red-600 animate-bounce' : 'text-slate-600'}`} />
                    <span>Listen</span>
                  </button>
                </div>

                <div className="text-xs space-y-1.5">
                  <div>
                    <span className="text-slate-400 font-bold uppercase text-[10px]">Meaning:</span>
                    <p className="text-slate-800 font-medium">{item.literalMeaning}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase text-[10px]">How to Use:</span>
                    <p className="text-slate-600">{item.usage}</p>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
                    <span className="text-red-600 font-bold text-[10px] block uppercase">Example in Real Life:</span>
                    <p className="text-slate-900 font-semibold italic mt-0.5">"{item.example}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Laws & Fines Guide */}
      {activeToolkitTab === 'rules' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-red-100 text-red-800 text-xs font-bold">
              Singapore: "A Fine City"
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-2">Official Guidelines & Cleanliness Laws</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Singapore is famous for its clean streets, safety, and strict public hygiene enforcement. Keep these in mind!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SINGAPORE_RULES_FINES.map((rule, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                      {rule.severity}
                    </span>
                    <span className="font-extrabold text-xs text-red-600 font-mono">
                      {rule.fineSGD}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm">{rule.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{rule.reason}</p>
                </div>

                <div className="pt-2 border-t border-slate-200/80 text-xs text-emerald-900 font-medium bg-emerald-50/70 p-2.5 rounded-lg border border-emerald-200">
                  <strong className="text-emerald-950 block text-[10px] uppercase">How to Stay Safe:</strong>
                  {rule.howToAvoid}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Emergency & Wireless@SGx */}
      {activeToolkitTab === 'emergency' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Emergency Phone Directory */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-red-600" />
              Essential Emergency Numbers
            </h2>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-200">
                <div>
                  <span className="font-bold text-slate-900 text-sm block">Police Helpline</span>
                  <span className="text-slate-500 text-[11px]">Toll-free emergency dispatch</span>
                </div>
                <span className="text-xl font-black text-red-700 font-mono">999</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-200">
                <div>
                  <span className="font-bold text-slate-900 text-sm block">Ambulance & Fire Rescue (SCDF)</span>
                  <span className="text-slate-500 text-[11px]">Emergency medical services</span>
                </div>
                <span className="text-xl font-black text-red-700 font-mono">995</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <span className="font-bold text-slate-900 text-sm block">Tourist Helpline (STB)</span>
                  <span className="text-slate-500 text-[11px]">Tourist assistance & enquiries</span>
                </div>
                <span className="text-sm font-bold text-slate-900 font-mono">1800 736 2000</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <span className="font-bold text-slate-900 text-sm block">Changi Airport 24/7 Hotline</span>
                  <span className="text-slate-500 text-[11px]">Flight and terminal assistance</span>
                </div>
                <span className="text-sm font-bold text-slate-900 font-mono">+65 6595 6868</span>
              </div>
            </div>
          </div>

          {/* Wireless@SGx Free Wi-Fi Guide */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Wifi className="w-5 h-5 text-emerald-600" />
              Wireless@SGx (Nationwide Free Wi-Fi)
            </h2>

            <p className="text-xs text-slate-600 leading-relaxed">
              Foreign visitors can connect to high-speed encrypted government Wi-Fi at all MRT stations, shopping malls, museums, and public spaces for free!
            </p>

            <div className="space-y-3 text-xs">
              <div className="flex gap-2.5 items-start">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                <p className="text-slate-700">Download the official <strong>Wireless@SGx</strong> app from App Store or Google Play Store.</p>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                <p className="text-slate-700">Select <strong>"Foreign Tourist"</strong> and register with your passport number and foreign mobile number to receive a verification SMS.</p>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                <p className="text-slate-700">Install the security profile. Your phone will auto-connect to "@Wireless@SGx" islandwide automatically!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
