import { Handle, Position } from 'reactflow';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const BaseNode = ({ id, title, children, handles, className, selected }) => {
  return (
    <div
      className={cn(
        "relative rounded-xl border bg-card text-card-foreground shadow-sm w-[250px] transition-all",
        "hover:shadow-md",
        selected ? "border-primary shadow-glow ring-1 ring-primary" : "border-border",
        className
      )}
    >
      <div className="flex flex-col space-y-1.5 p-4 border-b border-border/50">
        <h3 className="font-semibold leading-none tracking-tight">{title}</h3>
      </div>
      
      <div className="p-4 pt-4 flex flex-col gap-3">
        {children}
      </div>

      {handles?.map((handle, index) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          className={cn(
            "w-3 h-3 bg-primary border-2 border-background",
            handle.position === Position.Left ? "-ml-1.5" : "-mr-1.5"
          )}
          style={{ top: handle.top || `${((index + 1) * 100) / (handles.length + 1)}%` }}
        />
      ))}
    </div>
  );
};
