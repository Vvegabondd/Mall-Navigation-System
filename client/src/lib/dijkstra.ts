export type NodeId = string;

export interface GraphNode {
  id: NodeId;
  x: number;
  y: number;
  type: 'store' | 'corridor' | 'junction' | 'entrance' | 'elevator' | 'restroom' | 'stairs' | 'emergency_exit';
  name: string;
  floor: number;
}

export interface GraphEdge {
  source: NodeId;
  target: NodeId;
  weight: number;
  type?: 'walking' | 'elevator' | 'stairs';
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface PathResult {
  path: NodeId[];
  distance: number;
}

export function getDistance(nodeA: GraphNode, nodeB: GraphNode): number {
  // Simple Euclidean distance. Vertical distance (floor change) adds penalty
  const horizontalDist = Math.sqrt(Math.pow(nodeA.x - nodeB.x, 2) + Math.pow(nodeA.y - nodeB.y, 2));
  const verticalDist = Math.abs(nodeA.floor - nodeB.floor) * 200; // Floor change cost
  return horizontalDist + verticalDist;
}

export function findShortestPath(graph: Graph, startId: NodeId, endId: NodeId): PathResult | null {
  const distances: Record<NodeId, number> = {};
  const previous: Record<NodeId, NodeId | null> = {};
  const queue: Set<NodeId> = new Set(graph.nodes.map((n) => n.id));

  graph.nodes.forEach((node) => {
    distances[node.id] = Infinity;
    previous[node.id] = null;
  });
  distances[startId] = 0;

  while (queue.size > 0) {
    let minNode: NodeId | null = null;
    let minDistance = Infinity;

    const queueArray = Array.from(queue);
    for (const nodeId of queueArray) {
      if (distances[nodeId] < minDistance) {
        minDistance = distances[nodeId];
        minNode = nodeId;
      }
    }

    if (minNode === null || minNode === endId) break;
    queue.delete(minNode);

    const neighbors = graph.edges
      .filter((edge) => edge.source === minNode || edge.target === minNode)
      .map((edge) => {
        const neighborId = edge.source === minNode ? edge.target : edge.source;
        return { id: neighborId, weight: edge.weight };
      });

    for (const neighbor of neighbors) {
      if (queue.has(neighbor.id)) {
        const alt = distances[minNode] + neighbor.weight;
        if (alt < distances[neighbor.id]) {
          distances[neighbor.id] = alt;
          previous[neighbor.id] = minNode;
        }
      }
    }
  }

  const path: NodeId[] = [];
  let u: NodeId | null = endId;
  if (distances[endId] === Infinity) return null;

  if (previous[u] || u === startId) {
    while (u) {
      path.unshift(u);
      u = previous[u];
    }
  }

  return path.length === 0 ? null : { path, distance: distances[endId] };
}
