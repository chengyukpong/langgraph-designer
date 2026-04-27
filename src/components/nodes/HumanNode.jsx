import NodeWrapper from './NodeWrapper';

export default function HumanNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#f472b6" icon="👤" />
  );
}
