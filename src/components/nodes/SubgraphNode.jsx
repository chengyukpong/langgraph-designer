import NodeWrapper from './NodeWrapper';

export default function SubgraphNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#e85d26" icon="⧉" />
  );
}
