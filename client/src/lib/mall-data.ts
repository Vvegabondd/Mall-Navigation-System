import { Graph, GraphNode, GraphEdge, getDistance } from './dijkstra';

const createNode = (id: string, x: number, y: number, floor: number, type: GraphNode['type'], name: string): GraphNode => ({
  id, x, y, floor, type, name
});

const nodes: GraphNode[] = [
  // FLOOR 1 (Ground Floor)
  createNode('f1_j_center', 500, 400, 1, 'junction', 'Central Atrium'),
  createNode('f1_j_west_main', 300, 400, 1, 'junction', 'West Corridor'),
  createNode('f1_j_east_main', 700, 400, 1, 'junction', 'East Corridor'),
  createNode('f1_j_north_main', 500, 200, 1, 'junction', 'North Corridor'),
  createNode('f1_j_south_main', 500, 600, 1, 'junction', 'South Corridor'),
  
  // F1 Stores
  createNode('f1_rare_rabbit', 100, 320, 1, 'store', 'Rare Rabbit'),
  createNode('f1_nike', 100, 500, 1, 'store', 'Nike'),
  createNode('f1_adidas', 150, 600, 1, 'store', 'Adidas'),
  createNode('f1_puma', 220, 320, 1, 'store', 'Puma'),
  createNode('f1_skechers', 180, 320, 1, 'store', 'Skechers'),
  createNode('f1_asics', 260, 320, 1, 'store', 'Asics'),
  createNode('f1_starbucks', 550, 450, 1, 'store', 'Starbucks'),
  createNode('f1_tim_hortons', 600, 550, 1, 'store', 'Tim Hortons'),
  createNode('f1_costa', 300, 380, 1, 'store', 'Costa Coffee'),
  createNode('f1_loyal_world', 900, 400, 1, 'store', 'Loyal World Supermarket'),
  createNode('f1_pantaloons', 900, 650, 1, 'store', 'Pantaloons'),
  createNode('f1_van_heusen', 820, 350, 1, 'store', 'Van Heusen'),
  
  // F1 Services
  createNode('f1_washroom_1', 350, 720, 1, 'restroom', 'Washrooms'),
  createNode('f1_washroom_2', 650, 720, 1, 'restroom', 'Washrooms'),
  createNode('f1_emer_1', 50, 400, 1, 'emergency_exit', 'West Fire Exit'),
  createNode('f1_emer_2', 950, 400, 1, 'emergency_exit', 'East Fire Exit'),
  createNode('f1_escalator', 480, 420, 1, 'stairs', 'Escalator Up'),
  createNode('f1_elev', 520, 420, 1, 'elevator', 'Lift'),

  // FLOOR 2
  createNode('f2_j_center', 500, 400, 2, 'junction', 'Level 2 Hub'),
  createNode('f2_j_west', 300, 400, 2, 'junction', 'West Hall'),
  createNode('f2_j_east', 700, 400, 2, 'junction', 'East Hall'),
  
  // F2 Stores
  createNode('f2_home_center', 150, 250, 2, 'store', 'Home Center'),
  createNode('f2_lifestyle', 100, 500, 2, 'store', 'Lifestyle'),
  createNode('f2_hm', 200, 650, 2, 'store', 'H&M'),
  createNode('f2_samsung', 250, 450, 2, 'store', 'Samsung'),
  createNode('f2_reliance_digital', 900, 350, 2, 'store', 'Reliance Digital'),
  createNode('f2_croma', 900, 500, 2, 'store', 'Croma'),
  createNode('f2_crossword', 750, 400, 2, 'store', 'Crossword'),
  createNode('f2_max', 850, 600, 2, 'store', 'Max'),
  createNode('f2_biba', 750, 500, 2, 'store', 'Biba'),
  
  // F2 Services
  createNode('f2_washroom_1', 350, 720, 2, 'restroom', 'Washrooms'),
  createNode('f2_emer_1', 50, 400, 2, 'emergency_exit', 'Fire Exit'),
  createNode('f2_stairs', 480, 420, 2, 'stairs', 'Escalators'),
  createNode('f2_elev', 520, 420, 2, 'elevator', 'Lift'),

  // FLOOR 3
  createNode('f3_j_center', 500, 400, 3, 'junction', 'Entertainment Hub'),
  createNode('f3_j_food', 400, 550, 3, 'junction', 'Food Court Junction'),
  createNode('f3_j_gaming', 700, 400, 3, 'junction', 'Gaming Corridor'),
  
  // F3 Stores
  createNode('f3_inox', 150, 400, 3, 'store', 'INOX Megaplex'),
  createNode('f3_timezone', 900, 300, 3, 'store', 'Timezone'),
  createNode('f3_fun_city', 900, 450, 3, 'store', 'Fun City'),
  createNode('f3_hamleys', 900, 600, 3, 'store', 'Hamleys'),
  createNode('f3_kfc', 300, 400, 3, 'store', 'KFC'),
  createNode('f3_mcdonalds', 300, 500, 3, 'store', 'McDonalds'),
  createNode('f3_pizza_express', 500, 650, 3, 'store', 'Pizza Express'),
  createNode('f3_subway', 700, 450, 3, 'store', 'Subway'),
  createNode('f3_popeyes', 750, 600, 3, 'store', 'Popeyes'),
  createNode('f3_nandos', 450, 650, 3, 'store', 'Nandos'),
  createNode('f3_chilis', 600, 650, 3, 'store', 'Chilis'),
  
  // F3 Services
  createNode('f3_washroom_1', 600, 200, 3, 'restroom', 'Washrooms'),
  createNode('f3_emer_1', 950, 400, 3, 'emergency_exit', 'Fire Exit'),
  createNode('f3_stairs', 480, 420, 3, 'stairs', 'Escalators'),
  createNode('f3_elev', 520, 420, 3, 'elevator', 'Lift'),
];

