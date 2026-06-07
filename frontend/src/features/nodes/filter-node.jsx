import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './base-node';

export const FilterNode = ({ id, selected }) => {
  const [condition, setCondition] = useState('contains');
  const [value, setValue] = useState('');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-true`, top: '30%' },
    { type: 'source', position: Position.Right, id: `${id}-false`, top: '70%' }
  ];

  return (
    <BaseNode id={id} title="Filter / Branch" handles={handles} selected={selected}>
      <div className="flex flex-col gap-3">
        <select 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)}
          className="rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground"
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="greater">Greater Than</option>
          <option value="less">Less Than</option>
        </select>
        <input
          type="text"
          placeholder="Value to compare..."
          className="rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <div className="text-[10px] text-muted-foreground uppercase tracking-widest flex justify-between mt-2 px-1">
          <span>True</span>
          <span>False</span>
        </div>
      </div>
    </BaseNode>
  );
};
