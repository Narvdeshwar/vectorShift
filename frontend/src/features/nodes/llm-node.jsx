import { Position } from 'reactflow';
import { BaseNode } from './base-node';

export const LLMNode = ({ id, selected }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-system`, top: `${100/3}%` },
    { type: 'target', position: Position.Left, id: `${id}-prompt`, top: `${200/3}%` },
    { type: 'source', position: Position.Right, id: `${id}-response` }
  ];

  return (
    <BaseNode id={id} title="LLM" handles={handles} selected={selected}>
      <div className="flex flex-col text-sm text-muted-foreground">
        <span className="font-medium text-foreground mb-1">Configuration</span>
        <span className="opacity-80">This is a Large Language Model.</span>
        <span className="opacity-80 mt-2 text-xs">Connect a system and prompt node to generate a response.</span>
      </div>
    </BaseNode>
  );
};
