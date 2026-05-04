import { BaseNode } from "../BaseNode";

export const EmailNode = ({ id, data }) => {
  const handles = [{ id: "system", type: "target", style: { top: "33%" } }];

  return (
    <BaseNode id={id} label="email" handles={handles}>
      <form>
        <label>To:</label>
        <input></input>
        <label>Subject:</label>
        <input></input>
      </form>
    </BaseNode>
  );
};
