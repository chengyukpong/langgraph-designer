import { Handle, Position } from '@xyflow/react';
import NodeWrapper from './NodeWrapper';

export default function StartNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#34d399" icon="▶"
      handles={{ in: false, out: true }}
    />
  );
}
