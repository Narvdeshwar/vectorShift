// filterNode.js
import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data, selected }) => {
  const [condition, setCondition] = useState(data?.condition || 'contains');
  const [value, setValue] = useState(data?.value || '');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-true`, top: '33%' },
    { type: 'source', position: Position.Right, id: `${id}-false`, top: '66%' }
  ];

  return (
    <BaseNode id={id} title="Filter" handles={handles} selected={selected}>
      <div className="flex flex-col gap-2">
        <label className="flex flex-col gap-1 text-sm text-muted-foreground">
          Condition
          <select 
            value={condition} 
            onChange={(e) => setCondition(e.target.value)}
            className="rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-foreground"
          >
            <option value="contains">Contains</option>
            <option value="equals">Equals</option>
            <option value="starts_with">Starts with</option>
            <option value="ends_with">Ends with</option>
            <option value="regex">Regex</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-muted-foreground">
          Value
          <input
            type="text"
            className="rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-foreground"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </label>
      </div>
    </BaseNode>
  );
};
