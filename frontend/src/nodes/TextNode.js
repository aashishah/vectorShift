// textNode.js

import { useRef, useState } from "react";
import { BaseNode } from "./BaseNode";
import TextareaAutosize from "react-textarea-autosize";
import { Position } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [handles, setHandles] = useState([
    { id: "${id}-output", type: "source" },
  ]);

  const lastVarsRef = useRef([]);

  const handleTextChange = (e) => {
    const value = e.target.value;
    setCurrText(e.target.value);

    const matches = [...value.matchAll(/{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g)];
    const extractedVars = [...new Set(matches.map((m) => m[1]))]; //extract all variables in new text as a set to remove dupes

    const isSame =
      extractedVars.length === lastVarsRef.current.length &&
      extractedVars.every((v, i) => v === lastVarsRef.current[i]); // check if the ref of lastExtracted is same as new

    //do this only if last extracted length is not the same
    if (!isSame) {
      lastVarsRef.current = extractedVars; // update lookup ref

      const newVarHandles = extractedVars.map((varName, index) => ({
        id: `${varName}-value`,
        type: "target",
        position: Position.Left,
        style: { top: `${(index + 1) * (100 / (extractedVars.length + 1))}%` },
      }));

      setHandles([{ id: "${id}-output", type: "source" }, ...newVarHandles]);
    }
  };

  return (
    <BaseNode id={id} label="Text" handles={handles}>
      <TextareaAutosize
        type="text"
        value={currText}
        maxRows={10}
        onChange={handleTextChange}
      />
    </BaseNode>
  );
};
