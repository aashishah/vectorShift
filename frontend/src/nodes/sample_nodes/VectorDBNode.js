import { BaseNode } from "../BaseNode";

export const VectorDBNode = ({ id, data }) => {
  const handles = [{ id: "system", type: "target", style: { top: "50%" } }];

  return (
    <BaseNode id={id} label="VDBLoader" handles={handles}>
      <span style={{ fontSize: "12px" }}>Vectorises the Document</span>
    </BaseNode>
  );
};
