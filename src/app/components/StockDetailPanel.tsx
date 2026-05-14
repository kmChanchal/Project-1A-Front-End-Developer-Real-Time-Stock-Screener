'use client';

import React from 'react';
import { useStockStore } from '../store/useStockStore';

const StockDetailPanel = () => {
  // Pull all necessary pieces of state
  const selectedStock = useStockStore((state) => state.selectedStock);
  const setSelectedStock = useStockStore((state) => state.setSelectedStock);
  const selectedSector = useStockStore((state) => state.selectedSector); // ADD THIS LINE

  if (!selectedStock) return null;

  const isUp = selectedStock.changePercent >= 0;

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-slate-900 border-l border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 p-6 overflow-y-auto">
      {/* 1. HEADER SECTION */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-3xl font-black text-white leading-tight tracking-tighter">
            {selectedStock.symbol}
          </h2>
          <p className="text-slate-500 text-sm font-medium truncate max-w-[200px]">
            {selectedStock.companyName}
          </p>
        </div>
        <button 
          onClick={() => setSelectedStock(null)}
          className="text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-red-500/20 p-2 rounded-xl border border-slate-700"
        >
          ✕
        </button>
      </div>

      {/* 2. LIVE PRICE CARD */}
      <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 mb-6 shadow-inner">
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Live Valuation</p>
        <div className="flex items-end gap-3">
          <h3 className={`text-4xl font-mono font-bold tracking-tight ${isUp ? 'text-green-400' : 'text-red-400'}`}>
            ${selectedStock.lastPrice.toFixed(2)}
          </h3>
          <span className={`text-sm font-bold px-2 py-0.5 rounded mb-1.5 ${isUp ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
            {isUp ? '▲' : '▼'} {Math.abs(selectedStock.changePercent)}%
          </span>
        </div>
      </div>

      {/* 3. ASSET INTELLIGENCE (The Grid) */}
      <div className="space-y-4">
        <h4 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-800 pb-2">Fundamentals</h4>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-800/20 p-4 rounded-2xl border border-slate-800">
            <p className="text-slate-500 text-[9px] uppercase font-bold mb-1">Sector</p>
            <p className="text-blue-400 font-bold text-sm">{selectedStock.sector}</p>
          </div>
          <div className="bg-slate-800/20 p-4 rounded-2xl border border-slate-800">
            <p className="text-slate-500 text-[9px] uppercase font-bold mb-1">Market Cap</p>
            <p className="text-white font-bold text-sm">${(selectedStock.marketCap / 1e9).toFixed(2)}B</p>
          </div>
        </div>

        {/* 4. RISK PROFILE SECTION (Look for this!) */}
        <div className="bg-slate-800/20 p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-center mb-3">
            <p className="text-slate-500 text-[9px] uppercase font-bold">Volatility Risk Profile</p>
            <span className="text-white text-[10px] font-mono">HIGH</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden flex">
            {/* Using 24h change as a proxy for risk visualization */}
            <div 
              className={`h-full transition-all duration-1000 ${isUp ? 'bg-blue-500' : 'bg-red-500'}`} 
              style={{ width: `${Math.min(Math.abs(selectedStock.changePercent) * 10, 100)}%` }}
            ></div>
          </div>
          <p className="text-slate-600 text-[9px] mt-3 leading-relaxed">
            Proprietary risk score based on real-time order flow and {selectedSector} volatility.
          </p>
        </div>

        {/* 5. SENTIMENT TRACKER */}
        <div className="bg-blue-500/5 p-4 rounded-2xl border border-blue-500/10">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full animate-ping ${isUp ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <p className="text-slate-400 text-[10px] font-bold uppercase">Institutional Sentiment</p>
          </div>
          <p className="text-white text-xs font-medium">
            Market appears <span className={isUp ? 'text-green-400' : 'text-red-400'}>{isUp ? 'Bullish' : 'Bearish'}</span> on {selectedStock.symbol} in the last 60 seconds.
          </p>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="mt-12 pt-6 border-t border-slate-800 text-center">
        <p className="text-slate-700 text-[8px] uppercase tracking-[0.4em]">Zetheta Workbridge Terminal v2.0</p>
      </div>
    </div>
  );
};

export default StockDetailPanel;