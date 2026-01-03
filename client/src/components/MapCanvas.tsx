import { motion } from "framer-motion";
import { Graph, GraphNode, PathResult } from "@/lib/dijkstra";
import { cn } from "@/lib/utils";
import { 
  Flame, 
  ArrowUpCircle, 
  DoorOpen, 
  Maximize2,
  SlidersVertical as StairsIcon
} from "lucide-react";

interface MapCanvasProps {
  graph: Graph;
  pathResult: PathResult | null;
  onNodeClick: (nodeId: string) => void;
  startNodeId: string | null;
  endNodeId: string | null;
}

export function MapCanvas({ graph, pathResult, onNodeClick, startNodeId, endNodeId }: MapCanvasProps) {
  const viewBox = "0 0 1000 800";

  return (
    <div className="w-full h-full bg-[#0a0f1e] overflow-hidden relative cursor-grab active:cursor-grabbing">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
      />
      
      <svg viewBox={viewBox} className="w-full h-full max-w-full max-h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <g className="stroke-slate-800" strokeWidth="6">
          {graph.edges.map((edge, idx) => {
            const source = graph.nodes.find(n => n.id === edge.source);
            const target = graph.nodes.find(n => n.id === edge.target);
            if (!source || !target) return null;
            return <line key={`edge-${idx}`} x1={source.x} y1={source.y} x2={target.x} y2={target.y} className="opacity-40" />;
          })}
        </g>

        {pathResult && (
          <g className="stroke-primary" strokeWidth="6" fill="none" filter="url(#neon-glow)">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              d={`M ${pathResult.path.map(id => {
                const node = graph.nodes.find(n => n.id === id);
                return node ? `${node.x} ${node.y}` : '';
              }).filter(p => p !== '').join(' L ')}`}
            />
          </g>
        )}

        <g>
          {graph.nodes.map((node) => {
            const isSelected = node.id === startNodeId || node.id === endNodeId;
            const isPathNode = pathResult?.path.includes(node.id);
            
            return (
              <g key={node.id} onClick={() => onNodeClick(node.id)} className="cursor-pointer group">
                {node.type === 'store' && (
                  <>
                    <rect x={node.x - 20} y={node.y - 12} width="40" height="24" rx="4"
                      className={cn("fill-card stroke-slate-700 transition-all", isSelected ? "stroke-primary fill-primary/20" : "group-hover:stroke-slate-500", isPathNode && !isSelected && "stroke-primary/50")}
                    />
                    <text x={node.x} y={node.y + 30} textAnchor="middle" className={cn("text-[10px] fill-muted-foreground uppercase transition-colors", isSelected || isPathNode ? "fill-white font-bold" : "group-hover:fill-slate-300")}>
                      {node.name}
                    </text>
                  </>
                )}

                {node.type === 'emergency_exit' && (
                  <g transform={`translate(${node.x - 12}, ${node.y - 12})`}>
                    <rect width="24" height="24" rx="4" className="fill-red-500/20 stroke-red-500" />
                    <Flame className="text-red-500 w-4 h-4 translate-x-1 translate-y-1" />
                    <text x="12" y="36" textAnchor="middle" className="text-[8px] fill-red-400 font-bold">FIRE EXIT</text>
                  </g>
                )}

                {(node.type === 'elevator' || node.type === 'stairs') && (
                   <g transform={`translate(${node.x - 10}, ${node.y - 10})`}>
                      <circle r="12" cx="10" cy="10" className="fill-blue-500/20 stroke-blue-500" />
                      {node.type === 'elevator' ? <Maximize2 className="text-blue-400 w-3 h-3 translate-x-0.5 translate-y-0.5" /> : <StairsIcon className="text-blue-400 w-3 h-3 translate-x-0.5 translate-y-0.5" />}
                   </g>
                )}

                {(node.type === 'junction' || node.type === 'entrance') && (
                  <circle cx={node.x} cy={node.y} r={isSelected ? 6 : 4}
                    className={cn("transition-all", isSelected ? "fill-primary" : "fill-slate-700 group-hover:fill-slate-500", isPathNode && !isSelected && "fill-primary/50")}
                  />
                )}
                
                {isSelected && (
                  <motion.circle cx={node.x} cy={node.y} r="20" fill="none" stroke="currentColor"
                    className={node.id === startNodeId ? "text-green-500" : "text-primary"}
                    strokeWidth="2" initial={{ scale: 0.8, opacity: 1 }} animate={{ scale: 1.5, opacity: 0 }} transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
