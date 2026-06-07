// imageNode.js
import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { Image as ImageIcon } from 'lucide-react';

export const ImageNode = ({ id, data, selected }) => {
  const [imageUrl, setImageUrl] = useState(data?.url || 'https://example.com/image.png');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-url-input` },
    { type: 'source', position: Position.Right, id: `${id}-image-data` }
  ];

  return (
    <BaseNode id={id} title="Image" handles={handles} selected={selected}>
      <div className="flex flex-col gap-3">
        <div className="flex justify-center items-center h-24 bg-muted rounded-md border border-border/50 text-muted-foreground overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt="Node Preview" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
          ) : null}
          <ImageIcon className="w-8 h-8 opacity-50" style={{ display: imageUrl ? 'none' : 'block' }} />
        </div>
        <label className="flex flex-col gap-1 text-sm text-muted-foreground">
          Image URL
          <input
            type="text"
            className="rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-foreground"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </label>
      </div>
    </BaseNode>
  );
};
