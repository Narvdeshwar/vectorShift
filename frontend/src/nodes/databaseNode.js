// databaseNode.js
import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const DatabaseNode = ({ id, data, selected }) => {
  const [query, setQuery] = useState(data?.query || 'SELECT * FROM users;');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-query-input` },
    { type: 'source', position: Position.Right, id: `${id}-results` }
  ];

  return (
    <BaseNode id={id} title="Database" handles={handles} selected={selected}>
      <div className="flex flex-col gap-2">
        <label className="flex flex-col gap-1 text-sm text-muted-foreground">
          SQL Query
          <textarea
            className="w-full resize-y min-h-[60px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-foreground"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
    </BaseNode>
  );
};
