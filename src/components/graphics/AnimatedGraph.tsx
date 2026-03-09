import { useEffect, useRef } from "react";
import ForceGraph2D from "react-force-graph-2d";

interface Node {
  id: string | number;
  name: string;
  val?: number;
  color?: string;
}

interface Link {
  source: string | number;
  target: string | number;
}

interface GraphData {
  nodes: Node[];
  links: Link[];
}

const nodeColors = [
  "hsl(340, 65%, 55%)", // Gene
  "hsl(282, 55%, 45%)", // Disease
  "hsl(180, 70%, 45%)", // Drug
  "hsl(45, 90%, 55%)",  // Pathway
  "hsl(210, 80%, 50%)", // Protein
];

const nodeLabels = ["Gene", "Disease", "Drug", "Pathway", "Protein"];

function generateGraphData(): GraphData {
  const nodeCount = 25;
  const nodes: Node[] = [];

  for (let i = 0; i < nodeCount; i++) {
    const colorIndex = Math.floor(Math.random() * nodeColors.length);
    nodes.push({
      id: i,
      name: `${nodeLabels[colorIndex]} ${i}`,
      val: 3,
      color: nodeColors[colorIndex],
    });
  }

  const links: Link[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const connections = 1 + Math.floor(Math.random() * 2);
    for (let j = 0; j < connections; j++) {
      const target = Math.floor(Math.random() * nodes.length);
      if (target !== i) {
        links.push({ source: i, target });
      }
    }
  }

  return { nodes, links };
}

export function AnimatedGraph({ className }: { className?: string }) {
  const fgRef = useRef<any>(null);
  const graphData = useRef<GraphData>(generateGraphData());

  useEffect(() => {
    if (fgRef.current) {
      fgRef.current.d3Force("charge").strength(-300);
      fgRef.current.d3Force("link").distance(50);
    }
  }, []);

  return (
    <div className={className} style={{ width: "100%", height: "100%" }}>
      <ForceGraph2D
        ref={fgRef}
        graphData={graphData.current}
        nodeColor={(node: any) => node.color}
        nodeCanvasObject={(node: any, ctx, globalScale) => {
          // Draw glow
          ctx.fillStyle = node.color.replace(")", ", 0.3)").replace("hsl", "hsla");
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.val * 2, 0, Math.PI * 2);
          ctx.fill();

          // Draw node
          ctx.fillStyle = node.color;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.val, 0, Math.PI * 2);
          ctx.fill();

          // Draw inner highlight
          ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
          ctx.beginPath();
          ctx.arc(node.x - node.val * 0.3, node.y - node.val * 0.3, node.val * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }}
        linkColor={() => "rgba(255, 255, 255, 0.15)"}
        linkWidth={1}
      />
    </div>
  );
}
