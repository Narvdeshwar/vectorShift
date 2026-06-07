// llmNode.js
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, selected }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-system`, top: '33%' },
    { type: 'target', position: Position.Left, id: `${id}-prompt`, top: '66%' },
    { type: 'source', position: Position.Right, id: `${id}-response` }
  ];

  return (
    <BaseNode id={id} title="LLM" handles={handles} selected={selected}>
      <div className="flex flex-col gap-2 text-sm text-muted-foreground">
        <span>This is a Large Language Model.</span>
      </div>
    </BaseNode>
  );
};
