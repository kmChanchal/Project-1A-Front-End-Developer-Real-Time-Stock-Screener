const sectors = ['Technology', 'Finance', 'Energy', 'Healthcare', 'Consumer'];

export const generateMockStocks = (count: number): Stock[] => {
  const stocks: Stock[] = [];
  
  for (let i = 0; i < count; i++) {
    // This ensures every stock gets one of our 5 main sectors
    const sector = sectors[Math.floor(Math.random() * sectors.length)];
    
    stocks.push({
      symbol: `${String.fromCharCode(65 + (i % 26))}${String.fromCharCode(65 + ((i + 1) % 26))}${String.fromCharCode(65 + ((i + 2) % 26))}`,
      companyName: `${sector} Corp ${i + 1}`,
      sector: sector, // This must match the button text exactly
      lastPrice: Number((Math.random() * 1000 + 10).toFixed(2)),
      changePercent: Number(((Math.random() - 0.5) * 5).toFixed(2)),
      marketCap: Math.floor(Math.random() * 2000000000000) + 1000000000,
    });
  }
  return stocks;
};