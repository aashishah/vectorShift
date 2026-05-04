import { BaseNode } from "../BaseNode";

export const ZoomNode = ({ id, data }) => {
  const handles = [{ id: "system", type: "target", style: { top: "33%" } }];

  return (
    <BaseNode id={id} label="zoom" handles={handles}>
      <span style={{ fontSize: "12px" }}>
        Zoom to VectorShift AI Integration.
      </span>
    </BaseNode>
  );
};
