import { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Trash2, RefreshCw } from 'lucide-react';
import { TransactionModal } from './TransactionModal';

export function AssetList({ assets, onUpdateValue, onSell }) {
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [modalType, setModalType] = useState(null); // 'update' | 'sell'

  const handleAction = (asset, type) => {
    setSelectedAsset(asset);
    setModalType(type);
  };

  const handleSubmit = (amount) => {
    if (modalType === 'update') {
      onUpdateValue(selectedAsset.id, amount);
    } else {
      onSell(selectedAsset.id, amount);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-card-foreground">Portfolio Assets</h2>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary/50 text-muted-foreground">
            <tr>
              <th className="px-6 py-3 font-medium">Asset</th>
              <th className="px-6 py-3 font-medium text-right">Cost Basis</th>
              <th className="px-6 py-3 font-medium text-right">Current Value</th>
              <th className="px-6 py-3 font-medium text-right">Gain/Loss</th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {assets.map((asset) => {
              const gainLoss = asset.currentValue - asset.cost;
              const gainLossPercent = (gainLoss / asset.cost) * 100;
              const isPositive = gainLoss >= 0;

              return (
                <tr key={asset.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{asset.name}</td>
                  <td className="px-6 py-4 text-right text-muted-foreground">${asset.cost.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-medium text-foreground">${asset.currentValue.toLocaleString()}</td>
                  <td className={`px-6 py-4 text-right font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                    <div className="flex items-center justify-end gap-1">
                      {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      {gainLossPercent.toFixed(2)}%
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleAction(asset, 'update')}
                        className="p-2 rounded-lg text-blue-500 hover:bg-blue-500/10 transition-colors"
                        title="Update Valuation"
                      >
                        <RefreshCw size={18} />
                      </button>
                      <button
                        onClick={() => handleAction(asset, 'sell')}
                        className="p-2 rounded-lg text-green-500 hover:bg-green-500/10 transition-colors"
                        title="Sell Asset"
                      >
                        <DollarSign size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {assets.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                  No assets in portfolio. Use cash to buy assets.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TransactionModal
        isOpen={!!selectedAsset}
        onClose={() => { setSelectedAsset(null); setModalType(null); }}
        title={modalType === 'update' ? `Update Valuation for ${selectedAsset?.name}` : `Sell ${selectedAsset?.name}`}
        submitLabel={modalType === 'update' ? 'Update Value' : 'Sell Asset'}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
