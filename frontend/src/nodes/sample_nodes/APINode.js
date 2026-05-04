import { useState } from "react";
import { BaseNode } from "../BaseNode";

export const APINode = ({ id, data }) => {
  const handles = [{ id: "system", type: "target" }];
  const [inputType, setInputType] = useState(data.inputType || "Text");

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <BaseNode id={id} label="API" handles={handles}>
      <form>
        <label>Method</label>
        <select value={inputType} onChange={handleTypeChange}>
          <option value="text">GET</option>
          <option value="file">POST</option>
          <option value="file">DELETE</option>
        </select>
        <label>Subject:</label>
        <input></input>
      </form>
    </BaseNode>
  );
};
