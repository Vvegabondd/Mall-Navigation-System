import { useState, useMemo } from "react";
import { Graph, GraphNode, PathResult } from "@/lib/dijkstra";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MapPin, 
  Navigation, 
  Search, 
  Store, 
  Accessibility, 
  ArrowRight,
  RotateCcw
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NavigationSidebarProps {
  graph: Graph;
  startNodeId: string | null;
  endNodeId: string | null;
  onSetStart: (id: string | null) => void;
  onSetEnd: (id: string | null) => void;
  pathResult: PathResult | null;
}

export function NavigationSidebar({ 
  graph, 
  startNodeId, 
  endNodeId, 
  onSetStart, 
  onSetEnd,
  pathResult 
}: NavigationSidebarProps) {
  const [search, setSearch] = useState("");

  const stores = useMemo(() => {
    return graph.nodes.filter(n => n.type === 'store' || n.type === 'entrance' || n.type === 'restroom' || n.type === 'elevator');
  }, [graph]);

  const filteredNodes = useMemo(() => {
    if (!search) return stores;
    return stores.filter(n => n.name.toLowerCase().includes(search.toLowerCase()));
  }, [stores, search]);

  const startNode = startNodeId ? graph.nodes.find(n => n.id === startNodeId) : null;
  const endNode = endNodeId ? graph.nodes.find(n => n.id === endNodeId) : null;

  const handleSelect = (node: GraphNode) => {
    if (!startNodeId) {
      onSetStart(node.id);
    } else if (!endNodeId) {
      onSetEnd(node.id);
    } else {
      // If both selected, reset and start over with this as start
      onSetStart(node.id);
      onSetEnd(null);
    }
  };

  const reset = () => {
    onSetStart(null);
    onSetEnd(null);
    setSearch("");
  };

  return (
    <div className="flex flex-col h-full bg-card border-r border-border/40 w-full md:w-[400px] shadow-2xl z-10">
      {/* Header */}
      <div className="p-6 border-b border-border/40 bg-card/50 backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.5)]">
            <Navigation className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">MallNav</h1>
        </div>
        <p className="text-sm text-muted-foreground">Select a start point and a destination to navigate.</p>
      </div>

      {/* Active Route Status */}
      <div className="p-4 space-y-3 bg-secondary/20 border-b border-border/40">
        <div className="flex items-center gap-3">
          <div className="w-8 flex flex-col items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <div className="w-0.5 h-8 bg-border border-l border-dashed border-slate-600" />
            <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
          <div className="flex-1 space-y-3">
            <div 
              className={cn("h-10 rounded-md border border-input bg-background/50 px-3 flex items-center text-sm", !startNode && "text-muted-foreground italic")}
              onClick={() => onSetStart(null)}
            >
              {startNode ? (
                 <span className="font-medium flex items-center gap-2">
                   <MapPin className="h-3 w-3 text-green-500" /> {startNode.name}
                 </span>
              ) : "Choose starting point..."}
              {startNode && <button onClick={(e) => { e.stopPropagation(); onSetStart(null); }} className="ml-auto hover:text-destructive">×</button>}
            </div>
            
            <div 
              className={cn("h-10 rounded-md border border-input bg-background/50 px-3 flex items-center text-sm", !endNode && "text-muted-foreground italic")}
              onClick={() => onSetEnd(null)}
            >
              {endNode ? (
                 <span className="font-medium flex items-center gap-2">
                   <MapPin className="h-3 w-3 text-primary" /> {endNode.name}
                 </span>
              ) : "Choose destination..."}
               {endNode && <button onClick={(e) => { e.stopPropagation(); onSetEnd(null); }} className="ml-auto hover:text-destructive">×</button>}
            </div>
          </div>
        </div>

        {pathResult && (
          <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-between animate-in fade-in slide-in-from-top-2">
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total Distance</div>
              <div className="text-xl font-mono font-bold text-primary">{Math.round(pathResult.distance)}m</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Est. Time</div>
              <div className="text-xl font-mono font-bold text-foreground">{Math.ceil(pathResult.distance / 80)} min</div>
            </div>
          </div>
        )}

        {(startNode || endNode) && (
            <Button variant="ghost" size="sm" onClick={reset} className="w-full text-muted-foreground hover:text-foreground">
                <RotateCcw className="mr-2 h-3 w-3" /> Reset Navigation
            </Button>
        )}
      </div>

      {/* Search & List */}
      <div className="p-4 border-b border-border/40">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search stores, entrances..." 
            className="pl-9 bg-background/50 border-input/50 focus:bg-background transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {filteredNodes.map(node => {
             const isStart = node.id === startNodeId;
             const isEnd = node.id === endNodeId;

             return (
              <button
                key={node.id}
                onClick={() => handleSelect(node)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all hover:bg-secondary/50 group border border-transparent",
                  (isStart || isEnd) && "bg-secondary/80 border-primary/20 shadow-sm"
                )}
              >
                <div className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center bg-background border border-border transition-colors",
                  (isStart || isEnd) && "border-primary/50 text-primary"
                )}>
                  {node.type === 'entrance' ? <ArrowRight className="h-5 w-5" /> : 
                   node.type === 'store' ? <Store className="h-5 w-5" /> :
                   <Accessibility className="h-5 w-5" />}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm group-hover:text-primary transition-colors">{node.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">{node.type} • Floor {node.floor}</div>
                </div>
                {(isStart || isEnd) && (
                  <Badge variant="outline" className="ml-auto text-[10px] border-primary/30 text-primary uppercase">
                    {isStart ? 'Start' : 'End'}
                  </Badge>
                )}
              </button>
             );
          })}
          
          {filteredNodes.length === 0 && (
            <div className="p-8 text-center text-muted-foreground text-sm">
              No results found for "{search}"
            </div>
          )}
        </div>
      </ScrollArea>
      
      {/* Footer */}
      <div className="p-4 border-t border-border/40 bg-card/30 text-[10px] text-center text-muted-foreground">
        MallNav System v1.0 • Dijkstra Algorithm
      </div>
    </div>
  );
}
