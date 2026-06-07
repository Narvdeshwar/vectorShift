import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { shallow } from 'zustand/shallow';
import { useStore } from '../../store/store';

// Import all nodes from the new features/nodes directory
import { InputNode } from '../nodes/input-node';
import { LLMNode } from '../nodes/llm-node';
import { OutputNode } from '../nodes/output-node';
import { TextNode } from '../nodes/text-node';
import { ApiNode } from '../nodes/api-node';
import { DatabaseNode } from '../nodes/database-node';
import { ImageNode } from '../nodes/image-node';
import { NoteNode } from '../nodes/note-node';
import { FilterNode } from '../nodes/filter-node';

import 'reactflow/dist/style.css';

const gridSize = 24;
const proOptions = { hideAttribution: true };

// Register node types for ReactFlow
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  api: ApiNode,
  database: DatabaseNode,
  image: ImageNode,
  note: NoteNode,
  filter: FilterNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect
  } = useStore(selector, shallow);

  const getInitNodeData = (nodeID, type) => {
    return { id: nodeID, nodeType: type };
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const reactflowData = event.dataTransfer.getData('application/reactflow');

      if (reactflowData) {
        const appData = JSON.parse(reactflowData);
        const type = appData?.nodeType;

        if (!type) return;

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} className="w-full h-full absolute inset-0">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType='smoothstep'
        className="bg-background/50"
      >
        <Background color="var(--primary)" gap={gridSize} size={3} opacity={0.1} />
        <Controls 
          className="bg-card border-border shadow-sm fill-foreground 
            [&>button]:bg-card [&>button]:border-b-border hover:[&>button]:bg-muted 
            dark:[&>button]:bg-slate-800 dark:[&>button]:border-white/10 dark:[&>button]:fill-slate-300 dark:hover:[&>button]:bg-slate-700" 
        />
        {/* <MiniMap
          className="bg-card border-border shadow-md rounded-lg"
          maskColor="rgba(var(--background), 0.5)"
          nodeColor="rgba(var(--primary), 0.3)"
        /> */}
      </ReactFlow>
    </div>
  );
};
