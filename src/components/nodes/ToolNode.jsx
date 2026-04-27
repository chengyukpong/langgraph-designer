import NodeWrapper from './NodeWrapper';

export default function ToolNode({ id, data, selected }) {
  return (
    <NodeWrapper id={id} data={data} selected={selected} color="#fbbf24" icon="⚙">
      {data.toolName && `tool: ${data.toolName}`}
    </NodeWrapper>
  );
}
