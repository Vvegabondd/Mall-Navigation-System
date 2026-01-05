import { Graph, GraphNode, GraphEdge, getDistance } from './dijkstra';

const createNode = (id: string, x: number, y: number, floor: number, type: GraphNode['type'], name: string): GraphNode => ({
  id, x, y, floor, type, name
});

const nodes: GraphNode[] = [
  // FLOOR 1 - CORE INTERSECTIONS (NODES)
  createNode('f1_j_north', 500, 150, 1, 'junction', 'North Wing Junction'),
  createNode('f1_j_south', 500, 650, 1, 'junction', 'South Wing Junction'),
  createNode('f1_j_east', 750, 400, 1, 'junction', 'East Wing Junction'),
  createNode('f1_j_west', 250, 400, 1, 'junction', 'West Wing Junction'),
  createNode('f1_atrium', 500, 400, 1, 'junction', 'Lower Atrium'),

  // FLOOR 1 - STORES
  createNode('f1_apple', 350, 150, 1, 'store', 'Apple Store'),
  createNode('f1_samsung', 650, 150, 1, 'store', 'Samsung'),
  createNode('f1_microsoft', 250, 150, 1, 'store', 'Microsoft'),
  createNode('f1_sony', 350, 250, 1, 'store', 'Sony'),
  createNode('f1_bose', 650, 250, 1, 'store', 'Bose'),
  createNode('f1_dell', 750, 150, 1, 'store', 'Dell'),

  createNode('f1_zara', 350, 650, 1, 'store', 'Zara'),
  createNode('f1_hm', 650, 650, 1, 'store', 'H&M'),
  createNode('f1_nike', 350, 550, 1, 'store', 'Nike'),
  createNode('f1_adidas', 650, 550, 1, 'store', 'Adidas'),
  createNode('f1_uniglo', 250, 650, 1, 'store', 'Uniqlo'),
  createNode('f1_gap', 750, 650, 1, 'store', 'Gap'),

  // FLOOR 1 - ENTRANCES & SERVICES
  createNode('f1_north_ent', 500, 50, 1, 'entrance', 'North Entrance'),
  createNode('f1_main_ent', 500, 750, 1, 'entrance', 'Main Entrance'),
  createNode('f1_elev', 550, 410, 1, 'elevator', 'Central Elevator'),
  createNode('f1_stairs', 450, 410, 1, 'stairs', 'Grand Stairs'),
  createNode('f1_restroom_1', 800, 400, 1, 'restroom', 'Restrooms L1'),
  createNode('f1_emer_1', 950, 700, 1, 'emergency_exit', 'Fire Exit A'),
  createNode('f1_emer_2', 50, 50, 1, 'emergency_exit', 'Fire Exit B'),

  // FLOOR 2 - CORE INTERSECTIONS
  createNode('f2_atrium', 500, 400, 2, 'junction', 'Upper Atrium'),
  createNode('f2_j_luxury', 500, 250, 2, 'junction', 'Luxury Hall'),
  createNode('f2_j_ent', 850, 400, 2, 'junction', 'Entertainment Hub'),
  createNode('f2_j_food', 150, 400, 2, 'junction', 'Dining Plaza'),

  // FLOOR 2 - STORES
  createNode('f2_gucci', 300, 250, 2, 'store', 'Gucci'),
  createNode('f2_lv', 700, 250, 2, 'store', 'Louis Vuitton'),
  createNode('f2_prada', 300, 150, 2, 'store', 'Prada'),
  createNode('f2_rolex', 700, 150, 2, 'store', 'Rolex'),
  createNode('f2_hermes', 400, 150, 2, 'store', 'Hermès'),
  createNode('f2_cartier', 600, 150, 2, 'store', 'Cartier'),

  createNode('f2_cinema', 850, 300, 2, 'store', 'Grand Cinema'),
  createNode('f2_arcade', 850, 500, 2, 'store', 'Cyber Arcade'),
  createNode('f2_lego', 750, 400, 2, 'store', 'LEGO Store'),
  createNode('f2_food', 250, 400, 2, 'store', 'Food Court'),
  createNode('f2_starbucks', 150, 500, 2, 'store', 'Starbucks'),
  createNode('f2_shake', 150, 300, 2, 'store', 'Shake Shack'),
  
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
  // F1 CORE SKELETON (Intersections)
  createEdge('f1_north_ent', 'f1_j_north'),
  createEdge('f1_j_north', 'f1_atrium'),
  createEdge('f1_main_ent', 'f1_j_south'),
  createEdge('f1_j_south', 'f1_atrium'),
  createEdge('f1_j_west', 'f1_atrium'),
  createEdge('f1_j_east', 'f1_atrium'),

  // F1 NORTH WING BRANCHES
  createEdge('f1_j_north', 'f1_apple'),
  createEdge('f1_j_north', 'f1_samsung'),
  createEdge('f1_j_north', 'f1_microsoft'),
  createEdge('f1_j_north', 'f1_sony'),
  createEdge('f1_j_north', 'f1_bose'),
  createEdge('f1_j_north', 'f1_dell'),
  createEdge('f1_apple', 'f1_emer_2'),

  // F1 SOUTH WING BRANCHES
  createEdge('f1_j_south', 'f1_zara'),
  createEdge('f1_j_south', 'f1_hm'),
  createEdge('f1_j_south', 'f1_nike'),
  createEdge('f1_j_south', 'f1_adidas'),
  createEdge('f1_j_south', 'f1_uniglo'),
  createEdge('f1_j_south', 'f1_gap'),
  createEdge('f1_zara', 'f1_emer_1'),

  // F1 SERVICE CONNECTIONS
  createEdge('f1_atrium', 'f1_elev'),
  createEdge('f1_atrium', 'f1_stairs'),
  createEdge('f1_atrium', 'f1_restroom_1'),

  // F2 CORE SKELETON
  createEdge('f2_atrium', 'f2_j_luxury'),
  createEdge('f2_atrium', 'f2_j_ent'),
  createEdge('f2_atrium', 'f2_j_food'),

  // F2 LUXURY BRANCHES
  createEdge('f2_j_luxury', 'f2_gucci'),
  createEdge('f2_j_luxury', 'f2_lv'),
  createEdge('f2_j_luxury', 'f2_prada'),
  createEdge('f2_j_luxury', 'f2_rolex'),
  createEdge('f2_j_luxury', 'f2_hermes'),
  createEdge('f2_j_luxury', 'f2_cartier'),

  // F2 ENTERTAINMENT BRANCHES
  createEdge('f2_j_ent', 'f2_cinema'),
  createEdge('f2_j_ent', 'f2_arcade'),
  createEdge('f2_j_ent', 'f2_lego'),
  createEdge('f2_cinema', 'f2_emer_3'),

  // F2 DINING BRANCHES
  createEdge('f2_j_food', 'f2_food'),
  createEdge('f2_j_food', 'f2_starbucks'),
  createEdge('f2_j_food', 'f2_shake'),
  createEdge('f2_food', 'f2_emer_4'),

  // F2 SERVICE CONNECTIONS
  createEdge('f2_atrium', 'f2_elev'),
  createEdge('f2_atrium', 'f2_stairs'),
  createEdge('f2_atrium', 'f2_restroom_2'),

  // VERTICAL CONNECTORS
  createEdge('f1_elev', 'f2_elev', 'elevator'),
  createEdge('f1_stairs', 'f2_stairs', 'stairs'),
];

export const mallGraph: Graph = { nodes, edges };
