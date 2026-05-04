import { BaseNode } from "../BaseNode";

export const FileNode = ({ id, data }) => {
  const handles = [{ id: "system", type: "target", style: { top: "33%" } }];

  return (
    <BaseNode id={id} label="FileLoader" handles={handles}>
      <span>Reads File</span>
    </BaseNode>
  );
};
