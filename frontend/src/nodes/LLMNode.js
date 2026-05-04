import { BaseNode } from "./BaseNode";

export const LLMNode = ({ id, data }) => {
  const handles = [
    { id: `${id}-system`, type: "target", style: { top: "33%" } },
    { id: `${id}-prompt`, type: "target", style: { top: "66%" } },
    { id: `${id}-response`, type: "source" },
  ];

  return (
    <BaseNode id={id} label="LLM" handles={handles}>
      <span>This is an LLM.</span>
    </BaseNode>
  );
};
