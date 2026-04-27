import { Handle, Position } from '@xyflow/react';

export default function ConditionNode({ id, data, selected }) {
  return (
    <div className={`lg-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Left} style={{ borderColor: '#a78bfa' }} />

      <div className="lg-node-header">
        <div className="lg-node-dot" style={{ background: '#a78bfa' }} />
        <div className="lg-node-label">{data.label}</div>
        <div className="lg-node-tag">◇</div>
      </div>

      {data.conditionExpr && (
        <div className="lg-node-body">{data.conditionExpr}</div>
      )}

      {/* Yes handle — top right */}
      <div style={{ position: 'absolute', right: -6, top: '30%' }}>
        <Handle
          type="source"
          position={Position.Right}
          id="yes"
          style={{ borderColor: '#34d399', background: '#141418' }}
        />
      </div>
      <span className="lg-yes-label" style={{ top: '25%' }}>Yes</span>

      {/* No handle — bottom right */}
      <div style={{ position: 'absolute', right: -6, top: '70%' }}>
        <Handle
          type="source"
          position={Position.Right}
          id="no"
          style={{ borderColor: '#ef4444', background: '#141418' }}
        />
      </div>
      <span className="lg-no-label" style={{ top: '65%' }}>No</span>
    </div>
  );
}
