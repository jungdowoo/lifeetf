"import React, { useState, useEffect, useMemo } from 'react';
import { assets as mockAssets } from '@lifeetf/mock-data';
import type { Asset } from '@lifeetf/shared-types';
import { formatKrw, formatPercent, formatNumber } from '../lib/format';

interface PortfolioItem {
  symbol: string;
  asset: Asset;
  weight: number; // Percentage (e.g. 40 means 40%)
}

export const DiviTrackDashboard: React.FC = () => {
  // State for Simulator Controls
  const [initialInvestment, setInitialInvestment] = useState<number>(30000000); // 30 million KRW
  const [monthlySavings, setMonthlySavings] = useState<number>(1000000); // 1 million KRW

  // State for Portfolio. Default: SCHD (50%), JEPI (30%), O (20%)
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const schd = mockAssets.find(a => a.symbol === 'SCHD');
    const jepi = mockAssets.find(a => a.symbol === 'JEPI');
    const o = mockAssets.find(a => a.symbol === 'O');

    return [
      { symbol: 'SCHD', asset: schd || mockAssets[0], weight: 50 },
      { symbol: 'JEPI', asset: jepi || mockAssets[1], weight: 30 },
      { symbol: 'O', asset: o || mockAssets[3], weight: 20 },
    ];
  });

  // Search & Autocomplete State
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [hoveredDonutSegment, setHoveredDonutSegment] = useState<number | null>(null);

  // Filter assets for autocomplete dropdown (exclude already added ones)
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    const portfolioSymbols = new Set(portfolio.map(p => p.symbol.toLowerCase()));
    
    return mockAssets.filter(asset => 
      !portfolioSymbols.has(asset.symbol.toLowerCase()) && 
      (asset.symbol.toLowerCase().includes(query) || asset.name.toLowerCase().includes(query))
    ).slice(0, 5);
  }, [searchQuery, portfolio]);

  // Smart allocation weight updater: maintains exactly 100
<truncated 37595 bytes>