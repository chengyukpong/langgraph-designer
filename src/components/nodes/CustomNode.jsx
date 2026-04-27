import NodeWrapper from './NodeWrapper';

export default function CustomNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#9898a4" icon="ƒ" />
  );
}
