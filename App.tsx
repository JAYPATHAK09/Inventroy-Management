
import React, { useState, useCallback } from 'react';
import { 
  Sparkles, LayoutDashboard, Users, ShoppingCart, Package, 
  BarChart3, FileText, Settings, Moon, LogOut, Search, 
  Bell, Mail, ChevronDown, RefreshCw, Loader2, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { MOCK_INVENTORY } from './constants';
import { InventoryAnalysis } from './types';
import { analyzeInventory } from './services/geminiService';
import { StatsCards } from './components/StatsCards';
import { InventoryTable } from './components/InventoryTable';
import { AnalysisPanel } from './components/AnalysisPanel';
import { DataVisualization } from './components/DataVisualization';

const Sidebar = () => (
  <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-100 flex flex-col z-50">
    <div className="p-6 flex items-center gap-3">
      <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
        <Sparkles className="text-white w-6 h-6" />
      </div>
      <span className="text-xl font-bold text-slate-900">NexOptima</span>
    </div>

    <nav className="flex-1 px-4 py-4 space-y-1">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-4 mt-2">Menu</div>
      <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
      <NavItem icon={<Users size={20} />} label="Vendors" />
      <NavItem icon={<ShoppingCart size={20} />} label="Orders" />
      <NavItem icon={<Package size={20} />} label="Products" />
      <NavItem icon={<BarChart3 size={20} />} label="Statistics" />
      <NavItem icon={<FileText size={20} />} label="Reports" />
      
      <div className="pt-8 text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Other</div>
      <NavItem icon={<Settings size={20} />} label="Settings" />
      <div className="flex items-center justify-between px-4 py-3 text-slate-500">
        <div className="flex items-center gap-3">
          <Moon size={20} />
          <span className="text-sm font-medium">Dark mode</span>
        </div>
        <div className="w-8 h-4 bg-slate-200 rounded-full relative">
          <div className="absolute left-1 top-1 w-2 h-2 bg-white rounded-full"></div>
        </div>
      </div>
      <NavItem icon={<LogOut size={20} />} label="Log out" color="text-rose-500" />
    </nav>

    <div className="p-4">
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-5 text-white relative overflow-hidden">
        <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
        <div className="relative z-10">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mb-3">
            <Sparkles size={16} />
          </div>
          <p className="font-bold text-sm mb-1">Premium Plan</p>
          <p className="text-xs text-white/70 mb-4 leading-relaxed">Upgrade now to use advanced Nex-AI for your business.</p>
          <button className="w-full py-2 bg-white text-indigo-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors">
            Upgrade Now!
          </button>
        </div>
      </div>
    </div>
  </aside>
);

const NavItem = ({ icon, label, active = false, color = "text-slate-500" }: any) => (
  <a href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-indigo-50 text-indigo-600 font-semibold' : `${color} hover:bg-slate-50 hover:text-slate-900 font-medium`}`}>
    {icon}
    <span className="text-sm">{label}</span>
  </a>
);

const TopNav = ({ onAnalyze, loading }: any) => (
  <header className="h-20 bg-white/80 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between border-b border-slate-100">
    <div className="flex items-center gap-6 flex-1 max-w-2xl">
      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-medium text-slate-600 cursor-pointer">
        <img src="https://flagcdn.com/in.svg" className="w-5" alt="INR" />
        INR
        <ChevronDown size={14} />
      </div>
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search Products, documents, ..." 
          className="w-full bg-slate-50 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
        />
      </div>
    </div>
    
    <div className="flex items-center gap-4">
      <button 
        onClick={onAnalyze}
        disabled={loading}
        className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all disabled:opacity-50"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
        Run AI Audit
      </button>
      
      <div className="flex items-center gap-2 border-l border-slate-100 pl-6 ml-2">
        <div className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg cursor-pointer">
          <Mail size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">15</span>
        </div>
        <div className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg cursor-pointer">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">29</span>
        </div>
        <div className="flex items-center gap-3 ml-4">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900 leading-none">Arjun Mehra</p>
            <p className="text-xs text-slate-400 mt-1">Inventory Lead</p>
          </div>
          <img 
            src="https://ui-avatars.com/api/?name=Arjun+Mehra&background=6366f1&color=fff" 
            className="w-10 h-10 rounded-xl object-cover" 
            alt="Profile" 
          />
        </div>
      </div>
    </div>
  </header>
);

const App: React.FC = () => {
  const [inventory] = useState(MOCK_INVENTORY);
  const [analysis, setAnalysis] = useState<InventoryAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await analyzeInventory(inventory);
      setAnalysis(results);
    } catch (err: any) {
      console.error(err);
      setError('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [inventory]);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen">
        <TopNav onAnalyze={handleAnalyze} loading={loading} />
        
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          {/* Header Stats */}
          <StatsCards inventory={inventory} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-12 gap-8">
            {/* Left Column */}
            <div className="col-span-12 lg:col-span-8 space-y-8">
              <DataVisualization inventory={inventory} />
              
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold text-slate-800">Inventory Management</h2>
                  <button className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
                    <Settings size={16} /> Filter
                  </button>
                </div>
                <InventoryTable inventory={inventory} />
              </div>
            </div>

            {/* Right Column: AI Insights */}
            <div className="col-span-12 lg:col-span-4 space-y-8">
              {!analysis && !loading ? (
                <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm text-center">
                  <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="text-indigo-600 w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Nex-AI Auditor</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8">
                    Run an intelligent inventory audit to identify stockout risks and vendor fill-rate patterns in Delhi NCR.
                  </p>
                  <button 
                    onClick={handleAnalyze}
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                  >
                    Start Nex-AI Audit
                  </button>
                </div>
              ) : loading ? (
                <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm text-center animate-pulse">
                  <div className="w-12 h-12 bg-slate-100 rounded-full mx-auto flex items-center justify-center mb-6">
                    <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                  </div>
                  <div className="h-4 bg-slate-100 rounded-full w-3/4 mx-auto mb-3"></div>
                  <div className="h-4 bg-slate-100 rounded-full w-1/2 mx-auto"></div>
                </div>
              ) : analysis && (
                <div className="sticky top-24">
                  <AnalysisPanel analysis={analysis} />
                </div>
              )}

              {/* Geographic Mockup Localized to Delhi NCR */}
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-800">Delhi NCR Distribution</h3>
                  <span className="text-xs font-bold text-indigo-600 cursor-pointer">View all</span>
                </div>
                <div className="h-64 flex items-center justify-center relative">
                  <div className="w-48 h-48 rounded-full border-[16px] border-slate-50 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-xs text-slate-400 font-bold uppercase">Zones</p>
                      <p className="text-3xl font-black text-slate-800">4</p>
                    </div>
                  </div>
                  {/* Decorative arcs representing segments */}
                  <div className="absolute inset-0 border-[16px] border-transparent border-t-indigo-600 border-r-emerald-500 border-b-rose-500 rounded-full rotate-45"></div>
                </div>
                <div className="mt-8 space-y-3">
                   <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                        <span className="text-slate-600 font-medium">South Delhi</span>
                      </div>
                      <span className="font-bold">45%</span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="text-slate-600 font-medium">Gurugram</span>
                      </div>
                      <span className="font-bold">30%</span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                        <span className="text-slate-600 font-medium">Noida</span>
                      </div>
                      <span className="font-bold">15%</span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                        <span className="text-slate-600 font-medium">Others</span>
                      </div>
                      <span className="font-bold">10%</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
