// submit.js

import { useState } from "react";
import { useReactFlow } from "reactflow";

const BASE_URL = "http://127.0.0.1:8000";

export const SubmitButton = () => {
  const [isLoading, setLoading] = useState(false);
  const [resp, setResp] = useState("");
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nodes = getNodes();
    const edges = getEdges();
    setLoading(true);
    console.log(nodes, edges);

    try {
      const res = await fetch(`${BASE_URL}/pipelines/parse`, {
        method: "POST",
        body: JSON.stringify({ nodes, edges }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const parsed = await res.json();
      setResp(parsed);
    } catch (error) {
      throw new Error("There was an error with the API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="footer">
      <div className="response">
        {!resp && <span>Build a Pipeline</span>}
        {!isLoading && resp && (
          <div>
            <span>
              Number of nodes: <b>{resp.num_nodes}</b>
            </span>
            <br />
            <span>
              Number of edges: <b>{resp.num_edges}</b>{" "}
            </span>
            <br />
            <span>
              Above <b>{resp.is_dag ? " is " : " is not "}</b> a Direct Acyclic
              Graph.
            </span>
          </div>
        )}
      </div>
      <button
        className="submit-button"
        type="submit"
        disabled={isLoading}
        onClick={(e) => handleSubmit(e)}
      >
        Submit
      </button>
    </div>
  );
};
