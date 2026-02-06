# MallNav Technical Documentation & Customization Guide

This document provides a comprehensive overview of the MallNav navigation system, the algorithms used, and instructions on how to modify the layout and graph.

## 1. Project Architecture

The project is built as a high-performance React application focused on graph-based navigation.

### Major Components:
- **`client/src/lib/dijkstra.ts`**: The core pathfinding engine.
- **`client/src/lib/mall-data.ts`**: The graph database containing all nodes (stores, junctions, exits) and edges (corridors).
- **`client/src/components/MapCanvas.tsx`**: The SVG-based rendering engine that visualizes the graph and path animations.
- **`client/src/pages/Home.tsx`**: The main controller managing state, user interactions, and the step-by-step navigation flow.

---

## 2. Algorithms & Methodology

### Dijkstra's Algorithm
The system uses **Dijkstra's Algorithm** to find the shortest path between any two nodes. 
- **Time Complexity**: O(V²) with the current Set implementation, where V is the number of nodes.
- **Vertical Navigation**: The algorithm treats floor changes as weighted edges. To prevent the system from suggesting unnecessary floor changes, a "vertical penalty" is added to the weight of elevator and stair edges.

### Distance Calculation
Distance between nodes is calculated using the **Euclidean Distance Formula** with a floor-based modifier:
```typescript
const horizontalDist = Math.sqrt(Math.pow(nodeA.x - nodeB.x, 2) + Math.pow(nodeA.y - nodeB.y, 2));
const verticalDist = Math.abs(nodeA.floor - nodeB.floor) * 200; // Floor penalty
const weight = horizontalDist + verticalDist;
```

---

## 3. How to Customize the Layout

The mall layout is defined entirely in `client/src/lib/mall-data.ts`.

### Adding a New Node
To add a store, junction, or service, use the `createNode` helper:
```typescript
// Syntax: createNode(id, x, y, floor, type, name)
createNode('f1_new_store', 300, 200, 1, 'store', 'New Brand Store');
```
**Types available:**
- `'store'`: Retail locations (rendered as boxes).
- `'junction'`: Intersection points (rendered as small circles).
- `'entrance'`: Main entry points.
- `'elevator'` / `'stairs'`: Vertical connectors.
- `'emergency_exit'`: High-priority safety points.

### Creating an Intersection
To make an intersection, simply place a `junction` node at the coordinates where corridors meet, and connect all branch corridors to this node.

### Connecting Nodes (Adding Edges)
Nodes only become part of the navigation system when they are connected by an edge:
```typescript
// Syntax: createEdge(source_id, target_id, type?)
createEdge('f1_j_north', 'f1_new_store');
```

### Deleting Nodes/Edges
1. **To delete a node**: Remove its `createNode` entry from the `nodes` array.
2. **Crucial**: You must also remove all `createEdge` entries that reference that node's ID, or the application will throw an error.

---

## 4. Best Practices for Better Navigation

1. **Grid-Based Intersections**: Always place a `junction` node at every corner or hallway crossing.
2. **Path Density**: Connect nodes in a "Hub and Spoke" model. Connect stores to their nearest junction, and junctions to each other.
3. **Coordinate System**: The SVG canvas uses a `1000x800` coordinate system.
   - `0,0` is top-left.
   - `500,400` is the center.
   - `1000,800` is bottom-right.
4. **Vertical Alignment**: For elevators and stairs to feel natural, give them the same `x` and `y` coordinates on both Floor 1 and Floor 2.

---
*Document Version 1.0*
