import { useState, useMemo } from "react";
import { mallGraph } from "@/lib/mall-data";
import { findShortestPath, GraphNode } from "@/lib/dijkstra";
import { MapCanvas } from "@/components/MapCanvas";
import { NavigationSidebar } from "@/components/NavigationSidebar";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Layers, ChevronRight, CheckCircle2, Navigation2, RefreshCw, Compass } from "lucide-react";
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
    return pathResult.path.map((id) => mallGraph.nodes.find(n => n.id === id)).filter(Boolean) as GraphNode[];
  }, [pathResult]);

  const currentStepNode = steps[currentStepIndex];

  const getDirection = (from: GraphNode, to: GraphNode) => {
    if (from.floor !== to.floor) {
      return to.type === 'elevator' ? "Take the elevator to Level " + to.floor : "Take the stairs to Level " + to.floor;
    }
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    
    // Increased threshold for more stable directions
    if (Math.abs(dx) > Math.abs(dy)) {
      return dx > 0 ? "Walk East" : "Walk West";
    } else {
      return dy > 0 ? "Walk South" : "Walk North";
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      const nextStepIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextStepIndex);
      const nextNode = steps[nextStepIndex];
      // Sync floor automatically
      if (nextNode && nextNode.floor !== currentFloor) {
        setCurrentFloor(nextNode.floor);
      }
    }
  };

  const handleAutoReroute = (newNodeId: string) => {
    if (endNode && newNodeId !== endNode) {
      setStartNode(newNodeId);
      setCurrentStepIndex(0);
      const newNode = mallGraph.nodes.find(n => n.id === newNodeId);
      if (newNode) setCurrentFloor(newNode.floor);
    }
  };

  const handleNodeClick = (nodeId: string) => {
    // If navigation is active (start and end selected), clicking a node reroutes from there
    if (startNode && endNode && nodeId !== endNode) {
      handleAutoReroute(nodeId);
      return;
    }
    
    // Normal selection logic
    if (!startNode) {
      setStartNode(nodeId);
      setCurrentStepIndex(0);
    } else if (!endNode && nodeId !== startNode) {
      setEndNode(nodeId);
      setCurrentStepIndex(0);
    } else { 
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
                       <div className="flex items-center justify-between mb-3">
                         <div className="flex items-center gap-2 text-primary">
                           <Navigation2 className="h-4 w-4 fill-primary" />
                           <span className="text-xs font-bold uppercase tracking-widest">Navigation</span>
                         </div>
                         <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-primary/20" onClick={() => setStartNode(null)}>
                            <RefreshCw className="h-3 w-3" />
                         </Button>
                       </div>
                       
                       <div className="mb-4">
                         <div className="text-[10px] text-muted-foreground uppercase mb-1">Current Position</div>
                         <div className="text-sm font-bold truncate">
                            {currentStepNode?.name}
                         </div>
                       </div>

                       {currentStepIndex < steps.length - 1 ? (
                         <div className="space-y-3">
                           <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                             <div className="text-[10px] text-primary uppercase font-bold mb-1 flex items-center gap-1">
                               <Compass className="h-3 w-3" /> Direction
                             </div>
                             <div className="text-xs font-medium text-foreground">
                               {getDirection(steps[currentStepIndex], steps[currentStepIndex+1])}
                             </div>
                             <div className="text-[10px] text-muted-foreground mt-2">
                               Next: {steps[currentStepIndex + 1]?.name}
                             </div>
                           </div>
                           <Button 
                             size="sm" 
                             className="w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold"
                             onClick={handleNextStep}
                           >
                             Confirm Arrival <ChevronRight className="ml-2 h-4 w-4" />
                           </Button>
                           <p className="text-[9px] text-center text-muted-foreground">Or click any map node to auto-reroute from there</p>
                         </div>
                       ) : (
                         <div className="flex flex-col items-center py-2 text-green-400">
                           <CheckCircle2 className="h-8 w-8 mb-2" />
                           <div className="text-sm font-bold">Destination Reached</div>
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
                    Floor {currentFloor}
                  </div>
               </div>
             </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
