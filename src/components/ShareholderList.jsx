import { useState } from 'react';
import { Plus, Minus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { TransactionModal } from './TransactionModal';
import { RemoveShareholderModal } from './RemoveShareholderModal';

export function ShareholderList({ shareholders, onContribute, onWithdraw, onRemove }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(null); // 'deposit' | 'withdraw' | 'remove'

  const handleAction = (user, type) => {
    setSelectedUser(user);
    setModalType(type);
  };

  const handleSubmit = (amount) => {
    if (modalType === 'deposit') {
      onContribute(selectedUser.id, amount);
    } else {
      onWithdraw(selectedUser.id, amount);
    }
  };

  const handleRemoveConfirm = (mode) => {
    onRemove(selectedUser.id, mode);
    setSelectedUser(null);
    setModalType(null);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-card-foreground">Investors</h2>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary/50 text-muted-foreground">
            <tr>
              <th className="px-6 py-3 font-medium">Name</th>
              <th className="px-6 py-3 font-medium text-right">Invested</th>
              <th className="px-6 py-3 font-medium text-right">Current Value</th>
              <th className="px-6 py-3 font-medium text-right">ROI</th>
              <th className="px-6 py-3 font-medium text-right">Equity</th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shareholders.map((s) => {
              const isPositive = s.roi >= 0;
              return (
                <tr key={s.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{s.name}</td>
                  <td className="px-6 py-4 text-right text-muted-foreground">${s.invested.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-medium text-foreground">${s.currentValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                  <td className={`px-6 py-4 text-right font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                     <div className="flex items-center justify-end gap-1">
                      {s.roi !== 0 && (isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />)}
                      {s.roi.toFixed(1)}%
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-primary">{s.equity.toFixed(2)}%</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleAction(s, 'deposit')}
                        className="p-2 rounded-lg text-green-500 hover:bg-green-500/10 transition-colors"
                        title="Add Funds"
                      >
                        <Plus size={18} />
                      </button>
                      <button
                        onClick={() => handleAction(s, 'withdraw')}
                        className="p-2 rounded-lg text-orange-500 hover:bg-orange-500/10 transition-colors"
                        title="Withdraw Funds"
                      >
                        <Minus size={18} />
                      </button>
                      <button
                        onClick={() => handleAction(s, 'remove')}
                        className="p-2 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                        title="Remove Shareholder"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {shareholders.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                  No shareholders found. Add one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TransactionModal
        isOpen={!!selectedUser && modalType !== 'remove'}
        onClose={() => { setSelectedUser(null); setModalType(null); }}
        title={`${modalType === 'deposit' ? 'Add Funds to' : 'Withdraw Funds from'} ${selectedUser?.name}`}
        submitLabel={modalType === 'deposit' ? 'Deposit' : 'Withdraw'}
        onSubmit={handleSubmit}
      />

      <RemoveShareholderModal
        isOpen={!!selectedUser && modalType === 'remove'}
        onClose={() => { setSelectedUser(null); setModalType(null); }}
        shareholder={selectedUser}
        onConfirm={handleRemoveConfirm}
        otherShareholdersCount={shareholders.length - 1}
      />
    </div>
  );
}
