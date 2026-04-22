import { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

export default function Canvas() {
  // Nodes + edges state (React Flow way)
  const [nodes, setNodes, onNodesChange] = useNodesState([
    {
      id: "1",
      position: { x: 100, y: 100 },
      data: { label: "Start Node" },
    },
  ]);

  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Selected node (for editing)
  const [selectedNode, setSelectedNode] = useState(null);

  // Add node (with type support)
  const addNode = (type = "task") => {
    const newNode = {
      id: Date.now().toString(),
      position: {
        x: Math.random() * 400,
        y: Math.random() * 400,
      },
      data: { label: `${type} Node` },
    };

    setNodes((nds) => [...nds, newNode]);
  };

  // Connect nodes
  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  // Node click
  const onNodeClick = (_, node) => {
    setSelectedNode(node);
  };

  // Update node label
  const updateNodeLabel = (id, newLabel) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id
          ? { ...node, data: { ...node.data, label: newLabel } }
          : node
      )
    );
  };

  // Run workflow (simple simulation)
  const runWorkflow = () => {
    alert(`Nodes: ${nodes.length}, Edges: ${edges.length}`);
    console.log("Workflow Data:", { nodes, edges });
  };

  return (
    <div style={{ height: "90vh", position: "relative" }}>

      {/* 🔹 Buttons */}
      <div style={{ position: "absolute", top: 10, left: 10, zIndex: 10 }}>
        <button onClick={() => addNode("task")} style={{ margin: "5px" }}>
          Task
        </button>
        <button onClick={() => addNode("approval")} style={{ margin: "5px" }}>
          Approval
        </button>
        <button onClick={() => addNode("end")} style={{ margin: "5px" }}>
          End
        </button>
        <br />
        <button onClick={runWorkflow} style={{ margin: "5px" }}>
          Run Workflow
        </button>
      </div>

      {/* 🔹 React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>

      {/* 🔹 Edit Panel */}
      {selectedNode && (
        <div
          style={{
            position: "absolute",
            right: 10,
            top: 10,
            background: "white",
            padding: "15px",
            border: "1px solid black",
            width: "220px",
            zIndex: 10,
          }}
        >
          <h4>Edit Node</h4>

          <input
            style={{ width: "100%", padding: "5px" }}
            value={selectedNode.data.label}
            onChange={(e) =>
              updateNodeLabel(selectedNode.id, e.target.value)
            }
          />
        </div>
      )}
    </div>
  );
}