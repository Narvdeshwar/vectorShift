import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { cn } from '../../utils/cn';

export const ResultModal = ({ isOpen, result, onClose }) => {
  if (!isOpen || !result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity">
      <div className="bg-card text-card-foreground w-full max-w-md rounded-2xl shadow-2xl border border-border overflow-hidden transform transition-all scale-100">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-border flex justify-between items-center bg-muted/30">
          <h3 className="font-semibold text-lg tracking-tight">Analysis Result</h3>
          <button 
            onClick={onClose} 
            className="p-1 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 flex flex-col gap-5">
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-muted-foreground font-medium">Total Nodes</span>
            <span className="font-mono font-bold text-lg bg-primary/10 text-primary px-3 py-1 rounded-md">
              {result.num_nodes}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-muted-foreground font-medium">Total Edges</span>
            <span className="font-mono font-bold text-lg bg-primary/10 text-primary px-3 py-1 rounded-md">
              {result.num_edges}
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-muted-foreground font-medium">Is DAG (Acyclic)</span>
            <div className="flex items-center gap-2">
              {result.is_dag ? (
                <div className="flex items-center gap-2 bg-green-500/10 text-green-600 px-3 py-1.5 rounded-md">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-bold">Yes</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-red-500/10 text-red-600 px-3 py-1.5 rounded-md">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-bold">No (Cycle Detected)</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-muted/30 border-t border-border flex justify-end">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors focus:ring-2 focus:ring-primary/50 outline-none"
          >
            Done
          </button>
        </div>
        
      </div>
    </div>
  );
};
