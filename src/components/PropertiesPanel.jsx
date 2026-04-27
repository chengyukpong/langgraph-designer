const COLORS = {
  start: '#34d399', end: '#ef4444', llm: '#60a5fa', tool: '#fbbf24',
  condition: '#a78bfa', state: '#22d3ee', human: '#f472b6',
  subgraph: '#e85d26', custom: '#9898a4',
};

const TYPE_LABELS = {
  start: 'Start', end: 'End', llm: 'LLM', tool: 'Tool',
  condition: 'Conditional', state: 'State Update', human: 'Human-in-Loop',
  subgraph: 'Subgraph', custom: 'Custom',
};

const MODELS = [
  'gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-4',
  'claude-3.5-sonnet', 'claude-3-haiku', 'claude-3-opus',
  'gemini-1.5-pro', 'gemini-1.5-flash',
  'llama-3.1-70b', 'llama-3.1-8b',
  'mixtral-8x7b', 'qwen-2.5-72b',
];

export default function PropertiesPanel({ node, updateNodeData, deleteNode }) {
  if (!node) {
    return (
      <div className="props-panel">
        <div className="empty-props">
          <div className="icon">◇</div>
          <div>Select a node to<br />edit its properties</div>
        </div>
      </div>
    );
  }

  const { id, type, data, position } = node;
  const color = COLORS[type] || '#666';

  const update = (key, value) => updateNodeData(id, { [key]: value });

  return (
    <div className="props-panel">
      <h2>Properties</h2>

      <div className="prop-group">
        <label className="prop-label">Label</label>
        <input
          className="prop-input"
          value={data.label || ''}
          onChange={(e) => update('label', e.target.value)}
        />
      </div>

      <div className="prop-group">
        <label className="prop-label">Type</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="palette-dot" style={{ background: color }} />
          <span style={{ fontSize: 13, fontWeight: 500 }}>{TYPE_LABELS[type]}</span>
        </div>
      </div>

      {type === 'llm' && (
        <div className="prop-group">
          <label className="prop-label">Model</label>
          <select
            className="prop-select"
            value={data.model || 'gpt-4o'}
            onChange={(e) => update('model', e.target.value)}
          >
            {MODELS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      )}

      {type === 'tool' && (
        <div className="prop-group">
          <label className="prop-label">Tool Name</label>
          <input
            className="prop-input"
            value={data.toolName || ''}
            placeholder="e.g. tavily_search, calculator"
            onChange={(e) => update('toolName', e.target.value)}
          />
        </div>
      )}

      {type === 'condition' && (
        <div className="prop-group">
          <label className="prop-label">Condition Expression</label>
          <textarea
            className="prop-input"
            value={data.conditionExpr || ''}
            placeholder='e.g. state["score"] > 0.8'
            onChange={(e) => update('conditionExpr', e.target.value)}
          />
        </div>
      )}

      <div className="prop-group">
        <label className="prop-label">Code / Instructions</label>
        <textarea
          className="prop-input"
          rows={4}
          value={data.code || ''}
          placeholder="Node logic or prompt..."
          onChange={(e) => update('code', e.target.value)}
        />
      </div>

      <div className="prop-group">
        <span className="prop-meta">
          ID: {id} · Pos: ({Math.round(position?.x || 0)}, {Math.round(position?.y || 0)})
        </span>
      </div>

      <div style={{ flex: 1 }} />
      <button className="btn-danger" onClick={() => deleteNode(id)}>
        Delete Node
      </button>
    </div>
  );
}
