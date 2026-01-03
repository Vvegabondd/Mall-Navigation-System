import { Graph, GraphNode, GraphEdge, getDistance } from './dijkstra';

const createNode = (id: string, x: number, y: number, floor: number, type: GraphNode['type'], name: string): GraphNode => ({
  id, x, y, floor, type, name
});

const nodes: GraphNode[] = [
  // FLOOR 1 - NORTH WING
  createNode('f1_north_ent', 500, 50, 1, 'entrance', 'North Entrance'),
  createNode('f1_apple', 350, 150, 1, 'store', 'Apple Store'),
  createNode('f1_samsung', 650, 150, 1, 'store', 'Samsung'),
  createNode('f1_sony', 350, 250, 1, 'store', 'Sony'),
  createNode('f1_bose', 650, 250, 1, 'store', 'Bose'),
  createNode('f1_microsoft', 250, 150, 1, 'store', 'Microsoft'),
  createNode('f1_dell', 750, 150, 1, 'store', 'Dell'),

  // FLOOR 1 - SOUTH WING
  createNode('f1_main_ent', 500, 750, 1, 'entrance', 'Main Entrance'),
  createNode('f1_zara', 350, 650, 1, 'store', 'Zara'),
  createNode('f1_hm', 650, 650, 1, 'store', 'H&M'),
  createNode('f1_nike', 350, 550, 1, 'store', 'Nike'),
  createNode('f1_adidas', 650, 550, 1, 'store', 'Adidas'),
  createNode('f1_uniglo', 250, 650, 1, 'store', 'Uniqlo'),
  createNode('f1_gap', 750, 650, 1, 'store', 'Gap'),
  
  // FLOOR 1 - CENTER
  createNode('f1_atrium', 500, 400, 1, 'junction', 'Lower Atrium'),
  createNode('f1_elev', 550, 410, 1, 'elevator', 'Central Elevator'),
  createNode('f1_stairs', 450, 410, 1, 'stairs', 'Grand Stairs'),
  createNode('f1_restroom_1', 800, 400, 1, 'restroom', 'Restrooms L1'),
  createNode('f1_emer_1', 950, 700, 1, 'emergency_exit', 'Fire Exit A'),
  createNode('f1_emer_2', 50, 50, 1, 'emergency_exit', 'Fire Exit B'),

  // FLOOR 2 - LUXURY WING
  createNode('f2_atrium', 500, 400, 2, 'junction', 'Upper Atrium'),
  createNode('f2_gucci', 300, 250, 2, 'store', 'Gucci'),
  createNode('f2_lv', 700, 250, 2, 'store', 'Louis Vuitton'),
  createNode('f2_prada', 300, 150, 2, 'store', 'Prada'),
  createNode('f2_rolex', 700, 150, 2, 'store', 'Rolex'),
  createNode('f2_hermes', 400, 150, 2, 'store', 'Hermès'),
  createNode('f2_cartier', 600, 150, 2, 'store', 'Cartier'),

  // FLOOR 2 - ENTERTAINMENT
  createNode('f2_cinema', 850, 350, 2, 'store', 'Grand Cinema'),
  createNode('f2_arcade', 850, 500, 2, 'store', 'Cyber Arcade'),
  createNode('f2_lego', 850, 200, 2, 'store', 'LEGO Store'),
  createNode('f2_food', 150, 350, 2, 'store', 'Food Court'),
  createNode('f2_starbucks', 150, 500, 2, 'store', 'Starbucks'),
  createNode('f2_shake', 150, 200, 2, 'store', 'Shake Shack'),
  
  // FLOOR 2 - SERVICES
  createNode('f2_elev', 550, 410, 2, 'elevator', 'Central Elevator'),
  createNode('f2_stairs', 450, 410, 2, 'stairs', 'Grand Stairs'),
  createNode('f2_restroom_2', 500, 600, 2, 'restroom', 'Restrooms L2'),
  createNode('f2_emer_3', 950, 50, 2, 'emergency_exit', 'Fire Exit C'),
  createNode('f2_emer_4', 50, 750, 2, 'emergency_exit', 'Fire Exit D'),
];

const createEdge = (source: string, target: string, type: GraphEdge['type'] = 'walking'): GraphEdge => {
  const nodeA = nodes.find(n => n.id === source);
  const nodeB = nodes.find(n => n.id === target);
  if (!nodeA || !nodeB) return { source, target, weight: Infinity };
  return { source, target, type, weight: getDistance(nodeA, nodeB) };
};

const edges: GraphEdge[] = [
  // F1 Connections
  createEdge('f1_north_ent', 'f1_atrium'),
  createEdge('f1_main_ent', 'f1_atrium'),
  createEdge('f1_atrium', 'f1_apple'),
  createEdge('f1_atrium', 'f1_samsung'),
  createEdge('f1_atrium', 'f1_sony'),
  createEdge('f1_atrium', 'f1_bose'),
  createEdge('f1_atrium', 'f1_microsoft'),
  createEdge('f1_atrium', 'f1_dell'),
  createEdge('f1_atrium', 'f1_zara'),
  createEdge('f1_atrium', 'f1_hm'),
  createEdge('f1_atrium', 'f1_nike'),
  createEdge('f1_atrium', 'f1_adidas'),
  createEdge('f1_atrium', 'f1_uniglo'),
  createEdge('f1_atrium', 'f1_gap'),
  createEdge('f1_atrium', 'f1_restroom_1'),
  createEdge('f1_atrium', 'f1_elev'),
  createEdge('f1_atrium', 'f1_stairs'),
  createEdge('f1_zara', 'f1_emer_1'),
  createEdge('f1_apple', 'f1_emer_2'),

  // F2 Connections
  createEdge('f2_atrium', 'f2_gucci'),
  createEdge('f2_atrium', 'f2_lv'),
  createEdge('f2_atrium', 'f2_prada'),
  createEdge('f2_atrium', 'f2_rolex'),
  createEdge('f2_atrium', 'f2_hermes'),
  createEdge('f2_atrium', 'f2_cartier'),
  createEdge('f2_atrium', 'f2_cinema'),
  createEdge('f2_atrium', 'f2_arcade'),
  createEdge('f2_atrium', 'f2_lego'),
  createEdge('f2_atrium', 'f2_food'),
  createEdge('f2_atrium', 'f2_starbucks'),
  createEdge('f2_atrium', 'f2_shake'),
  createEdge('f2_atrium', 'f2_elev'),
  createEdge('f2_atrium', 'f2_stairs'),
  createEdge('f2_atrium', 'f2_restroom_2'),
  createEdge('f2_cinema', 'f2_emer_3'),
  createEdge('f2_food', 'f2_emer_4'),

  // Vertical Navigation
  createEdge('f1_elev', 'f2_elev', 'elevator'),
  createEdge('f1_stairs', 'f2_stairs', 'stairs'),
];

export const mallGraph: Graph = { nodes, edges };
