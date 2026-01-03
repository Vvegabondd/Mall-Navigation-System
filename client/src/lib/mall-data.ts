import { Graph, GraphNode, GraphEdge, getDistance } from './dijkstra';

// Helper to create nodes easily
const createNode = (id: string, x: number, y: number, type: GraphNode['type'], name: string): GraphNode => ({
  id, x, y, type, name, floor: 1
});

// Mock Mall Layout
// Coordinates are roughly on a 1000x800 canvas

const nodes: GraphNode[] = [
  // Entrances
  createNode('main_entrance', 500, 750, 'entrance', 'Main Entrance'),
  createNode('north_entrance', 500, 50, 'entrance', 'North Entrance'),
  createNode('east_entrance', 950, 400, 'entrance', 'East Entrance'),
  createNode('west_entrance', 50, 400, 'entrance', 'West Entrance'),

  // Central Hub
  createNode('atrium_center', 500, 400, 'junction', 'Grand Atrium'),
  
  // Junctions (Corridor intersections)
  createNode('j_south_1', 500, 600, 'junction', 'South Hallway'),
  createNode('j_north_1', 500, 200, 'junction', 'North Hallway'),
  createNode('j_east_1', 700, 400, 'junction', 'East Hallway'),
  createNode('j_west_1', 300, 400, 'junction', 'West Hallway'),

  // Stores - South Wing (Fashion)
  createNode('store_zara', 400, 650, 'store', 'Zara'),
  createNode('store_hm', 600, 650, 'store', 'H&M'),
  createNode('store_nike', 400, 550, 'store', 'Nike'),
  createNode('store_adidas', 600, 550, 'store', 'Adidas'),

  // Stores - North Wing (Tech & Home)
  createNode('store_apple', 400, 250, 'store', 'Apple Store'),
  createNode('store_samsung', 600, 250, 'store', 'Samsung Experience'),
  createNode('store_bose', 400, 150, 'store', 'Bose'),
  createNode('store_dyson', 600, 150, 'store', 'Dyson'),

  // Stores - West Wing (Food Court)
  createNode('store_mcdonalds', 150, 350, 'store', 'McDonalds'),
  createNode('store_starbucks', 150, 450, 'store', 'Starbucks'),
  createNode('store_subway', 250, 350, 'store', 'Subway'),
  createNode('store_kfc', 250, 450, 'store', 'KFC'),

  // Stores - East Wing (Luxury)
  createNode('store_gucci', 850, 350, 'store', 'Gucci'),
  createNode('store_lv', 850, 450, 'store', 'Louis Vuitton'),
  createNode('store_rolex', 750, 350, 'store', 'Rolex'),
  createNode('store_tiffany', 750, 450, 'store', 'Tiffany & Co.'),
  
  // Services
  createNode('restroom_south', 350, 700, 'restroom', 'Restroom (South)'),
  createNode('elevator_center', 550, 350, 'elevator', 'Central Elevator'),
];

// Helper to connect nodes
const createEdge = (source: string, target: string): GraphEdge => {
  const nodeA = nodes.find(n => n.id === source);
  const nodeB = nodes.find(n => n.id === target);
  
  if (!nodeA || !nodeB) {
    console.error(`Missing node for edge: ${source} -> ${target}`);
    return { source, target, weight: Infinity };
  }
  
  return {
    source,
    target,
    weight: getDistance(nodeA, nodeB)
  };
};

const edges: GraphEdge[] = [
  // Backbone (Junctions to Entrances/Hub)
  createEdge('main_entrance', 'j_south_1'),
  createEdge('j_south_1', 'atrium_center'),
  createEdge('north_entrance', 'j_north_1'),
  createEdge('j_north_1', 'atrium_center'),
  createEdge('west_entrance', 'j_west_1'),
  createEdge('j_west_1', 'atrium_center'),
  createEdge('east_entrance', 'j_east_1'),
  createEdge('j_east_1', 'atrium_center'),

  // Connecting Stores to Corridors
  
  // South Wing
  createEdge('store_zara', 'j_south_1'),
  createEdge('store_hm', 'j_south_1'),
  createEdge('store_nike', 'j_south_1'),
  createEdge('store_adidas', 'j_south_1'),
  createEdge('restroom_south', 'j_south_1'),

  // North Wing
  createEdge('store_apple', 'j_north_1'),
  createEdge('store_samsung', 'j_north_1'),
  createEdge('store_bose', 'j_north_1'),
  createEdge('store_dyson', 'j_north_1'),

  // West Wing
  createEdge('store_mcdonalds', 'j_west_1'),
  createEdge('store_starbucks', 'j_west_1'),
  createEdge('store_subway', 'j_west_1'),
  createEdge('store_kfc', 'j_west_1'),

  // East Wing
  createEdge('store_gucci', 'j_east_1'),
  createEdge('store_lv', 'j_east_1'),
  createEdge('store_rolex', 'j_east_1'),
  createEdge('store_tiffany', 'j_east_1'),
  
  // Services
  createEdge('elevator_center', 'atrium_center'),
];

export const mallGraph: Graph = {
  nodes,
  edges
};
