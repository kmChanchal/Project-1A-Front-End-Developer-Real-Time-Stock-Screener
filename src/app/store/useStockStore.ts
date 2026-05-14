import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Stock } from '../types/stock';
import { generateMockStocks } from '../lib/mockData';

export interface StockState {
  // Authentication
  isLoggedIn: boolean;
  setLoggedIn: (val: boolean) => void;
  
  // Data
  stocks: Stock[];
  filteredStocks: Stock[];
  searchQuery: string;
  selectedSector: string;
  selectedStock: Stock | null;
  
  // Actions
  setSearchQuery: (query: string) => void;
  setSelectedSector: (sector: string) => void;
  setSelectedStock: (stock: Stock | null) => void;
  initializeStocks: () => void;
  updatePrices: () => void;
  applyFilters: () => void;
  logout: () => void;
}

export const useStockStore = create<StockState>()(
  persist(
    (set, get) => ({
      // --- INITIAL STATE ---
      isLoggedIn: false,
      stocks: [],
      filteredStocks: [],
      searchQuery: '',
      selectedSector: 'All Assets',
      selectedStock: null,

      // --- AUTH ACTIONS ---
      setLoggedIn: (val: boolean) => set({ isLoggedIn: val }),
      
      logout: () => set({ 
        isLoggedIn: false, 
        selectedStock: null, 
        searchQuery: '', 
        selectedSector: 'All Assets' 
      }),

      // --- DATA ACTIONS ---
      initializeStocks: () => {
        // Only generate if we don't have stocks yet
        if (get().stocks.length === 0) {
          const data = generateMockStocks(5000);
          set({ stocks: data, filteredStocks: data });
        }
      },

      setSelectedStock: (stock: Stock | null) => set({ selectedStock: stock }),

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
        get().applyFilters();
      },

      setSelectedSector: (sector: string) => {
        set({ selectedSector: sector });
        get().applyFilters();
      },

      updatePrices: () => {
        const { stocks, selectedStock, isLoggedIn } = get();
        
        // Don't waste CPU cycles if user isn't logged in
        if (!isLoggedIn || stocks.length === 0) return;

        const updatedStocks = stocks.map((stock) => {
          // 5% chance for a specific stock to "tick" (simulates real market activity)
          if (Math.random() > 0.05) return stock;

          const volatility = 0.002; // 0.2% max move per tick
          const move = (Math.random() - 0.5) * volatility;
          const newPrice = Number(Math.max(0.1, stock.lastPrice * (1 + move)).toFixed(2));
          
          // Calculate new change % based on the day's open price
          const newChange = Number((((newPrice - stock.open) / stock.open) * 100).toFixed(2));

          const updated: Stock = {
            ...stock,
            lastPrice: newPrice,
            changePercent: newChange,
            high: newPrice > stock.high ? newPrice : stock.high,
            low: newPrice < stock.low ? newPrice : stock.low,
          };

          // If this stock is currently open in the detail panel, keep it updated
          if (selectedStock?.symbol === stock.symbol) {
            set({ selectedStock: updated });
          }

          return updated;
        });

        set({ stocks: updatedStocks });
        get().applyFilters();
      },

      applyFilters: () => {
        const { stocks, searchQuery, selectedSector } = get();
        
        const filtered = stocks.filter((stock) => {
          const matchesSearch = 
            searchQuery === '' || 
            stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
            stock.companyName.toLowerCase().includes(searchQuery.toLowerCase());
          
          const matchesSector = 
            selectedSector === 'All Assets' || 
            stock.sector === selectedSector;

          return matchesSearch && matchesSector;
        });

        set({ filteredStocks: filtered });
      },
    }),
    {
      name: 'zetheta-terminal-storage', // LocalStorage Key
      storage: createJSONStorage(() => localStorage),
      // Only persist user preferences and auth status
      // We do NOT persist the 5,000 stocks (too large for LocalStorage)
      partialize: (state) => ({ 
        isLoggedIn: state.isLoggedIn,
        searchQuery: state.searchQuery,
        selectedSector: state.selectedSector
      }),
    }
  )
);