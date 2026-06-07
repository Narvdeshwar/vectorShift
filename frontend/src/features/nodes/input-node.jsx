import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './base-node';

export const InputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-value` }
  ];

  return (
    <BaseNode id={id} title="Input" handles={handles} selected={selected}>
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-muted-foreground">
          Field Name
          <input
            type="text"
            className="rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-muted-foreground">
          Data Type
          <select 
            value={inputType} 
            onChange={(e) => setInputType(e.target.value)}
            className="rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
            <option value="Number">Number</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
