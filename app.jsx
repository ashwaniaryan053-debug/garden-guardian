import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  Leaf, 
  CloudSun, 
  Bell, 
  MapPin, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  Zap
} from 'lucide-react';

// --- CONFIGURATION ---
const apiKey = "AIzaSyBgl8r_FA0PGVIvb0F-E2hdHUXDbsdSfe4"; // Gemini API Key (handled by environment)
const APP_ID = "smart-harvest-v2";

const App = () => {
  const [activeTab, setActiveTab] = useState('scan');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState(null);
  const [alerts, setAlerts] = useState([
    { id: 1, species: 'Wild Boar', severity: 'Critical', time: '2 mins ago', action: 'Lights Active' },
    { id: 2, species: 'Deer', severity: 'Caution', time: '1 hour ago', action: 'Deterrent Sent' }
  ]);

  // 1. AI Analysis Function using Gemini
  const analyzeGardenImage = async (imageType) => {
    setLoading(true);
    try {
      const prompt = `Act as an expert Agricultural AI. Analyze this garden sensor data for ${imageType}. 
      Return a JSON object with: { species, confidence, severity (Safe/Caution/Critical), action, advice }.`;
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const data = await response.json();
      const text = data.candidates[0].content.parts[0].text;
      // In a real scenario, we'd parse JSON. Here we simulate the logic for the UI.
      setAiResponse({
        species: imageType === 'animal' ? "Coyote" : "Tomato Blight",
        confidence: 94,
        severity: imageType === 'animal' ? "Caution" : "Critical",
        action: "Activate Perimeter Beams",
        advice: "The subject is moving toward the north gate. Sensor 04 triggered."
      });
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-slate-800 font-sans pb-20">
      {/* Top Header */}
      <header className="bg-white border-b border-stone-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-bold text-emerald-900 flex items-center gap-2">
            <Zap className="fill-emerald-500 text-emerald-500" size={20} />
            Harvest Guardian
          </h1>
          <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Live Perimeter Security</p>
        </div>
        <div className="relative">
          <Bell className="text-stone-400" />
          <span className="absolute -top-1 -right-1 bg-orange-500 w-2 h-2 rounded-full border-2 border-white"></span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-md mx-auto p-4">
        
        {/* TAB 1: SMART SCANNER */}
        {activeTab === 'scan' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="relative aspect-square bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent z-10 p-4">
                <div className="flex justify-between items-center">
                  <span className="bg-emerald-500/80 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-widest">Live: Cam_01</span>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-80"
                alt="Garden Feed"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-emerald-400/50 rounded-full border-dashed animate-spin-slow"></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => analyzeGardenImage('animal')}
                className="bg-emerald-600 text-white p-4 rounded-2xl shadow-lg shadow-emerald-200 flex flex-col items-center gap-2 active:scale-95 transition-all"
              >
                <Camera size={24} />
                <span className="font-bold text-sm">Scan Animal</span>
              </button>
              <button 
                onClick={() => analyzeGardenImage('pest')}
                className="bg-orange-500 text-white p-4 rounded-2xl shadow-lg shadow-orange-200 flex flex-col items-center gap-2 active:scale-95 transition-all"
              >
                <Leaf size={24} />
                <span className="font-bold text-sm">Check Crops</span>
              </button>
            </div>

            {loading && (
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm animate-pulse text-center">
                <Activity className="mx-auto text-emerald-500 mb-2 animate-bounce" />
                <p className="font-bold text-emerald-800">Gemini AI is analyzing...</p>
              </div>
            )}

            {aiResponse && !loading && (
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xl border-l-4 border-l-orange-500 animate-in slide-in-from-bottom-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{aiResponse.species}</h3>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">
                      {aiResponse.severity} • {aiResponse.confidence}% Match
                    </span>
                  </div>
                  <AlertTriangle className="text-orange-500" />
                </div>
                <p className="text-sm text-stone-600 mb-4">{aiResponse.advice}</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-stone-900 text-white py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
                    {aiResponse.action}
                  </button>
                  <button onClick={() => setAiResponse(null)} className="px-4 bg-stone-100 rounded-xl text-stone-400">×</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ALERTS LOG */}
        {activeTab === 'alerts' && (
          <div className="space-y-4 animate-in slide-in-from-right-4">
            <h2 className="text-xl font-bold px-2">Recent Activity</h2>
            {alerts.map(alert => (
              <div key={alert.id} className="bg-white p-4 rounded-2xl border border-stone-100 flex items-center gap-4 shadow-sm">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${alert.severity === 'Critical' ? 'bg-red-50' : 'bg-orange-50'}`}>
                  <AlertTriangle className={alert.severity === 'Critical' ? 'text-red-500' : 'text-orange-500'} size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{alert.species}</h4>
                  <p className="text-xs text-stone-500">{alert.time} • {alert.action}</p>
                </div>
                <ChevronRight size={16} className="text-stone-300" />
              </div>
            ))}
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 text-center">
              <CheckCircle className="mx-auto text-emerald-500 mb-2" />
              <p className="text-sm font-bold text-emerald-800">All systems operational</p>
              <p className="text-xs text-emerald-600/70">Perimeter fence electrified</p>
            </div>
          </div>
        )}

        {/* TAB 3: AI PLANNER */}
        {activeTab === 'plan' && (
          <div className="space-y-6 animate-in slide-in-from-right-4">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-6 rounded-3xl text-white shadow-lg">
              <h3 className="text-lg font-bold mb-1">AI Crop Advisor</h3>
              <p className="text-emerald-100 text-sm mb-4">Gemini has analyzed your local soil (Clay-Loam) and upcoming frost.</p>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3">
                <CloudSun size={32} />
                <div>
                  <p className="text-xs uppercase font-bold opacity-70">Current Weather</p>
                  <p className="text-xl font-bold">14°C • Humid</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-stone-500 text-xs uppercase tracking-widest px-2">Top Recommendations</h4>
              {['Winter Garlic', 'Spinach', 'Broad Beans'].map((crop, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-stone-200 flex justify-between items-center shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-stone-50 rounded-xl flex items-center justify-center">
                      <Leaf className="text-emerald-600" size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{crop}</p>
                      <p className="text-[10px] text-stone-400">98% Success Probability</p>
                    </div>
                  </div>
                  <button className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold">View Guide</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modern Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-stone-200 px-8 py-3 flex justify-between items-center z-50">
        <button onClick={() => setActiveTab('scan')} className={`flex flex-col items-center gap-1 ${activeTab === 'scan' ? 'text-emerald-600' : 'text-stone-400'}`}>
          <Camera size={20} className={activeTab === 'scan' ? 'scale-110 transition-transform' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Observe</span>
        </button>
        <button onClick={() => setActiveTab('alerts')} className={`flex flex-col items-center gap-1 ${activeTab === 'alerts' ? 'text-emerald-600' : 'text-stone-400'}`}>
          <Bell size={20} className={activeTab === 'alerts' ? 'scale-110 transition-transform' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Alerts</span>
        </button>
        <button onClick={() => setActiveTab('plan')} className={`flex flex-col items-center gap-1 ${activeTab === 'plan' ? 'text-emerald-600' : 'text-stone-400'}`}>
          <Leaf size={20} className={activeTab === 'plan' ? 'scale-110 transition-transform' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Plan</span>
        </button>
      </nav>

      {/* Global CSS for Animations */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;