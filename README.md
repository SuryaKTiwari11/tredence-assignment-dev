# Workflow Designer (React Flow)

## Overview

This project is a visual workflow designer built using React Flow. It allows users to create, connect, and edit nodes to simulate workflows in an interactive canvas.

The goal of this project is to demonstrate frontend architecture, state management, and handling of graph-based data structures in a scalable and modular way.

---

## Features

* Add multiple node types (Task, Approval, End)
* Drag and reposition nodes on canvas
* Connect nodes with edges (workflow flow)
* Click on nodes to edit properties dynamically
* Real-time label updates
* Basic workflow simulation (logs nodes and edges)
* Clean and responsive UI

---

## Tech Stack

* **React** – Component-based UI development
* **React Flow** – Graph visualization and interaction
* **JavaScript (ES6)** – Logic and state handling
* **Vite** – Fast development server and build tool

---

## How to Run the Project

1. Install dependencies:

```
npm install
```

2. Start the development server:

```
npm run dev
```

3. Open in browser:

```
http://localhost:5173/
```

---

## Project Structure

```
workflow-designer/
│
├── src/
│   ├── Canvas.jsx        
│   ├── App.jsx           
│   ├── main.jsx          
│   └── App.css           
│
├── public/
├── package.json
└── README.md
```

---

## Architecture

This application follows a **state-driven architecture** using React and React Flow.

### 1. Core Concept

The workflow is represented as a **graph structure**:

* Nodes → Workflow steps
* Edges → Connections between steps

---

### 2. State Management

The application uses React Flow hooks:

* `useNodesState` → manages nodes (position, updates, drag)
* `useEdgesState` → manages connections
* `useState` → handles selected node for editing

---

### 3. Data Flow

```
User Action → State Update → React Re-render → UI Update
```

Example:

* User clicks "Add Node"
* Node added to state
* React re-renders
* Node appears on canvas

---

### 4. Key Functional Modules

#### Node Creation

Adds new nodes dynamically with random positioning.

#### Edge Connection

Handles linking between nodes using React Flow’s `addEdge`.

#### Node Editing

* Clicking a node stores it in state
* Edit panel updates node label dynamically

#### Workflow Simulation

* Converts nodes and edges into structured data
* Logs output for inspection

---

### 5. Component Responsibility

* **Canvas.jsx**

  * Core logic (nodes, edges, interactions)
  * Handles all user actions
  * Manages workflow state

* **App.jsx**

  * Entry wrapper for rendering the canvas

---

## What I Focused On

* Clean and functional implementation
* Proper state management using hooks
* Interactive UI with real-time updates
* Delivering a working prototype over UI perfection

---

## Future Improvements

* Workflow validation (Start → End enforcement)
* Export/Import workflow as JSON
* Backend integration for persistence
* Advanced node configurations (forms per node type)
* Better UI/UX design and styling

---

## Author

SURYA KANT TIWARI