// noteNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data, selected }) => {
  const [note, setNote] = useState(data?.note || 'Add some notes here...');

  // Note node might not have any handles, just used for documentation
  const handles = [];

  return (
    <BaseNode id={id} title="Note" handles={handles} selected={selected} className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
      <div className="flex flex-col gap-2">
        <textarea
          className="w-full resize-y min-h-[100px] rounded-md bg-transparent px-2 py-1 text-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-yellow-500 text-foreground border-none"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Type your notes..."
        />
      </div>
    </BaseNode>
  );
};
