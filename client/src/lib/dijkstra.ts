export type NodeId = string;

export interface GraphNode {
  id: NodeId;
  x: number;
  y: number;
  type: 'store' | 'corridor' | 'junction' | 'entrance' | 'elevator' | 'restroom';
  name: string;
  floor: number;
}

export interface GraphEdge {
  source: NodeId;
  target: NodeId;
  weight: number;
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface PathResult {
  path: NodeId[];
  distance: number;
}

// Helper to calculate Euclidean distance between two nodes
export function getDistance(nodeA: GraphNode, nodeB: GraphNode): number {
  return Math.sqrt(Math.pow(nodeA.x - nodeB.x, 2) + Math.pow(nodeA.y - nodeB.y, 2));
}

// Dijkstra's Algorithm
export function findShortestPath(graph: Graph, startId: NodeId, endId: NodeId): PathResult | null {
  const distances: Record<NodeId, number> = {};
  const previous: Record<NodeId, NodeId | null> = {};
  const queue: Set<NodeId> = new Set(graph.nodes.map((n) => n.id));

  // Initialize distances
  graph.nodes.forEach((node) => {
    distances[node.id] = Infinity;
    previous[node.id] = null;
  });
  distances[startId] = 0;

  // Use Array.from for better compatibility
  while (queue.size > 0) {
    // Find node in queue with smallest distance
    let minNode: NodeId | null = null;
    let minDistance = Infinity;

    // Convert to array to iterate safely
    const queueArray = Array.from(queue);
    
    for (const nodeId of queueArray) {
      if (distances[nodeId] < minDistance) {
        minDistance = distances[nodeId];
        minNode = nodeId;
      }
    }

    // If we reached the destination or remaining nodes are unreachable
    if (minNode === null || minNode === endId) {
      break;
    }

    queue.delete(minNode);

    // Get neighbors
    const neighbors = graph.edges
      .filter((edge) => edge.source === minNode || edge.target === minNode)
      .map((edge) => {
        const neighborId = edge.source === minNode ? edge.target : edge.source;
        return { id: neighborId, weight: edge.weight };
      });

    for (const neighbor of neighbors) {
      if (queue.has(neighbor.id)) {
        const alt = distances[minNode!] + neighbor.weight; // minNode is not null here
        if (alt < distances[neighbor.id]) {
          distances[neighbor.id] = alt;
          previous[neighbor.id] = minNode;
        }
      }
    }
  }

  // Reconstruct path
  const path: NodeId[] = [];
  let u: NodeId | null = endId;
  
  // Check if a path was actually found (distance is not Infinity)
  if (distances[endId] === Infinity) return null;

  if (previous[u] || u === startId) {
    while (u) {
      path.unshift(u);
      u = previous[u];
    }
  }

  if (path.length === 0) return null;

  return {
    path,
    distance: distances[endId],
  };
}
