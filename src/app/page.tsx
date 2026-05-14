'use client';

import { useEffect, useState } from 'react';
import { useStockStore } from '@/store/useStockStore';
import StockTable from '@/components/StockTable';
import StockDetailPanel from '@/components/StockDetailPanel';
import MarketStats from '@/components/MarketStats';
import AuthScreen from '@/components/AuthScreen';

export default function Dashboard() {
  const { 
    isLoggedIn, 
    logout, 
    filteredStocks, 
    setSearchQuery, 
    updatePrices, 
    selectedSector, 
    setSelectedSector, 
    initializeStocks, 
    selectedStock 
  } = useStockStore();

  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    initializeStocks();
  }, [initializeStocks]);

  useEffect(() => {
    if (!hasMounted || !isLoggedIn) return;
    const timer = setInterval(() => updatePrices(), 2000);
    return () => clearInterval(timer);
  }, [hasMounted, isLoggedIn, updatePrices]);

  if (!hasMounted) return <div className="min-h-screen bg-[#020617]" />;
  if (!isLoggedIn) return <AuthScreen />;

  return (
    <main className="min-h-screen bg-[#020617] text-slate-200">
      
      {/* 1. TOP STATS BAR (The 3 Segments: Heat, Volume, Gainer) */}
      <div className="fixed top-0 left-0 right-0 z-[100] bg-[#020617]/95 backdrop-blur-xl border-b border-cyan-500/10 px-6 py-2">
         {/* This ensures the MarketStats doesn't overlap with anything else */}
         <MarketStats />
      </div>

      {/* 2. DASHBOARD BODY (Starting AFTER the MarketStats) */}
      <div className={`transition-all duration-700 ease-in-out ${
        selectedStock ? 'mr-[450px] scale-[0.97] origin-top-left opacity-40 blur-[2px] pointer-events-none' : ''
      }`}>
        
        {/* PADDING WRAPPER: pt-40 ensures the Title sits below the 3 Segments */}
        <div className="pt-48 pb-10 px-6 lg:px-12">
          
          {/* SITE HEADER (Title & Logout) */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-xl rotate-3 flex items-center justify-center text-white font-black shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                  Z
                </div>
                <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">
                  Zetheta<span className="text-cyan-400 font-light underline decoration-cyan-500/20 underline-offset-8">Bridge</span>
                </h1>
              </div>
              <p className="text-slate-500 font-medium text-[10px] ml-1 uppercase tracking-widest">
                Terminal: <span className="text-slate-400 font-mono">#XT-9902</span> • Status: <span className="text-emerald-400 animate-pulse">Live Feed</span>
              </p>
            </div>

            <button 
              onClick={logout}
              className="px-6 py-2 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-black hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all uppercase tracking-[0.2em]"
            >
              Terminate Session
            </button>
          </header>

          {/* SEARCH BOX */}
          <div className="relative mb-12 max-w-4xl group">
            <input 
              type="text" 
              placeholder="Quick search by ticker or company..." 
              className="w-full bg-slate-900/40 border border-slate-800/80 focus:border-cyan-500/50 rounded-2xl px-6 py-5 pl-14 outline-none transition-all placeholder:text-slate-700 text-lg font-medium focus:bg-slate-900/90 shadow-2xl"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="absolute left-6 top-6 text-xl opacity-20 group-focus-within:opacity-100 transition-opacity">🔍</span>
          </div>

          {/* GRID LAYOUT */}
          <div className="grid grid-cols-12 gap-8 items-start">
            
            {/* STICKY SIDEBAR */}
            <aside className="col-span-12 lg:col-span-2 space-y-2 sticky top-56">
              <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em] mb-4">Market Sectors</p>
              {['All Assets', 'Technology', 'Finance', 'Energy', 'Healthcare', 'Consumer'].map((sector) => (
                <button
                  key={sector}
                  onClick={() => setSelectedSector(sector)}
                  className={`w-full text-left px-5 py-3 rounded-xl text-xs font-bold transition-all ${
                    selectedSector === sector
                      ? 'bg-cyan-500 text-[#020617] shadow-[0_0_30px_rgba(6,182,212,0.2)]'
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900/50'
                  }`}
                >
                  {sector}
                </button>
              ))}
            </aside>

            {/* MAIN TABLE */}
            <section className="col-span-12 lg:col-span-10">
              <div className="bg-slate-900/20 border border-slate-800/60 rounded-[2.5rem] overflow-hidden backdrop-blur-md">
                <div className="px-8 py-5 border-b border-slate-800/50 flex justify-between items-center bg-slate-900/40">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest italic">Institutional Data Source</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
                    {filteredStocks.length.toLocaleString()} Assets Online
                  </span>
                </div>
                <StockTable />
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* DETAIL PANEL Z-INDEX HIGHER THAN STATS BAR */}
      <StockDetailPanel />
      {selectedStock && (
        <div className="fixed inset-0 bg-[#020617]/70 backdrop-blur-md z-[110] transition-opacity duration-500" />
      )}
    </main>
  );
}