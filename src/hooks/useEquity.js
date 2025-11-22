import { useState, useEffect } from 'react';

const STORAGE_KEY = 'equity_manager_data';

// Initial data for a fresh start
const INITIAL_DATA = {
  shareholders: [
    { id: '1', name: 'Alice', invested: 1000 },
    { id: '2', name: 'Bob', invested: 2000 },
    { id: '3', name: 'Charlie', invested: 3000 },
  ],
  assets: [],
  cashBalance: 6000 // Matches initial invested
};

export function useEquity() {
  const [data, setData] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Migration for old data format (array of shareholders)
      if (Array.isArray(parsed)) {
        const totalInvested = parsed.reduce((sum, s) => sum + s.invested, 0);
        return {
          shareholders: parsed,
          assets: [],
          cashBalance: totalInvested
        };
      }
      return parsed;
    }
    return INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const { shareholders, assets, cashBalance } = data;

  // Calculations
  const portfolioValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0);
  const fundNAV = cashBalance + portfolioValue;
  const totalInvestedCapital = shareholders.reduce((sum, s) => sum + s.invested, 0);

  // Derived Shareholder Data with NAV and ROI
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

  // Actions
  const addShareholder = (name, initialInvestment) => {
    const amount = parseFloat(initialInvestment);
    const newShareholder = {
      id: crypto.randomUUID(),
      name,
      invested: amount,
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
    // Note: In a real fund, withdrawals are complex. Here we just reduce invested capital and cash.
    // If cash is insufficient, we should probably block it, but for MVP we allow negative cash (debt) or check.
    if (cashBalance < val) {
      alert("Insufficient cash in fund for withdrawal!");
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

  const removeShareholder = (id, mode = 'cashout') => {
    const shareholder = shareholders.find(s => s.id === id);
    
    if (!shareholder) return;

    if (shareholder.invested > 0) {
       if (mode === 'cashout') {
          if (cashBalance < shareholder.invested) {
            alert("Not enough cash to buy out shareholder.");
            return;
          }
          setData(prev => ({
            ...prev,
            shareholders: prev.shareholders.filter(s => s.id !== id),
            cashBalance: prev.cashBalance - shareholder.invested
          }));
       } else if (mode === 'distribute') {
          // Distribute invested capital to remaining shareholders proportionally
          const remainingShareholders = shareholders.filter(s => s.id !== id);
          const totalRemainingInvested = remainingShareholders.reduce((sum, s) => sum + s.invested, 0);
          
          if (remainingShareholders.length === 0) {
             alert("No other shareholders to distribute to. Please use Cash Out.");
             return;
          }

          const amountToDistribute = shareholder.invested;

          const updatedShareholders = remainingShareholders.map(s => {
             // If total remaining invested is 0 (everyone else has 0), distribute equally? 
             // Or just block? Let's assume if total is 0, we distribute equally.
             let share = 0;
             if (totalRemainingInvested > 0) {
                share = (s.invested / totalRemainingInvested) * amountToDistribute;
             } else {
                share = amountToDistribute / remainingShareholders.length;
             }
             
             return {
                ...s,
                invested: s.invested + share
             };
          });

          setData(prev => ({
             ...prev,
             shareholders: updatedShareholders,
             // Cash balance remains the same
          }));
       }
    } else {
      // If no investment, just remove
      setData(prev => ({
        ...prev,
        shareholders: prev.shareholders.filter(s => s.id !== id)
      }));
    }
  };

  // Asset Actions
  const buyAsset = (name, cost) => {
    const amount = parseFloat(cost);
    if (cashBalance < amount) {
      alert("Insufficient cash to buy asset!");
      return;
    }
    const newAsset = {
      id: crypto.randomUUID(),
      name,
      cost: amount,
      currentValue: amount, // Initially worth what we paid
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

  return {
    shareholders: shareholdersWithEquity,
    assets,
    cashBalance,
    portfolioValue,
    fundNAV,
    totalInvestedCapital,
    addShareholder,
    addContribution,
    withdrawFunds,
    removeShareholder,
    buyAsset,
    updateAssetValue,
    sellAsset
  };
}
