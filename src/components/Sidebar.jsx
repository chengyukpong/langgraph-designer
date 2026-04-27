const NODE_TYPES = [
  { type: 'start',     label: 'Start',        color: '#34d399', desc: 'Entry point',       icon: '▶' },
  { type: 'end',       label: 'End',          color: '#ef4444', desc: 'Terminal node',     icon: '■' },
  { type: 'llm',       label: 'LLM',          color: '#60a5fa', desc: 'Language model call', icon: '◆' },
  { type: 'tool',      label: 'Tool',         color: '#fbbf24', desc: 'Tool invocation',   icon: '⚙' },
  { type: 'condition', label: 'Conditional',  color: '#a78bfa', desc: 'Branch on condition', icon: '◇' },
  { type: 'state',     label: 'State Update', color: '#22d3ee', desc: 'Modify graph state', icon: '↻' },
  { type: 'human',     label: 'Human-in-Loop',color: '#f472b6', desc: 'Wait for human input', icon: '👤' },
  { type: 'subgraph',  label: 'Subgraph',     color: '#e85d26', desc: 'Nested graph invoke', icon: '⧉' },
  { type: 'custom',    label: 'Custom',       color: '#9898a4', desc: 'Custom node function', icon: 'ƒ' },
];

export default function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <h2>Nodes</h2>
      {NODE_TYPES.map((nt) => (
        <div
          key={nt.type}
          className="palette-item"
          draggable
          onDragStart={(e) => onDragStart(e, nt.type)}
        >
          <div className="palette-dot" style={{ background: nt.color }} />
          <div className="palette-info">
            <div className="palette-name">{nt.label}</div>
            <div className="palette-desc">{nt.desc}</div>
          </div>
        </div>
      ))}

      <h2>Quick Start</h2>
      <div className="hint">
        <p>Drag nodes onto the canvas.</p>
        <p style={{ marginTop: 6 }}>
          Drag from <strong style={{ color: '#e85d26' }}>●</strong> handles to connect.
        </p>
        <p style={{ marginTop: 6 }}>Click a node to edit properties.</p>
        <p style={{ marginTop: 6 }}>
          <kbd>Del</kbd> to remove selected.
        </p>
      </div>
    </aside>
  );
}
