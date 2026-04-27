import NodeWrapper from './NodeWrapper';

export default function LLMNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#60a5fa" icon="◆">
      {data.model && `model: ${data.model}`}
    </NodeWrapper>
  );
}
