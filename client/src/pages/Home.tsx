import { useState, useMemo } from "react";
import { mallGraph } from "@/lib/mall-data";
import { findShortestPath } from "@/lib/dijkstra";
import { MapCanvas } from "@/components/MapCanvas";
import { NavigationSidebar } from "@/components/NavigationSidebar";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Layers } from "lucide-react";

export default function Home() {
  const [startNode, setStartNode] = useState<string | null>(null);
  const [endNode, setEndNode] = useState<string | null>(null);
  const [currentFloor, setCurrentFloor] = useState(1);
  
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

  const handleNodeClick = (nodeId: string) => {
    if (!startNode) setStartNode(nodeId);
    else if (!endNode && nodeId !== startNode) setEndNode(nodeId);
    else { setStartNode(nodeId); setEndNode(null); }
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
              onSetStart={setStartNode}
              onSetEnd={setEndNode}
              pathResult={pathResult}
            />
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={75}>
             <div className="w-full h-full relative">
               <div className="absolute top-4 right-4 z-20">
                 <Tabs value={String(currentFloor)} onValueChange={(v) => setCurrentFloor(Number(v))}>
                    <TabsList className="bg-card/80 backdrop-blur border border-white/10">
                      <TabsTrigger value="1" className="text-xs">Level 1</TabsTrigger>
                      <TabsTrigger value="2" className="text-xs">Level 2</TabsTrigger>
                    </TabsList>
                 </Tabs>
               </div>
               
               <MapCanvas 
                 graph={floorGraph}
                 pathResult={pathResult}
                 onNodeClick={handleNodeClick}
                 startNodeId={startNode}
                 endNodeId={endNode}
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
