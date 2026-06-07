import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './base-node';

export const ApiNode = ({ id, selected }) => {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-trigger` },
    { type: 'source', position: Position.Right, id: `${id}-response` }
  ];

  return (
    <BaseNode id={id} title="API Request" handles={handles} selected={selected}>
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          <select 
            value={method} 
            onChange={(e) => setMethod(e.target.value)}
            className="w-24 rounded-lg border border-input bg-muted px-2 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground font-medium"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
          </select>
          <input
            type="text"
            placeholder="https://api.example.com"
            className="flex-1 rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
      </div>
    </BaseNode>
  );
};
