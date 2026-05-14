'use client';

import React, { useMemo } from 'react';
import { useStockStore } from '@/store/useStockStore';

const MarketStats = () => {
  const stocks = useStockStore((state) => state.stocks);

  const stats = useMemo(() => {
    if (stocks.length === 0) return null;

    const totalVolume = stocks.reduce((sum, s) => sum + s.volume, 0);
    const greenStocks = stocks.filter(s => s.changePercent > 0).length;
    const marketHeat = (greenStocks / stocks.length) * 100;
    
    // Find the biggest gainer
    const topGainer = [...stocks].sort((a, b) => b.changePercent - a.changePercent)[0];

    return {
      totalVolume,
      marketHeat,
      topGainer
    };
  }, [stocks]);

  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* 1. Market Heat */}
      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl relative overflow-hidden group">
        <div className="flex justify-between items-center relative z-10">
          <div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Market Heat</p>
            <h4 className="text-2xl font-bold text-white">{stats.marketHeat.toFixed(1)}%</h4>
          </div>
          <div className={`h-12 w-12 rounded-full flex items-center justify-center border ${stats.marketHeat > 50 ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}>
             {stats.marketHeat > 50 ? '🔥' : '❄️'}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 bg-blue-600 transition-all duration-1000" style={{ width: `${stats.marketHeat}%` }} />
      </div>

      {/* 2. Total Volume */}
      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl group">
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">24H Total Volume</p>
        <h4 className="text-2xl font-bold text-white font-mono">
          {(stats.totalVolume / 1e6).toFixed(2)}M <span className="text-xs text-slate-600">SHARES</span>
        </h4>
        <p className="text-[10px] text-slate-600 mt-1 uppercase">Aggregated across {stocks.length} assets</p>
      </div>

      {/* 3. Top Gainer */}
      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl hover:border-blue-500/30 transition-colors">
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Top Gainer</p>
        <div className="flex justify-between items-end">
          <div>
            <h4 className="text-2xl font-bold text-blue-400">{stats.topGainer.symbol}</h4>
            <p className="text-slate-600 text-[10px] truncate max-w-[120px]">{stats.topGainer.companyName}</p>
          </div>
          <div className="text-right">
            <p className="text-green-400 font-bold text-lg">+{stats.topGainer.changePercent}%</p>
            <p className="text-slate-600 font-mono text-[10px]">${stats.topGainer.lastPrice}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketStats;