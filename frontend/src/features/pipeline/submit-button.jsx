import { Play, Loader2 } from 'lucide-react';
import { usePipelineSubmit } from '../../hooks/use-pipeline-submit';
import { ResultModal } from './result-modal';

export const SubmitButton = () => {
  const { submit, isLoading, result, isOpen, close } = usePipelineSubmit();

  return (
    <>
      <div className="flex items-center justify-center p-4 bg-card border-t border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button 
          onClick={submit} 
          disabled={isLoading}
          className="group relative px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:shadow-md transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center gap-2 overflow-hidden"
        >
          {/* Subtle gradient overlay for modern look */}
          <div className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-colors pointer-events-none" />
          
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" />
              <span>Run Pipeline</span>
            </>
          )}
        </button>
      </div>

      <ResultModal isOpen={isOpen} result={result} onClose={close} />
    </>
  );
};
