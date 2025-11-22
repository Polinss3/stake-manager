import { X, AlertTriangle } from 'lucide-react';

export function RemoveShareholderModal({ isOpen, onClose, shareholder, onConfirm, otherShareholdersCount }) {
  if (!isOpen || !shareholder) return null;

  const canDistribute = otherShareholdersCount > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-xl border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-card-foreground">Remove Shareholder</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={20} />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-3 p-3 mb-4 rounded-lg bg-destructive/10 text-destructive">
            <AlertTriangle size={24} />
            <p className="text-sm font-medium">
              You are about to remove <strong>{shareholder.name}</strong>.
            </p>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4">
            This user has <strong>${shareholder.invested.toLocaleString()}</strong> invested. 
            How would you like to handle their funds?
          </p>

          <div className="grid gap-3">
            <button
              onClick={() => onConfirm('cashout')}
              className="flex flex-col items-start p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors text-left"
            >
              <span className="font-medium text-foreground">Cash Out</span>
              <span className="text-xs text-muted-foreground mt-1">
                Return funds to the user. Fund cash balance will decrease by ${shareholder.invested.toLocaleString()}.
              </span>
            </button>

            <button
              onClick={() => onConfirm('distribute')}
              disabled={!canDistribute}
              className={`flex flex-col items-start p-4 rounded-lg border border-border transition-colors text-left w-full ${
                canDistribute ? 'hover:bg-secondary/50' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <span className="font-medium text-foreground">Distribute to Others</span>
              <span className="text-xs text-muted-foreground mt-1">
                {canDistribute 
                  ? "Reallocate funds to remaining shareholders proportionally. Fund cash balance stays the same."
                  : "Not available (no other shareholders to distribute to)."
                }
              </span>
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
