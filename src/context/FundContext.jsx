import { createContext, useContext, useState, useEffect } from 'react';

const FundContext = createContext();

const STORAGE_KEY = 'pe_fund_manager_data_v2';

const INITIAL_DATA = {
  shareholders: [
    { id: '1', name: 'Alice', invested: 100000, committed: 500000 },
    { id: '2', name: 'Bob', invested: 200000, committed: 1000000 },
    { id: '3', name: 'Charlie', invested: 300000, committed: 1500000 },
  ],
  assets: [],
  deals: [
    { id: 'd1', name: 'CloudScale AI', stage: 'Sourcing', score: 8.5, sector: 'Tech', ask: 5000000 },
    { id: 'd2', name: 'GreenEnergy Co', stage: 'Due Diligence', score: 7.2, sector: 'Energy', ask: 2000000 },
    { id: 'd3', name: 'MediCare Plus', stage: 'Investment Committee', score: 9.0, sector: 'Healthcare', ask: 10000000 },
  ],
  cashBalance: 600000
};

export function FundProvider({ children }) {
  const [data, setData] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const { shareholders, assets, deals, cashBalance } = data;

  // --- Calculations ---
  const portfolioValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0);
  const fundNAV = cashBalance + portfolioValue;
  const totalInvestedCapital = shareholders.reduce((sum, s) => sum + s.invested, 0);

  // Derived Shareholder Data
  const shareholdersWithEquity = shareholders.map(s => {
    const ownershipPercentage = totalInvestedCapital > 0 ? (s.invested / totalInvestedCapital) : 0;
    const currentValue = fundNAV * ownershipPercentage;
    const roi = s.invested > 0 ? ((currentValue - s.invested) / s.invested) * 100 : 0;

    return {
      ...s,
      equity: ownershipPercentage * 100,
      currentValue,
      roi
    };
  });

  // --- Actions ---

  // Investors
  const addShareholder = (name, initialInvestment, committed) => {
    const amount = parseFloat(initialInvestment);
    const commit = parseFloat(committed);
    const newShareholder = {
      id: crypto.randomUUID(),
      name,
      invested: amount,
      committed: commit
    };
    setData(prev => ({
      ...prev,
      shareholders: [...prev.shareholders, newShareholder],
      cashBalance: prev.cashBalance + amount
    }));
  };

  const addContribution = (id, amount) => {
    const val = parseFloat(amount);
    setData(prev => ({
      ...prev,
      shareholders: prev.shareholders.map(s => 
        s.id === id ? { ...s, invested: s.invested + val } : s
      ),
      cashBalance: prev.cashBalance + val
    }));
  };

  const withdrawFunds = (id, amount) => {
    const val = parseFloat(amount);
    if (cashBalance < val) {
      alert("Insufficient cash in fund!");
      return;
    }
    setData(prev => ({
      ...prev,
      shareholders: prev.shareholders.map(s => 
        s.id === id ? { ...s, invested: Math.max(0, s.invested - val) } : s
      ),
      cashBalance: prev.cashBalance - val
    }));
  };

  // Assets
  const buyAsset = (name, cost, sector = 'General') => {
    const amount = parseFloat(cost);
    if (cashBalance < amount) {
      alert("Insufficient cash!");
      return;
    }
    const newAsset = {
      id: crypto.randomUUID(),
      name,
      cost: amount,
      currentValue: amount,
      sector,
      metrics: { revenue: 0, ebitda: 0 }
    };
    setData(prev => ({
      ...prev,
      assets: [...prev.assets, newAsset],
      cashBalance: prev.cashBalance - amount
    }));
  };

  const updateAssetValue = (id, newValue) => {
    setData(prev => ({
      ...prev,
      assets: prev.assets.map(a => 
        a.id === id ? { ...a, currentValue: parseFloat(newValue) } : a
      )
    }));
  };

  const sellAsset = (id, salePrice) => {
    const price = parseFloat(salePrice);
    setData(prev => ({
      ...prev,
      assets: prev.assets.filter(a => a.id !== id),
      cashBalance: prev.cashBalance + price
    }));
  };

  // Deals
  const addDeal = (deal) => {
    setData(prev => ({
      ...prev,
      deals: [...prev.deals, { ...deal, id: crypto.randomUUID() }]
    }));
  };

  const moveDealStage = (id, newStage) => {
    setData(prev => ({
      ...prev,
      deals: prev.deals.map(d => d.id === id ? { ...d, stage: newStage } : d)
    }));
  };

  const deleteDeal = (id) => {
    setData(prev => ({
      ...prev,
      deals: prev.deals.filter(d => d.id !== id)
    }));
  };

  const value = {
    shareholders: shareholdersWithEquity,
    assets,
    deals,
    cashBalance,
    fundNAV,
    totalInvestedCapital,
    addShareholder,
    addContribution,
    withdrawFunds,
    buyAsset,
    updateAssetValue,
    sellAsset,
    addDeal,
    moveDealStage,
    deleteDeal
  };

  return (
    <FundContext.Provider value={value}>
      {children}
    </FundContext.Provider>
  );
}

export function useFund() {
  return useContext(FundContext);
}
