import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './base-node';

export const OutputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-value` }
  ];

  return (
    <BaseNode id={id} title="Output" handles={handles} selected={selected}>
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
            value={outputType} 
            onChange={(e) => setOutputType(e.target.value)}
            className="rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground"
          >
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
