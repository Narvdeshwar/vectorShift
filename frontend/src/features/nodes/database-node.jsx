import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './base-node';

export const DatabaseNode = ({ id, selected }) => {
  const [query, setQuery] = useState('SELECT * FROM users');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-output` }
  ];

  return (
    <BaseNode id={id} title="Database" handles={handles} selected={selected}>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-muted-foreground">SQL Query</label>
        <textarea
          className="w-full resize-none rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground font-mono"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={3}
        />
      </div>
    </BaseNode>
  );
};
