import { useState } from 'react';
import { useFund } from '../context/FundContext';
import { ShareholderList } from '../components/ShareholderList';
import { Plus, Mail } from 'lucide-react';

export function Investors() {
  const { shareholders, addShareholder, addContribution, withdrawFunds } = useFund();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Add Investor State
  const [name, setName] = useState('');
  const [committed, setCommitted] = useState('');
  const [initial, setInitial] = useState('');

  const handleAddInvestor = (e) => {
    e.preventDefault();
    addShareholder(name, initial, committed);
    setIsAddModalOpen(false);
    setName('');
    setCommitted('');
    setInitial('');
  };

  // Mock function for Capital Call
  const handleCapitalCall = () => {
    alert("Capital Call feature: This would send emails to all LPs requesting funds based on their uncalled commitment.");
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Investors (LPs)</h2>
          <p className="text-muted-foreground">Manage limited partners and capital calls.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleCapitalCall}
            className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium hover:bg-secondary/80 transition-all"
          >
            <Mail size={20} />
            Issue Capital Call
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-all"
          >
            <Plus size={20} />
            New Investor
          </button>
        </div>
      </div>

      <div className="flex-1">
        <ShareholderList 
          shareholders={shareholders}
          onContribute={addContribution}
          onWithdraw={withdrawFunds}
          onRemove={() => {}} // Remove disabled for now in full app
        />
      </div>

      {/* Add Investor Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-xl border border-border">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">New Investor</h3>
            <form onSubmit={handleAddInvestor} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Committed Capital</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={committed}
                  onChange={(e) => setCommitted(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="1000000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Initial Drawdown (Invested)</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={initial}
                  onChange={(e) => setInitial(e.target.value)}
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
    </div>
  );
}
