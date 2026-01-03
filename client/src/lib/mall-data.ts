import { Graph, GraphNode, GraphEdge, getDistance } from './dijkstra';

const createNode = (id: string, x: number, y: number, floor: number, type: GraphNode['type'], name: string): GraphNode => ({
  id, x, y, floor, type, name
});

const nodes: GraphNode[] = [
  // FLOOR 1
  createNode('f1_main_ent', 500, 750, 1, 'entrance', 'Main Entrance'),
  createNode('f1_west_ent', 50, 400, 1, 'entrance', 'West Entrance'),
  createNode('f1_emer_1', 950, 700, 1, 'emergency_exit', 'Fire Exit A'),
  createNode('f1_atrium', 500, 400, 1, 'junction', 'Lower Atrium'),
  
  createNode('f1_zara', 400, 600, 1, 'store', 'Zara'),
  createNode('f1_hm', 600, 600, 1, 'store', 'H&M'),
  createNode('f1_apple', 400, 300, 1, 'store', 'Apple Store'),
  createNode('f1_nike', 600, 300, 1, 'store', 'Nike'),

  createNode('f1_elev', 550, 450, 1, 'elevator', 'Main Elevator'),
  createNode('f1_stairs', 450, 450, 1, 'stairs', 'Central Stairs'),

  // FLOOR 2
  createNode('f2_atrium', 500, 400, 2, 'junction', 'Upper Atrium'),
  createNode('f2_emer_2', 950, 100, 2, 'emergency_exit', 'Fire Exit B'),
  
  createNode('f2_gucci', 400, 600, 2, 'store', 'Gucci'),
  createNode('f2_lv', 600, 600, 2, 'store', 'Louis Vuitton'),
  createNode('f2_food', 200, 400, 2, 'store', 'Food Court'),
  createNode('f2_cinema', 800, 400, 2, 'store', 'Grand Cinema'),

  createNode('f2_elev', 550, 450, 2, 'elevator', 'Main Elevator'),
  createNode('f2_stairs', 450, 450, 2, 'stairs', 'Central Stairs'),
];

const createEdge = (source: string, target: string, type: GraphEdge['type'] = 'walking'): GraphEdge => {
  const nodeA = nodes.find(n => n.id === source);
  const nodeB = nodes.find(n => n.id === target);
  if (!nodeA || !nodeB) return { source, target, weight: Infinity };
  return { source, target, type, weight: getDistance(nodeA, nodeB) };
};

const edges: GraphEdge[] = [
  // F1
  createEdge('f1_main_ent', 'f1_atrium'),
  createEdge('f1_west_ent', 'f1_atrium'),
  createEdge('f1_atrium', 'f1_zara'),
  createEdge('f1_atrium', 'f1_hm'),
  createEdge('f1_atrium', 'f1_apple'),
  createEdge('f1_atrium', 'f1_nike'),
  createEdge('f1_atrium', 'f1_elev'),
  createEdge('f1_atrium', 'f1_stairs'),
  createEdge('f1_zara', 'f1_emer_1'),

  // F2
  createEdge('f2_atrium', 'f2_gucci'),
  createEdge('f2_atrium', 'f2_lv'),
  createEdge('f2_atrium', 'f2_food'),
  createEdge('f2_atrium', 'f2_cinema'),
  createEdge('f2_atrium', 'f2_elev'),
  createEdge('f2_atrium', 'f2_stairs'),
  createEdge('f2_cinema', 'f2_emer_2'),

  // Inter-floor
  createEdge('f1_elev', 'f2_elev', 'elevator'),
  createEdge('f1_stairs', 'f2_stairs', 'stairs'),
];

export const mallGraph: Graph = { nodes, edges };
