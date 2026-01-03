import { useState, useMemo, useEffect } from "react";
import { mallGraph } from "@/lib/mall-data";
import { findShortestPath } from "@/lib/dijkstra";
import { MapCanvas } from "@/components/MapCanvas";
import { NavigationSidebar } from "@/components/NavigationSidebar";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";

export default function Home() {
  const [startNode, setStartNode] = useState<string | null>(null);
  const [endNode, setEndNode] = useState<string | null>(null);
  
  const pathResult = useMemo(() => {
    if (startNode && endNode) {
      return findShortestPath(mallGraph, startNode, endNode);
    }
    return null;
  }, [startNode, endNode]);

  const handleNodeClick = (nodeId: string) => {
    // Smart selection logic
    if (!startNode) {
      setStartNode(nodeId);
    } else if (!endNode) {
      if (nodeId !== startNode) {
        setEndNode(nodeId);
      }
    } else {
      // If path is already drawn, start a new path from the clicked node
      setStartNode(nodeId);
      setEndNode(null);
    }
  };

  return (
    <div className="h-screen w-screen bg-background text-foreground flex overflow-hidden">
      {/* Desktop Layout: Split Panel */}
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
               <MapCanvas 
                 graph={mallGraph}
                 pathResult={pathResult}
                 onNodeClick={handleNodeClick}
                 startNodeId={startNode}
                 endNodeId={endNode}
               />
               
               {/* Overlay Hints */}
               <div className="absolute top-4 left-4 z-10 pointer-events-none">
                  <div className="bg-card/80 backdrop-blur px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono text-muted-foreground shadow-lg flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"/> 
                    Interactive Map Active
                  </div>
               </div>
             </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      {/* Mobile Layout: Stacked */}
      <div className="md:hidden flex flex-col w-full h-full">
        <div className="flex-1 relative">
           <MapCanvas 
             graph={mallGraph}
             pathResult={pathResult}
             onNodeClick={handleNodeClick}
             startNodeId={startNode}
             endNodeId={endNode}
           />
        </div>
        <div className="h-[40vh] border-t border-border">
            <NavigationSidebar 
              graph={mallGraph}
              startNodeId={startNode}
              endNodeId={endNode}
              onSetStart={setStartNode}
              onSetEnd={setEndNode}
              pathResult={pathResult}
            />
        </div>
      </div>
    </div>
  );
}
