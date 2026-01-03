# MallNav - Smart Indoor Navigation System

MallNav is a high-end, neo-futuristic indoor navigation platform built to help users find the shortest paths between stores, services, and exits in a complex mall environment using Dijkstra's algorithm.

## Features

- **Interactive Multi-Floor Map**: SVG-based visualization with smooth transitions between levels.
- **Shortest Path Calculation**: Intelligent routing powered by Dijkstra's algorithm.
- **Step-by-Step Guidance**: Real-time instructions with an interactive "I'm Here" progress tracker.
- **Safety First**: Clearly marked emergency exits and fire safety routes.
- **Comprehensive Directory**: Large database of stores, restrooms, elevators, and stairs.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS (v4)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: Wouter
- **State Management**: TanStack Query (React Query)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm, yarn, or pnpm

## Getting Started (Local Development)

### 1. Clone or Download the Project
Ensure you have the project files on your local machine.

### 2. Install Dependencies
Open your terminal in the project root directory and run:
```bash
npm install
```

### 3. Run the Development Server
To start the frontend application locally:
```bash
npm run dev:client
```
The application will be available at `http://localhost:5000` (or the port specified in your terminal).

## Running in VS Code

1. Open the project folder in **VS Code**.
2. Open the integrated terminal (`Ctrl + ` ` or `View > Terminal`).
3. Run `npm install` to set up your environment.
4. Run `npm run dev:client`.
5. Click the link in the terminal to open the app in your browser.

## Project Structure

- `client/src/components`: UI components and the Map Canvas.
- `client/src/lib/dijkstra.ts`: The pathfinding logic.
- `client/src/lib/mall-data.ts`: The graph database (nodes and edges).
- `client/src/pages/Home.tsx`: The main application dashboard.
- `client/src/index.css`: The global design system and Tailwind theme.

---
Built with craft by Replit Agent.
