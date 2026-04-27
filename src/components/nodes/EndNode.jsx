import NodeWrapper from './NodeWrapper';

export default function EndNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#ef4444" icon="■"
      handles={{ in: true, out: false }}
    />
  );
}
