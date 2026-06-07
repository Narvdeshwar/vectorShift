import { GripVertical } from 'lucide-react';
import { cn } from '../../utils/cn';

export const DraggableNode = ({ type, label, icon: Icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={cn(
        "cursor-grab min-w-[100px] h-12 flex items-center justify-start gap-2",
        "rounded-lg bg-card border border-border dark:border-white/20 shadow-sm p-2 px-3",
        "hover:border-primary/50 hover:shadow-md hover:bg-muted/50",
        "active:cursor-grabbing active:scale-95",
        "transition-all duration-200 text-card-foreground select-none group"
      )}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <GripVertical className="w-4 h-4 text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity" />
      {Icon && <Icon className="w-4 h-4 text-primary" />}
      <span className="text-sm font-medium tracking-wide">{label}</span>
    </div>
  );
};
