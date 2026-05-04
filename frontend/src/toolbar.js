// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="options">
        <DraggableNode
          className="draggable-node"
          type="customInput"
          label="Input"
        />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="api" label="API" />
        <DraggableNode type="zoom" label="Zoom" />
      </div>
    </div>
  );
};
