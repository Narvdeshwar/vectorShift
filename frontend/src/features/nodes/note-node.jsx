import { useState } from 'react';
import { BaseNode } from './base-node';

export const NoteNode = ({ id, selected }) => {
  const [note, setNote] = useState('');

  // Notes don't need handles, they are just for documentation
  return (
    <BaseNode id={id} title="Note" selected={selected} className="bg-yellow-100 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700">
      <textarea
        className="w-full h-24 resize-none rounded-md bg-transparent px-2 py-1 text-sm focus:outline-none text-foreground placeholder:text-muted-foreground/60"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Type a sticky note here..."
      />
    </BaseNode>
  );
};
