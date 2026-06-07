import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './base-node';
import { Image as ImageIcon } from 'lucide-react';

export const ImageNode = ({ id, selected }) => {
  const [prompt, setPrompt] = useState('');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-prompt` },
    { type: 'source', position: Position.Right, id: `${id}-image` }
  ];

  return (
    <BaseNode id={id} title="Image Generation" handles={handles} selected={selected}>
      <div className="flex flex-col gap-3 items-center justify-center p-2 bg-muted/20 rounded-lg border border-dashed border-border">
        <ImageIcon className="w-8 h-8 text-muted-foreground opacity-50" />
        <input
          type="text"
          placeholder="Describe the image..."
          className="w-full rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
