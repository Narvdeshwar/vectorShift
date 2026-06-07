// textNode.js
import { useState, useRef, useEffect } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  // Extract variables inside {{ }}
  useEffect(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    let match;
    const extractedVars = new Set();
    while ((match = regex.exec(currText)) !== null) {
      extractedVars.add(match[1]);
    }
    setVariables(Array.from(extractedVars));
  }, [currText]);

  const handles = [
    ...variables.map((v, i) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${v}`,
      top: `${((i + 1) * 100) / (variables.length + 1)}%`
    })),
    { type: 'source', position: Position.Right, id: `${id}-output` }
  ];

  return (
    <BaseNode id={id} title="Text" handles={handles} selected={selected}>
      <div className="flex flex-col gap-2">
        <label className="flex flex-col gap-1 text-sm text-muted-foreground">
          Text
          <textarea
            ref={textareaRef}
            className="w-full resize-none overflow-hidden rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-foreground"
            value={currText}
            onChange={(e) => setCurrText(e.target.value)}
            rows={1}
          />
        </label>
      </div>
    </BaseNode>
  );
};
