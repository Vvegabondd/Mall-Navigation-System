import { motion } from "framer-motion";
import { Graph, GraphNode, PathResult } from "@/lib/dijkstra";
import { cn } from "@/lib/utils";
import { 
  Flame, 
  Maximize2,
  SlidersVertical as StairsIcon,
  Compass
} from "lucide-react";

interface MapCanvasProps {
  graph: Graph;
  pathResult: PathResult | null;
  onNodeClick: (nodeId: string) => void;
  startNodeId: string | null;
  endNodeId: string | null;
  activeStepNodeId?: string;
}

export function MapCanvas({ graph, pathResult, onNodeClick, startNodeId, endNodeId, activeStepNodeId }: MapCanvasProps) {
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
          <radialGradient id="node-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(45, 212, 191, 0.4)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Corridor System */}
        <g className="stroke-slate-800/50" strokeWidth="12" strokeLinecap="round">
          {graph.edges.map((edge, idx) => {
            const source = graph.nodes.find(n => n.id === edge.source);
            const target = graph.nodes.find(n => n.id === edge.target);
            if (!source || !target) return null;
            return <line key={`hall-${idx}`} x1={source.x} y1={source.y} x2={target.x} y2={target.y} />;
          })}
        </g>
        <g className="stroke-slate-900/80" strokeWidth="8" strokeLinecap="round">
          {graph.edges.map((edge, idx) => {
            const source = graph.nodes.find(n => n.id === edge.source);
            const target = graph.nodes.find(n => n.id === edge.target);
            if (!source || !target) return null;
            return <line key={`hall-inner-${idx}`} x1={source.x} y1={source.y} x2={target.x} y2={target.y} />;
          })}
        </g>

        {/* Path Visualization */}
        {pathResult && (
          <g className="stroke-primary" strokeWidth="4" fill="none" filter="url(#neon-glow)">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              d={`M ${pathResult.path.map(id => {
                const node = graph.nodes.find(n => n.id === id);
                return node ? `${node.x} ${node.y}` : '';
              }).filter(p => p !== '').join(' L ')}`}
            />
          </g>
        )}

        {/* Interactive Nodes */}
        <g>
          {graph.nodes.map((node) => {
            const isSelected = node.id === startNodeId || node.id === endNodeId;
            const isPathNode = pathResult?.path.includes(node.id);
            const isActiveStep = node.id === activeStepNodeId;
            
            return (
              <g key={node.id} onClick={() => onNodeClick(node.id)} className="cursor-pointer group">
                {node.type === 'store' && (
                  <>
                    <motion.rect 
                      whileHover={{ scale: 1.05 }}
                      x={node.x - 30} y={node.y - 15} width="60" height="30" rx="6"
                      className={cn("fill-card/90 stroke-slate-700 transition-all", 
                        isSelected ? "stroke-primary fill-primary/10 shadow-[0_0_15px_rgba(45,212,191,0.3)]" : "group-hover:stroke-slate-400", 
                        isPathNode && !isSelected && "stroke-primary/40",
                        isActiveStep && "stroke-primary fill-primary/20")}
                    />
                    <text x={node.x} y={node.y + 4} textAnchor="middle" 
                      className={cn("text-[9px] font-bold tracking-tighter transition-colors select-none pointer-events-none", 
                        isSelected || isPathNode ? "fill-white" : "fill-slate-400 group-hover:fill-slate-200")}>
                      {node.name.split(' ')[0]}
                    </text>
                  </>
                )}

                {node.type === 'emergency_exit' && (
                  <g transform={`translate(${node.x - 15}, ${node.y - 15})`}>
                    <rect width="30" height="30" rx="6" className="fill-red-500/10 stroke-red-500 stroke-2" />
                    <Flame className="text-red-500 w-5 h-5 translate-x-1.5 translate-y-1" />
                    <text x="15" y="42" textAnchor="middle" className="text-[8px] fill-red-400 font-black uppercase tracking-widest">FIRE</text>
                  </g>
                )}

                {(node.type === 'elevator' || node.type === 'stairs' || node.type === 'restroom') && (
                  <>
                   <g transform={`translate(${node.x - 12}, ${node.y - 12})`}>
                      <circle r="15" cx="12" cy="12" className={cn("fill-blue-500/10 stroke-blue-500/50 transition-colors group-hover:stroke-blue-400", isSelected && "stroke-primary fill-primary/10")} />
                      <div className="flex items-center justify-center w-full h-full">
                        {node.type === 'elevator' && <Maximize2 className="text-blue-400 w-4 h-4 translate-x-2.5 translate-y-2.5" />}
                        {node.type === 'stairs' && <StairsIcon className="text-blue-400 w-4 h-4 translate-x-2.5 translate-y-2.5" />}
                        {node.type === 'restroom' && <Compass className="text-blue-400 w-4 h-4 translate-x-2.5 translate-y-2.5" />}
                      </div>
                   </g>
                   <text
      x={node.x}
      y={node.y + 28}
      textAnchor="middle"
      className="text-[8px] fill-slate-300 font-semibold select-none pointer-events-none"
    ></text> {node.name}
                  </>
                   
                )}

                {(node.type === 'junction' || node.type === 'entrance') && (
                  <><circle cx={node.x} cy={node.y} r={isSelected || isActiveStep ? 8 : 5}
                    className={cn("transition-all duration-300", 
                      isSelected || isActiveStep ? "fill-primary neon-glow" : "fill-slate-700 group-hover:fill-slate-500", 
                      isPathNode && !isSelected && "fill-primary/50")}
                  />
                  <text
      x={node.x}
      y={node.y - 12}
      textAnchor="middle"
      className="text-[8px] fill-slate-400 font-medium select-none pointer-events-none"
    >
      {node.name}
    </text>
                  </>
                )}
                
                {(isSelected || isActiveStep) && (
                  <motion.g
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <circle cx={node.x} cy={node.y} r="25" fill="url(#node-gradient)" />
                    <motion.circle cx={node.x} cy={node.y} r="22" fill="none" stroke="currentColor"
                      className={isActiveStep ? "text-yellow-400" : node.id === startNodeId ? "text-green-400" : "text-primary"}
                      strokeWidth="2" strokeDasharray="4 4"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    />
                  </motion.g>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
