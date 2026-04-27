import { Handle, Position } from '@xyflow/react';

export default function NodeWrapper({
  id, data, selected, color, icon,
  children,
  handles = { in: true, out: true },
}) {
  return (
    <div className={`lg-node ${selected ? 'selected' : ''}`}>
      {handles.in && (
        <Handle
          type="target"
          position={Position.Left}
          style={{ borderColor: color }}
        />
      )}

      <div className="lg-node-header">
        <div className="lg-node-dot" style={{ background: color }} />
        <div className="lg-node-label">{data.label}</div>
        <div className="lg-node-tag">{icon}</div>
      </div>

      {children && <div className="lg-node-body">{children}</div>}

      {handles.out === true && (
        <Handle
          type="source"
          position={Position.Right}
          style={{ borderColor: color }}
        />
      )}
    </div>
  );
}
