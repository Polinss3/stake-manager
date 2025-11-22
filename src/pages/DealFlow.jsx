import { useState } from 'react';
import { useFund } from '../context/FundContext';
import { Plus, MoreHorizontal, X } from 'lucide-react';

const STAGES = ['Sourcing', 'Due Diligence', 'Investment Committee', 'Closed (Won)', 'Closed (Lost)'];

export function DealFlow() {
  const { deals, addDeal, moveDealStage, deleteDeal } = useFund();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Deal State
  const [name, setName] = useState('');
  const [sector, setSector] = useState('Tech');
  const [ask, setAsk] = useState('');
  const [score, setScore] = useState('');

  const handleAddDeal = (e) => {
    e.preventDefault();
    addDeal({
      name,
      sector,
      ask: parseFloat(ask),
      score: parseFloat(score),
      stage: 'Sourcing'
    });
    setIsModalOpen(false);
    setName('');
    setAsk('');
    setScore('');
  };

  const onDragStart = (e, id) => {
    e.dataTransfer.setData('dealId', id);
  };

  const onDrop = (e, stage) => {
    const id = e.dataTransfer.getData('dealId');
    moveDealStage(id, stage);
  };

  const onDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Deal Flow</h2>
          <p className="text-muted-foreground">Manage investment pipeline.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-all"
        >
          <Plus size={20} />
          New Deal
        </button>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max h-full">
          {STAGES.map((stage) => (
            <div
              key={stage}
              onDrop={(e) => onDrop(e, stage)}
              onDragOver={onDragOver}
              className="w-80 flex flex-col bg-secondary/30 rounded-xl border border-border/50"
            >
              <div className="p-4 border-b border-border/50 flex items-center justify-between bg-secondary/50 rounded-t-xl">
                <h3 className="font-semibold text-foreground">{stage}</h3>
                <span className="text-xs font-medium bg-background px-2 py-1 rounded-full text-muted-foreground">
                  {deals.filter(d => d.stage === stage).length}
                </span>
              </div>
              
              <div className="p-4 flex-1 space-y-3 overflow-y-auto">
                {deals.filter(d => d.stage === stage).map((deal) => (
                  <div
                    key={deal.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, deal.id)}
                    className="bg-card p-4 rounded-lg border border-border shadow-sm cursor-move hover:border-primary/50 transition-colors group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-card-foreground">{deal.name}</h4>
                      <button 
                        onClick={() => deleteDeal(deal.id)}
                        className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <span className="bg-secondary px-2 py-0.5 rounded text-foreground">{deal.sector}</span>
                      <span>Score: {deal.score}/10</span>
                    </div>
                    <div className="text-sm font-medium text-foreground">
                      ${deal.ask.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Deal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-xl border border-border">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Add New Deal</h3>
            <form onSubmit={handleAddDeal} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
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
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Score (0-10)</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    required
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Ask Amount</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={ask}
                  onChange={(e) => setAsk(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Add Deal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
