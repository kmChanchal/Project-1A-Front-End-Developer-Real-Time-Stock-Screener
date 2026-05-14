'use client';

import React, { useState, useMemo } from 'react';
import { useStockStore } from '../store/useStockStore';
import { 
  createColumnHelper, 
  flexRender, 
  getCoreRowModel, 
  getSortedRowModel, 
  useReactTable,
  SortingState 
} from '@tanstack/react-table';
import { Stock } from '../types/stock';

const columnHelper = createColumnHelper<Stock>();

const columns = [
  columnHelper.accessor('symbol', { 
    header: 'Symbol',
    cell: info => <span className="font-bold text-blue-400">{info.getValue()}</span>
  }),
  columnHelper.accessor('companyName', { 
    header: 'Company',
    cell: info => <span className="text-slate-400 truncate max-w-[150px] inline-block">{info.getValue()}</span>
  }),
  columnHelper.accessor('lastPrice', { 
    header: 'Price',
    cell: info => {
      const val = info.getValue();
      const isUp = info.row.original.changePercent >= 0;
      return (
        <span className={`font-mono font-bold transition-colors duration-500 ${isUp ? 'text-green-400' : 'text-red-400'}`}>
          ${val.toFixed(2)}
        </span>
      );
    }
  }),
  columnHelper.accessor('changePercent', { 
    header: 'Change',
    cell: info => {
      const val = info.getValue();
      const isUp = val >= 0;
      return (
        <span className={`text-xs px-2 py-1 rounded font-bold ${isUp ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
          {isUp ? '▲' : '▼'} {Math.abs(val)}%
        </span>
      );
    }
  }),
];

const StockTable = () => {
  const filteredStocks = useStockStore((state) => state.filteredStocks);
  // NEW: Pull the selection action from the store
  const setSelectedStock = useStockStore((state) => state.setSelectedStock);
  const selectedStock = useStockStore((state) => state.selectedStock);
  
  const [sorting, setSorting] = useState<SortingState>([]);

  const displayData = useMemo(() => filteredStocks.slice(0, 100), [filteredStocks]);

  const table = useReactTable({
    data: displayData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-800/50 text-slate-500 text-[10px] uppercase tracking-widest">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th 
                  key={header.id} 
                  className="p-4 cursor-pointer hover:bg-slate-700/30 transition-all border-b border-slate-800"
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <div className="flex items-center gap-2">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <span>
                      {header.column.getIsSorted() === 'asc' ? '🔼' : header.column.getIsSorted() === 'desc' ? '🔽' : '↕️'}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-slate-800/50">
          {table.getRowModel().rows.map(row => (
            <tr 
              key={row.id} 
              // Added cursor-pointer and selection highlighting
              className={`transition-colors group cursor-pointer ${
                selectedStock?.symbol === row.original.symbol 
                  ? 'bg-blue-500/20' 
                  : 'hover:bg-blue-500/5'
              }`}
              // NEW: Clicking a row now selects that stock in the store
              onClick={() => setSelectedStock(row.original)}
            >
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="p-4 text-sm whitespace-nowrap">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default React.memo(StockTable);