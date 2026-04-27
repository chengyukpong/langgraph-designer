import NodeWrapper from './NodeWrapper';

export default function StateNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#22d3ee" icon="↻" />
  );
}
