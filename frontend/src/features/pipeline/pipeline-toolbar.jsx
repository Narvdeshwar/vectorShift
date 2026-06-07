import { DraggableNode } from "../../components/ui/draggable-node";
import { NODE_TYPES } from "../../constants/node-types";

export const PipelineToolbar = () => {
  return (
    <div className="p-4 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-10 shadow-sm">
      <h2 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Node Library
      </h2>
      <div className="flex flex-wrap gap-3">
        {NODE_TYPES.map(({ type, label, icon: Icon }) => (
          <DraggableNode key={type} type={type} label={label} icon={Icon} />
        ))}
      </div>
    </div>
  );
};
