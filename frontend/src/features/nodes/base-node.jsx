import { Handle, Position } from 'reactflow';
import { cn } from '../../utils/cn';

export const BaseNode = ({ id, title, children, handles, className, selected }) => {
  return (
    <div
      className={cn(
        "relative rounded-2xl border bg-card text-card-foreground shadow-sm min-w-[280px] transition-all duration-300",
        "hover:shadow-lg hover:border-primary/50",
        "backdrop-blur-sm bg-card/95", // slight glassmorphism
        selected ? "border-primary shadow-[0_0_15px_rgba(var(--primary),0.3)] ring-1 ring-primary scale-[1.02]" : "border-border/60",
        className
      )}
    >
      {/* Header */}
      <div className="flex flex-col space-y-1 p-4 pb-3 border-b border-border/40 bg-muted/20 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
          <h3 className="font-semibold text-sm tracking-wide text-foreground">{title}</h3>
        </div>
        <p className="text-xs text-muted-foreground font-mono opacity-60">ID: {id}</p>
      </div>
      
      {/* Body Content */}
      <div className="p-5 flex flex-col gap-4">
        {children}
      </div>

      {/* Dynamic Handles */}
      {handles?.map((handle, index) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          className={cn(
            "w-3.5 h-3.5 bg-background border-2 border-primary shadow-sm hover:scale-125 hover:bg-primary transition-transform",
            handle.position === Position.Left ? "-ml-1.5" : "-mr-1.5"
          )}
          style={{ top: handle.top || `${((index + 1) * 100) / (handles.length + 1)}%` }}
        />
      ))}
    </div>
  );
};
