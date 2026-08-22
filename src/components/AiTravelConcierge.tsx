import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Copy, 
  Check, 
  RefreshCw, 
  Compass, 
  UtensilsCrossed, 
  Train, 
  Umbrella,
  MessageSquare
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const AiTravelConcierge: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello and welcome to Singapore! 🇸🇬 I'm your SG Travel AI Concierge. How can I help you today? I can plan custom daily itineraries, recommend Michelin hawker stalls, guide you on MRT transit routes, or suggest rainy-day indoor alternatives!",
      timestamp: 'Just now'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    { text: 'Plan a 3-day itinerary for a family with 2 young kids', icon: Compass },
    { text: 'Best Halal Michelin food spots near Marina Bay & Bugis', icon: UtensilsCrossed },
    { text: 'What should I do right now if it starts raining heavily in Singapore?', icon: Umbrella },
    { text: 'How do I take the MRT from Changi Airport to Orchard Road using SimplyGo?', icon: Train }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query.trim(),
      timestamp: new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response from AI Concierge');
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: data.reply || "I'm sorry, I couldn't generate a response right now. Please try again!",
        timestamp: new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      // Fallback local smart response if backend is offline
      const fallbackMsg: ChatMessage = {
        id: `bot-fallback-${Date.now()}`,
        role: 'assistant',
        content: getLocalFallbackAnswer(query),
        timestamp: new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-red-950 text-white rounded-2xl p-6 sm:p-8 border border-red-900/50 shadow-md">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-semibold border border-red-500/30 w-fit mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Powered by Gemini 3.7 Flash
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Singapore Smart Travel Concierge
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mt-1">
          Ask anything about Singapore attractions, MRT transit times, halal dining, dietary restrictions, local laws, or request customized day-by-day travel schedules!
        </p>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[650px] overflow-hidden">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                  SG
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-red-600 text-white rounded-br-none shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-900 rounded-bl-none shadow-2xs space-y-2'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>

                {msg.role === 'assistant' && (
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[10px] text-slate-400">
                    <span>{msg.timestamp}</span>
                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="flex items-center gap-1 hover:text-slate-700 transition-colors"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-600 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs shrink-0 animate-pulse">
                SG
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-500 flex items-center gap-2 shadow-2xs">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-red-600" />
                <span>Generating recommendations for Singapore...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        {messages.length <= 2 && (
          <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Try asking:</span>
            {samplePrompts.map((p, idx) => {
              const Icon = p.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.text)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-red-300 hover:text-red-700 text-xs text-slate-700 font-medium whitespace-nowrap shrink-0 transition-colors shadow-2xs"
                >
                  <Icon className="w-3.5 h-3.5 text-red-600 shrink-0" />
                  <span>{p.text}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Chat Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <input
              id="ai-chat-input"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about Singapore itineraries, MRT tips, Michelin hawker stalls..."
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-red-500 focus:bg-white transition-colors"
            />
            <button
              id="ai-chat-send"
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="px-5 py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-xl font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5 shadow-xs shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Fallback logic in case of network disconnect
function getLocalFallbackAnswer(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('rain') || q.includes('weather')) {
    return `🌧️ **Singapore Rainy Day Recommendations:**\n\n1. **Cloud Forest & Flower Dome at Gardens by the Bay**: 100% climate-controlled, mist-filled indoor domes with a 35m waterfall.\n2. **Jewel Changi Rain Vortex**: Fully sheltered inside the airport terminal with 4 levels of shopping and dining.\n3. **ArtScience Museum**: Futuristic interactive digital installations by teamLab.\n4. **The Shoppes at Marina Bay Sands**: Connected directly by underground tunnels to Bayfront MRT.\n5. **National Gallery Singapore**: Massive indoor historic visual arts museum with covered walkways.`;
  }
  if (q.includes('halal')) {
    return `🍽️ **Top Halal Food Spots in Singapore:**\n\n1. **Singapore Zam Zam (Opposite Sultan Mosque)**: Legendary crispy mutton & chicken murtabak (est. 1908).\n2. **Satay Street at Lau Pa Sat (Stalls 7 & 8)**: Charcoal-grilled halal chicken and beef satay with peanut gravy.\n3. **Geylang Serai Market**: Incredible authentic Malay Nasi Padang and Beef Rendang.\n4. **Maxwell Food Centre**: Old Nyonya Laksa and Malay Chicken Rice stalls.\n5. **Haji Lane & Arab Street**: Dozens of Turkish, Lebanese, and modern Halal cafes.`;
  }
  if (q.includes('mrt') || q.includes('changi') || q.includes('transit')) {
    return `🚇 **How to Ride the MRT in Singapore:**\n\n• **Payment (SimplyGo)**: Tap any foreign contactless **Visa or Mastercard** (physical or Apple/Google Pay) directly at the gantries. Zero tickets needed!\n• **From Changi Airport to City**: Board at Changi Airport Station (CG2), ride 2 stops to Tanah Merah (EW4), then cross the platform to board the East-West Line towards Tuas Link directly to Bugis, City Hall, or Raffles Place. (~35 mins, ~$1.95 SGD).`;
  }
  return `🇸🇬 **Singapore Travel Tip:**\n\nSingapore is compact, safe, and super easy to navigate! Tap your credit card directly on MRT trains, try Hainanese Chicken Rice at Maxwell Food Centre for under $6 SGD, and catch the free Garden Rhapsody light show at Gardens by the Bay at 19:45 and 20:45 nightly. Let me know if you want a day-by-day plan!`;
}
