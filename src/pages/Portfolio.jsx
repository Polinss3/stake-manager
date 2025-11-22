import { useState } from 'react';
import { useFund } from '../context/FundContext';
import { AssetList } from '../components/AssetList';
import { Plus } from 'lucide-react';

export function Portfolio() {
  const { assets, buyAsset, updateAssetValue, sellAsset } = useFund();
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  
  // Buy Asset State
  const [assetName, setAssetName] = useState('');
  const [assetCost, setAssetCost] = useState('');
  const [sector, setSector] = useState('Tech');

  const handleBuyAsset = (e) => {
    e.preventDefault();
    if (assetName && assetCost) {
      buyAsset(assetName, assetCost, sector);
      setAssetName('');
      setAssetCost('');
      setIsBuyModalOpen(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Portfolio</h2>
          <p className="text-muted-foreground">Track active investments and performance.</p>
        </div>
        <button
          onClick={() => setIsBuyModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-all"
        >
          <Plus size={20} />
          New Investment
        </button>
      </div>

      <div className="flex-1">
        <AssetList 
          assets={assets}
          onUpdateValue={updateAssetValue}
          onSell={sellAsset}
        />
      </div>

      {/* Buy Asset Modal */}
      {isBuyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-xl border border-border">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">New Investment</h3>
            <form onSubmit={handleBuyAsset} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Asset Name</label>
                <input
                  type="text"
                  required
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Sector</label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Tech</option>
                  <option>Healthcare</option>
                  <option>Energy</option>
                  <option>Consumer</option>
                  <option>Finance</option>
                </select>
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
                  Invest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
