import { Handle, Position } from "reactflow";

export const BaseNode = ({ id, label, children, handles = [] }) => {
  return (
    <div className="base-node">
      {handles.map((h, index) => (
        <Handle
          key={`${id}-${h.id}`}
          type={h.type} // "source" or "target"
          position={
            h.position || (h.type === "target" ? Position.Left : Position.Right)
          }
          id={`${id}-${h.id}`}
          style={h.style}
        />
      ))}

      <div className={`base-node-title ${label.toLowerCase()}-title`}>
        <span>{label}</span>
      </div>

      <div className="base-node-content">{children}</div>
    </div>
  );
};
