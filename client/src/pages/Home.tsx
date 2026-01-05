import { useState, useMemo } from "react";
import { mallGraph } from "@/lib/mall-data";
import { findShortestPath } from "@/lib/dijkstra";
import { MapCanvas } from "@/components/MapCanvas";
import { NavigationSidebar } from "@/components/NavigationSidebar";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Layers, ChevronRight, CheckCircle2, Navigation2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [startNode, setStartNode] = useState<string | null>(null);
  const [endNode, setEndNode] = useState<string | null>(null);
  const [currentFloor, setCurrentFloor] = useState(1);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  
  const pathResult = useMemo(() => {
    if (startNode && endNode) {
      return findShortestPath(mallGraph, startNode, endNode);
    }
    return null;
  }, [startNode, endNode]);

  // Filter graph for current floor view
  const floorGraph = useMemo(() => ({
    nodes: mallGraph.nodes.filter(n => n.floor === currentFloor),
    edges: mallGraph.edges.filter(e => {
      const s = mallGraph.nodes.find(n => n.id === e.source);
      const t = mallGraph.nodes.find(n => n.id === e.target);
      return s?.floor === currentFloor && t?.floor === currentFloor;
    })
  }), [currentFloor]);

  const steps = useMemo(() => {
    if (!pathResult) return [];
    return pathResult.path.map((id) => mallGraph.nodes.find(n => n.id === id)).filter(Boolean);
  }, [pathResult]);

  const currentStepNode = steps[currentStepIndex];

  const handleNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      const nextStepIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextStepIndex);
      const nextNode = steps[nextStepIndex];
      if (nextNode && nextNode.floor !== currentFloor) {
        setCurrentFloor(nextNode.floor);
      }
    }
  };

  const handleNodeClick = (nodeId: string) => {
    if (!startNode) {
      setStartNode(nodeId);
      setCurrentStepIndex(0);
    }
    else if (!endNode && nodeId !== startNode) {
      setEndNode(nodeId);
      setCurrentStepIndex(0);
    }
    else { 
      setStartNode(nodeId); 
      setEndNode(null); 
      setCurrentStepIndex(0);
    }
  };

  return (
    <div className="h-screen w-screen bg-background text-foreground flex overflow-hidden">
      <div className="hidden md:flex w-full h-full">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={25} minSize={20} maxSize={40} className="min-w-[320px]">
            <NavigationSidebar 
              graph={mallGraph}
              startNodeId={startNode}
              endNodeId={endNode}
              onSetStart={(id) => { setStartNode(id); setCurrentStepIndex(0); }}
              onSetEnd={(id) => { setEndNode(id); setCurrentStepIndex(0); }}
              pathResult={pathResult}
            />
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={75}>
             <div className="w-full h-full relative">
               <div className="absolute top-4 right-4 z-20 flex flex-col gap-4 items-end">
                 <Tabs value={String(currentFloor)} onValueChange={(v) => setCurrentFloor(Number(v))}>
                    <TabsList className="bg-card/80 backdrop-blur border border-white/10">
                      <TabsTrigger value="1" className="text-xs">Level 1</TabsTrigger>
                      <TabsTrigger value="2" className="text-xs">Level 2</TabsTrigger>
                      <TabsTrigger value="3" className="text-xs">Level 3</TabsTrigger>
                    </TabsList>
                 </Tabs>

                 <AnimatePresence>
                   {pathResult && (
                     <motion.div 
                       initial={{ opacity: 0, x: 20 }}
                       animate={{ opacity: 1, x: 0 }}
                       exit={{ opacity: 0, x: 20 }}
                       className="bg-card/90 backdrop-blur border border-primary/20 p-4 rounded-xl shadow-2xl w-64"
                     >
                       <div className="flex items-center gap-2 mb-3 text-primary">
                         <Navigation2 className="h-4 w-4 fill-primary" />
                         <span className="text-xs font-bold uppercase tracking-widest">Step-by-Step</span>
                       </div>
                       
                       <div className="mb-4">
                         <div className="text-[10px] text-muted-foreground uppercase mb-1">Current Location</div>
                         <div className="text-sm font-bold truncate">
                            {currentStepNode?.name}
                         </div>
                         <div className="text-[10px] text-primary mt-0.5">Floor {currentStepNode?.floor}</div>
                       </div>

                       {currentStepIndex < steps.length - 1 ? (
                         <div className="space-y-3">
                           <div className="p-2 bg-secondary/30 rounded border border-border/50">
                             <div className="text-[10px] text-muted-foreground uppercase mb-1">Next Instruction</div>
                             <div className="text-xs">
                               Proceed towards <span className="text-primary font-bold">{steps[currentStepIndex + 1]?.name}</span>
                             </div>
                           </div>
                           <Button 
                             size="sm" 
                             className="w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold"
                             onClick={handleNextStep}
                           >
                             I'm Here <ChevronRight className="ml-2 h-4 w-4" />
                           </Button>
                         </div>
                       ) : (
                         <div className="flex flex-col items-center py-2 text-green-400">
                           <CheckCircle2 className="h-8 w-8 mb-2" />
                           <div className="text-sm font-bold">You've Arrived!</div>
                         </div>
                       )}
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
               
               <MapCanvas 
                 graph={floorGraph}
                 pathResult={pathResult}
                 onNodeClick={handleNodeClick}
                 startNodeId={startNode}
                 endNodeId={endNode}
                 activeStepNodeId={currentStepNode?.id}
               />
               
               <div className="absolute top-4 left-4 z-10 pointer-events-none space-y-2">
                  <div className="bg-card/80 backdrop-blur px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono text-muted-foreground shadow-lg flex items-center gap-2">
                    <Layers className="h-3 w-3 text-primary" />
                    Floor {currentFloor} Display
                  </div>
               </div>
             </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
