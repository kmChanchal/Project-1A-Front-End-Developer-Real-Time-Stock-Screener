// src/types/stock.ts

export interface Stock {
  symbol: string;
  companyName: string;
  sector: string;
  marketCap: number;
  lastPrice: number;
  changePercent: number;
  pe: number | null; // FIXED: Companies with losses have no P/E. PDF may miss 'null'.
  volume: number;
  high: number;
  low: number;
  open: number;
}

export type FilterOperator = 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'between' | 'in';

// FIXED ERRATA: Added 'number[]' to allow the 'between' filter [min, max]
export type FilterValue = number | string | boolean | number[] | string[];

export interface FilterConfig {
  id: string;
  field: keyof Stock;
  operator: FilterOperator;
  value: FilterValue;
  enabled: boolean;
}