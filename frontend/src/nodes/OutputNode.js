// outputNode.js

import { useState } from "react";
import { Handle, Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useState(data.outputType || "Text");
  const handles = [{ id: `${id}-value`, type: "target" }];

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <BaseNode id={id} label="Output" handles={handles}>
      <div>
        <label>
          Name:
          <input type="text" value={currName} onChange={handleNameChange} />
        </label>
      </div>
      <div>
        <label>
          Type:
          <select value={outputType} onChange={setOutputType}>
            <option value="text">Text</option>
            <option value="file">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
