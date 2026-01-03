import { motion } from "framer-motion";
import { Graph, GraphNode, PathResult } from "@/lib/dijkstra";
import { cn } from "@/lib/utils";

interface MapCanvasProps {
  graph: Graph;
  pathResult: PathResult | null;
  onNodeClick: (nodeId: string) => void;
  startNodeId: string | null;
  endNodeId: string | null;
}

export function MapCanvas({ graph, pathResult, onNodeClick, startNodeId, endNodeId }: MapCanvasProps) {
  // SVG ViewBox
  const viewBox = "0 0 1000 800";

  return (
    <div className="w-full h-full bg-[#0a0f1e] overflow-hidden relative cursor-grab active:cursor-grabbing">
      {/* Grid Pattern Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <svg
        viewBox={viewBox}
        className="w-full h-full max-w-full max-h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Draw Corridors (Edges) */}
        <g className="stroke-slate-800" strokeWidth="6">
          {graph.edges.map((edge, idx) => {
            const source = graph.nodes.find(n => n.id === edge.source);
            const target = graph.nodes.find(n => n.id === edge.target);
            if (!source || !target) return null;

            return (
              <line
                key={`edge-${idx}`}
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                className="transition-all duration-300 opacity-40"
              />
            );
          })}
        </g>

        {/* 2. Draw Active Path */}
        {pathResult && (
          <g className="stroke-primary" strokeWidth="6" fill="none" filter="url(#neon-glow)">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              d={`M ${pathResult.path.map(id => {
                const node = graph.nodes.find(n => n.id === id);
                return node ? `${node.x} ${node.y}` : '';
              }).join(' L ')}`}
            />
          </g>
        )}

        {/* 3. Draw Nodes */}
        <g>
          {graph.nodes.map((node) => {
            const isSelected = node.id === startNodeId || node.id === endNodeId;
            const isPathNode = pathResult?.path.includes(node.id);
            const isJunction = node.type === 'junction';
            
            // Skip rendering mundane junctions unless they are part of the active path or selected
            // if (isJunction && !isSelected && !isPathNode) return null;

            return (
              <g
                key={node.id}
                onClick={() => onNodeClick(node.id)}
                className="cursor-pointer group"
              >
                {/* Node Shape */}
                {node.type === 'store' && (
                  <>
                    <rect
                      x={node.x - 20}
                      y={node.y - 12}
                      width="40"
                      height="24"
                      rx="4"
                      className={cn(
                        "fill-card stroke-slate-700 transition-all duration-300",
                        isSelected ? "stroke-primary stroke-2 fill-primary/20" : "group-hover:stroke-slate-500",
                        isPathNode && !isSelected && "stroke-primary/50"
                      )}
                    />
                    <text
                      x={node.x}
                      y={node.y + 30}
                      textAnchor="middle"
                      className={cn(
                        "text-[10px] fill-muted-foreground font-medium uppercase tracking-wider select-none pointer-events-none transition-colors",
                        isSelected || isPathNode ? "fill-white font-bold" : "group-hover:fill-slate-300"
                      )}
                    >
                      {node.name}
                    </text>
                  </>
                )}

                {node.type === 'entrance' && (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="12"
                      className={cn(
                        "fill-secondary stroke-secondary-foreground/20 stroke-2",
                        isSelected && "stroke-primary fill-primary/20"
                      )}
                    />
                    <text x={node.x} y={node.y + 24} textAnchor="middle" className="text-[10px] fill-white font-bold uppercase tracking-widest">
                      ENTRANCE
                    </text>
                  </>
                )}

                {(node.type === 'junction' || node.type === 'elevator' || node.type === 'restroom') && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 6 : 4}
                    className={cn(
                      "transition-all duration-300",
                      isSelected ? "fill-primary" : "fill-slate-700 group-hover:fill-slate-500",
                      isPathNode && !isSelected && "fill-primary/50"
                    )}
                  />
                )}
                
                {/* Selection Rings */}
                {isSelected && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    className={node.id === startNodeId ? "text-green-500" : "text-primary"}
                    strokeWidth="2"
                    initial={{ scale: 0.8, opacity: 1 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                )}
              </g>
            );
          })}
        </g>
      </svg>
      
      {/* Legend / Overlay Info could go here */}
      <div className="absolute bottom-4 right-4 text-[10px] text-slate-500 font-mono">
        CANVAS: 1000x800
      </div>
    </div>
  );
}
