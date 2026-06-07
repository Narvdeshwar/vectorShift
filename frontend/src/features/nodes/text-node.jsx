import { useState, useRef, useEffect } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './base-node';

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Auto-resize textarea logic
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
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-muted-foreground">
          Text Content
          <div className="relative">
            <textarea
              ref={textareaRef}
              className="w-full resize-none overflow-hidden rounded-lg border border-input bg-muted px-3 py-2 text-sm shadow-sm transition-all focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-foreground font-mono"
              value={currText}
              onChange={(e) => setCurrText(e.target.value)}
              rows={1}
              placeholder="Type {{variable}} to add handles"
            />
          </div>
        </label>

        {/* Helper text indicating detected variables */}
        {variables.length > 0 && (
          <div className="text-xs text-primary/80 bg-primary/10 p-2 rounded-md font-medium">
            Detected variables: {variables.join(', ')}
          </div>
        )}
      </div>
    </BaseNode>
  );
};
