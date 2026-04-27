import { useState, useCallback, useRef, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import Sidebar from './components/Sidebar';
import PropertiesPanel from './components/PropertiesPanel';
import CodeModal from './components/CodeModal';
import LLMNode from './components/nodes/LLMNode';
import ToolNode from './components/nodes/ToolNode';
import ConditionNode from './components/nodes/ConditionNode';
import StateNode from './components/nodes/StateNode';
import HumanNode from './components/nodes/HumanNode';
import SubgraphNode from './components/nodes/SubgraphNode';
import StartNode from './components/nodes/StartNode';
import EndNode from './components/nodes/EndNode';
import CustomNode from './components/nodes/CustomNode';

import './index.css';

const nodeTypes = {
  start: StartNode,
  end: EndNode,
  llm: LLMNode,
  tool: ToolNode,
  condition: ConditionNode,
  state: StateNode,
  human: HumanNode,
  subgraph: SubgraphNode,
  custom: CustomNode,
};

const initialNodes = [];
const initialEdges = [];

let nodeId = 0;
export const getId = () => `node_${nodeId++}`;

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const reactFlowWrapper = useRef(null);
  const { screenToFlowPosition } = useReactFlow();

  const onConnect = useCallback(
    (params) => {
      const sourceNode = nodes.find((n) => n.id === params.source);
      // For condition nodes, allow multiple outgoing edges
      // For others, limit to one outgoing edge per handle
      if (sourceNode && sourceNode.type !== 'condition') {
        const existing = edges.filter(
          (e) => e.source === params.source && e.sourceHandle === params.sourceHandle
        );
        if (existing.length > 0) return;
      }
      setEdges((eds) =>
        addEdge({ ...params, type: 'smoothstep', animated: false, style: { strokeWidth: 2 } }, eds)
      );
    },
    [nodes, edges, setEdges]
  );

  const onNodeClick = useCallback((_, node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const NODE_DEFAULTS = {
        start: { label: 'Start' },
        end: { label: 'End' },
        llm: { label: 'LLM Call', model: 'gpt-4o' },
        tool: { label: 'Tool', toolName: '' },
        condition: { label: 'Condition', conditionExpr: '' },
        state: { label: 'State Update', code: '' },
        human: { label: 'Human Review', code: '' },
        subgraph: { label: 'Subgraph', code: '' },
        custom: { label: 'Custom Node', code: '' },
      };

      const newNode = {
        id: getId(),
        type,
        position,
        data: { ...NODE_DEFAULTS[type] || {} },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  const updateNodeData = useCallback(
    (id, data) => {
      setNodes((nds) =>
        nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...data } } : n))
      );
      setSelectedNode((prev) =>
        prev && prev.id === id ? { ...prev, data: { ...prev.data, ...data } } : prev
      );
    },
    [setNodes]
  );

  const deleteNode = useCallback(
    (id) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
      setSelectedNode(null);
    },
    [setNodes, setEdges]
  );

  const clearAll = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
    nodeId = 0;
  }, [setNodes, setEdges]);

  const loadExample = useCallback(() => {
    nodeId = 0;
    const exampleNodes = [
      { id: getId(), type: 'start', position: { x: 0, y: 200 }, data: { label: 'Start' } },
      { id: getId(), type: 'llm', position: { x: 280, y: 80 }, data: { label: 'Analyze Query', model: 'gpt-4o', code: 'Classify user intent and extract key entities' } },
      { id: getId(), type: 'condition', position: { x: 560, y: 200 }, data: { label: 'Need Search?', conditionExpr: 'state.get("needs_search", False)' } },
      { id: getId(), type: 'tool', position: { x: 840, y: 60 }, data: { label: 'Web Search', toolName: 'tavily_search', code: 'Search the web for relevant information' } },
      { id: getId(), type: 'llm', position: { x: 840, y: 280 }, data: { label: 'Generate Answer', model: 'gpt-4o', code: 'Synthesize a comprehensive answer from context' } },
      { id: getId(), type: 'human', position: { x: 1120, y: 170 }, data: { label: 'Human Review', code: 'Review answer for accuracy before sending' } },
      { id: getId(), type: 'end', position: { x: 1400, y: 200 }, data: { label: 'End' } },
    ];

    const exampleEdges = [
      { id: 'e0-1', source: 'node_0', target: 'node_1', type: 'smoothstep', style: { strokeWidth: 2 } },
      { id: 'e1-2', source: 'node_1', target: 'node_2', type: 'smoothstep', style: { strokeWidth: 2 } },
      { id: 'e2-3', source: 'node_2', target: 'node_3', sourceHandle: 'yes', type: 'smoothstep', label: 'Yes', style: { strokeWidth: 2 }, labelStyle: { fill: '#34d399', fontWeight: 600, fontSize: 12 }, labelBgStyle: { fill: '#0c0c0e', fillOpacity: 0.9 } },
      { id: 'e2-4', source: 'node_2', target: 'node_4', sourceHandle: 'no', type: 'smoothstep', label: 'No', style: { strokeWidth: 2 }, labelStyle: { fill: '#ef4444', fontWeight: 600, fontSize: 12 }, labelBgStyle: { fill: '#0c0c0e', fillOpacity: 0.9 } },
      { id: 'e3-4', source: 'node_3', target: 'node_4', type: 'smoothstep', style: { strokeWidth: 2 } },
      { id: 'e4-5', source: 'node_4', target: 'node_5', type: 'smoothstep', style: { strokeWidth: 2 } },
      { id: 'e5-6', source: 'node_5', target: 'node_6', type: 'smoothstep', style: { strokeWidth: 2 } },
    ];

    setNodes(exampleNodes);
    setEdges(exampleEdges);
    setSelectedNode(null);
  }, [setNodes, setEdges]);

  const defaultEdgeOptions = useMemo(
    () => ({
      type: 'smoothstep',
      style: { strokeWidth: 2, stroke: '#4a4a58' },
    }),
    []
  );

  return (
    <div className="app-layout">
      <header className="toolbar">
        <h1>
          <span className="logo">⚡</span> LangGraph DAG
        </h1>
        <div className="sep" />
        <button onClick={clearAll}>Clear</button>
        <button onClick={loadExample}>Example</button>
        <div className="spacer" />
        <button className="primary" onClick={() => setCodeModalOpen(true)}>
          ⟨/⟩ Export Code
        </button>
      </header>

      <Sidebar />

      <div className="canvas-wrap" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          fitView
          snapToGrid
          snapGrid={[16, 16]}
          proOptions={{ hideAttribution: true }}
          deleteKeyCode="Delete"
          style={{ background: '#0c0c0e' }}
        >
          <Background color="#2a2a32" gap={24} size={1} />
          <Controls
            showInteractive={false}
            style={{ background: '#141418', borderColor: '#2a2a32', borderRadius: 6 }}
          />
          <MiniMap
            nodeColor={(n) => {
              const colors = {
                start: '#34d399', end: '#ef4444', llm: '#60a5fa', tool: '#fbbf24',
                condition: '#a78bfa', state: '#22d3ee', human: '#f472b6',
                subgraph: '#e85d26', custom: '#9898a4',
              };
              return colors[n.type] || '#666';
            }}
            maskColor="#0c0c0ecc"
            style={{ background: '#141418', border: '1px solid #2a2a32', borderRadius: 6 }}
          />
        </ReactFlow>
      </div>

      <PropertiesPanel
        node={selectedNode}
        updateNodeData={updateNodeData}
        deleteNode={deleteNode}
      />

      <CodeModal
        isOpen={codeModalOpen}
        onClose={() => setCodeModalOpen(false)}
        nodes={nodes}
        edges={edges}
      />
    </div>
  );
}

export default function AppWithProvider() {
  return (
    <ReactFlowProvider>
      <App />
    </ReactFlowProvider>
  );
}