const createEdge = (source: string, target: string, type: GraphEdge['type'] = 'walking'): GraphEdge => {
  const nodeA = nodes.find(n => n.id === source);
  const nodeB = nodes.find(n => n.id === target);
  if (!nodeA || !nodeB) return { source, target, weight: Infinity };
  return { source, target, type, weight: getDistance(nodeA, nodeB) };
};

const edges: GraphEdge[] = [
  // F1 SKELETON
  createEdge('f1_j_center', 'f1_j_west_main'),
  createEdge('f1_j_center', 'f1_j_east_main'),
  createEdge('f1_j_center', 'f1_j_north_main'),
  createEdge('f1_j_center', 'f1_j_south_main'),
  createEdge('f1_j_center', 'f1_escalator'),
  createEdge('f1_j_center', 'f1_elev'),
  createEdge('f1_j_center', 'f1_starbucks'),

  // F1 WEST WING
  createEdge('f1_j_west_main', 'f1_rare_rabbit'),
  createEdge('f1_j_west_main', 'f1_nike'),
  createEdge('f1_j_west_main', 'f1_puma'),
  createEdge('f1_j_west_main', 'f1_skechers'),
  createEdge('f1_j_west_main', 'f1_asics'),
  createEdge('f1_j_west_main', 'f1_costa'),
  createEdge('f1_j_west_main', 'f1_emer_1'),
  createEdge('f1_j_west_main', 'f1_washroom_1'),

  // F1 EAST WING
  createEdge('f1_j_east_main', 'f1_loyal_world'),
  createEdge('f1_j_east_main', 'f1_pantaloons'),
  createEdge('f1_j_east_main', 'f1_van_heusen'),
  createEdge('f1_j_east_main', 'f1_tim_hortons'),
  createEdge('f1_j_east_main', 'f1_emer_2'),
  createEdge('f1_j_east_main', 'f1_washroom_2'),

  // F1 SOUTH WING
  createEdge('f1_j_south_main', 'f1_adidas'),
  createEdge('f1_j_south_main', 'f1_washroom_1'),
  createEdge('f1_j_south_main', 'f1_washroom_2'),

  // F2 SKELETON
  createEdge('f2_j_center', 'f2_j_west'),
  createEdge('f2_j_center', 'f2_j_east'),
  createEdge('f2_j_center', 'f2_stairs'),
  createEdge('f2_j_center', 'f2_elev'),
  createEdge('f2_j_center', 'f2_starbucks'),

  // F2 WEST
  createEdge('f2_j_west', 'f2_home_center'),
  createEdge('f2_j_west', 'f2_lifestyle'),
  createEdge('f2_j_west', 'f2_hm'),
  createEdge('f2_j_west', 'f2_samsung'),
  createEdge('f2_j_west', 'f2_emer_1'),
  createEdge('f2_j_west', 'f2_washroom_1'),

  // F2 EAST
  createEdge('f2_j_east', 'f2_reliance_digital'),
  createEdge('f2_j_east', 'f2_croma'),
  createEdge('f2_j_east', 'f2_crossword'),
  createEdge('f2_j_east', 'f2_max'),
  createEdge('f2_j_east', 'f2_biba'),

  // F3 SKELETON
  createEdge('f3_j_center', 'f3_j_food'),
  createEdge('f3_j_center', 'f3_j_gaming'),
  createEdge('f3_j_center', 'f3_inox'),
  createEdge('f3_j_center', 'f3_stairs'),
  createEdge('f3_j_center', 'f3_elev'),
  createEdge('f3_j_center', 'f3_washroom_1'),

  // F3 FOOD
  createEdge('f3_j_food', 'f3_kfc'),
  createEdge('f3_j_food', 'f3_mcdonalds'),
  createEdge('f3_j_food', 'f3_pizza_express'),
  createEdge('f3_j_food', 'f3_nandos'),
  createEdge('f3_j_food', 'f3_chilis'),
  createEdge('f3_j_food', 'f3_subway'),

  // F3 GAMING
  createEdge('f3_j_gaming', 'f3_timezone'),
  createEdge('f3_j_gaming', 'f3_fun_city'),
  createEdge('f3_j_gaming', 'f3_hamleys'),
  createEdge('f3_j_gaming', 'f3_popeyes'),
  createEdge('f3_j_gaming', 'f3_emer_1'),

  // VERTICAL
  createEdge('f1_escalator', 'f2_stairs', 'stairs'),
  createEdge('f2_stairs', 'f3_stairs', 'stairs'),
  createEdge('f1_elev', 'f2_elev', 'elevator'),
  createEdge('f2_elev', 'f3_elev', 'elevator'),
];

export const mallGraph: Graph = { nodes, edges };
