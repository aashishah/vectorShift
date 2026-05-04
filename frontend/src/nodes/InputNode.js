// inputNode.js

import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_"),
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");
  const handles = [{ id: `${id}-value`, type: "source" }];

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <BaseNode id={id} label="Input" handles={handles}>
      <div>
        <label>Name:</label>
        <input type="text" value={currName} onChange={handleNameChange} />
      </div>
      <div>
        <label>Type:</label>
        <select value={inputType} onChange={handleTypeChange}>
          <option value="text">Text</option>
          <option value="file">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
