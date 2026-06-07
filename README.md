# VectorShift Frontend Technical Assessment

## Overview
This repository contains my submission for the VectorShift Frontend Technical Assessment. It includes a React-based frontend and a FastAPI-based backend.

## Features Implemented
- **Part 1: Node Abstraction**: Created a reusable `BaseNode` component and implemented 5 new custom nodes (API, Database, Filter, Image, Note) showcasing scalability.
- **Part 2: Styling**: Revamped the UI using Tailwind CSS, featuring modern aesthetics, glassmorphism, and responsive hover states.
- **Part 3: Text Node Logic**: Enhanced the Text Node to auto-resize dynamically. Variables defined using `{{ variable_name }}` syntax automatically generate new handles on the left side of the node.
- **Part 4: Backend Integration**: Integrated the frontend with the FastAPI backend. Submitting the pipeline sends the nodes and edges to the `/pipelines/parse` endpoint. The backend uses Kahn's algorithm to calculate the total number of nodes/edges and verifies if the graph is a Directed Acyclic Graph (DAG), returning the result to a user-friendly UI modal.

## How to Run the Project

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (Recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

## Design Decisions
- **Tailwind CSS**: Used for rapid, maintainable, and highly customizable styling.
- **BaseNode Architecture**: Encapsulates common logic (headers, dynamic handles, styling) making the creation of new nodes seamless and reducing code duplication.
- **Algorithm Choice**: Utilized Kahn's algorithm for efficient cycle detection (DAG verification) on the backend.
