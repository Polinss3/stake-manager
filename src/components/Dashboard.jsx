import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Users, DollarSign, Plus, Briefcase, TrendingUp, Wallet } from 'lucide-react';
import { useEquity } from '../hooks/useEquity';
import { ShareholderList } from './ShareholderList';
import { AssetList } from './AssetList';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export function Dashboard() {
  const { 
    shareholders, 
    assets,
    cashBalance,
    fundNAV,
    totalInvestedCapital,
    addShareholder, 
    addContribution, 
    withdrawFunds, 
    removeShareholder,
    buyAsset,
    updateAssetValue,
    sellAsset
  } = useEquity();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  
  // Add User State
  const [newUserName, setNewUserName] = useState('');
  const [initialInvestment, setInitialInvestment] = useState('');

  // Buy Asset State
  const [assetName, setAssetName] = useState('');
  const [assetCost, setAssetCost] = useState('');

  const handleAddUser = (e) => {
    e.preventDefault();
    if (newUserName && initialInvestment) {
      addShareholder(newUserName, initialInvestment);
      setNewUserName('');
      setInitialInvestment('');
      setIsAddModalOpen(false);
    }
  };

  const handleBuyAsset = (e) => {
    e.preventDefault();
    if (assetName && assetCost) {
      buyAsset(assetName, assetCost);
      setAssetName('');
      setAssetCost('');
      setIsBuyModalOpen(false);
    }
  };

  const portfolioReturn = totalInvestedCapital > 0 
    ? ((fundNAV - totalInvestedCapital) / totalInvestedCapital) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-background p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight">Private Equity Fund Manager</h1>
            <p className="text-muted-foreground">Manage investors, portfolio assets, and fund performance.</p>
          </div>
          <div className="flex gap-3">
             <button
              onClick={() => setIsBuyModalOpen(true)}
              className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium hover:bg-secondary/80 transition-all"
            >
              <Briefcase size={20} />
              Buy Asset
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              <Plus size={20} />
              Add Investor
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                <DollarSign size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Fund NAV (AUM)</p>
                <p className="text-2xl font-bold text-foreground">${fundNAV.toLocaleString()}</p>
              </div>
            </div>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-500">
                <Wallet size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cash on Hand</p>
                <p className="text-2xl font-bold text-foreground">${cashBalance.toLocaleString()}</p>
              </div>
            </div>
          </div>
           <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${portfolioReturn >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Fund Return</p>
                <p className={`text-2xl font-bold ${portfolioReturn >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {portfolioReturn > 0 ? '+' : ''}{portfolioReturn.toFixed(2)}%
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Investors</p>
                <p className="text-2xl font-bold text-foreground">{shareholders.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart */}
          <div className="lg:col-span-1 bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col min-h-[400px]">
            <h3 className="text-lg font-semibold text-card-foreground mb-6">Ownership Distribution</h3>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={shareholders}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="equity"
                  >
                    {shareholders.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="hsl(var(--card))" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `${value.toFixed(2)}%`}
                    contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--popover-foreground))' }}
                    itemStyle={{ color: 'hsl(var(--popover-foreground))' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Assets List */}
          <div className="lg:col-span-2 min-h-[400px]">
            <AssetList 
              assets={assets}
              onUpdateValue={updateAssetValue}
              onSell={sellAsset}
            />
          </div>
        </div>

        {/* Investors List */}
        <div className="min-h-[400px]">
          <ShareholderList 
            shareholders={shareholders}
            onContribute={addContribution}
            onWithdraw={withdrawFunds}
            onRemove={removeShareholder}
          />
        </div>
      </div>

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-card-foreground">Add New Investor</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <Plus size={20} className="rotate-45" />
              </button>
            </div>
            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Initial Investment</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={initialInvestment}
                  onChange={(e) => setInitialInvestment(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="100000"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Add Investor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Buy Asset Modal */}
      {isBuyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-card-foreground">Buy New Asset</h3>
              <button onClick={() => setIsBuyModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <Plus size={20} className="rotate-45" />
              </button>
            </div>
            <form onSubmit={handleBuyAsset} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Asset Name</label>
                <input
                  type="text"
                  required
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tech Corp Inc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Cost (Investment Amount)</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={assetCost}
                  onChange={(e) => setAssetCost(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="50000"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsBuyModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Buy Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
