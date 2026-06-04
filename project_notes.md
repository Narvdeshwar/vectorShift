# VectorShift Technical Assessment - Project Notes

## 1. Node Abstraction (Frontend)
- **Current State:** 4 separate node files (`inputNode`, `outputNode`, `textNode`, `llmNode`) with ~80% duplicated code.
- **Task:** Create a single, reusable `BaseNode` or `CustomNode` component.
- **Goal:** All specific nodes should inherit from this base component, passing their unique data (title, handles) as props.
- **Verification:** Create **5 entirely new nodes** (e.g., API Node, Database Node, Image Node, Note Node, Filter Node) using this new abstraction to prove it is easy to use and scalable.

## 2. UI & Styling (Frontend)
- **Current State:** Unstyled, basic components.
- **Task:** Build a modern, unified, and premium design from the ground up.
- **Requirements:** Style the canvas, node containers, handles, input fields, and the submit button. You are free to use any CSS framework (TailwindCSS, Material UI, Styled Components, etc.).
- **Inspiration:** Look at modern AI tool interfaces or the actual VectorShift platform.

## 3. Dynamic Text Node Logic (Frontend)
- **Feature 1 (Auto-Resize):** The text input field inside the Text Node must automatically adjust its height and width as the user types multiple lines of text. No fixed sizes with internal scrollbars.
- **Feature 2 (Dynamic Variables):** As the user types, detect variables wrapped in double curly braces (e.g., `Hello {{name}}`).
- **Dynamic Handles:** For every variable detected, instantly generate a new target connection point (Handle) on the left side of the node. 

## 4. Backend Integration & DAG Checking (Fullstack)
- **Frontend Action:** When the user clicks "Submit", extract the current graph state (`nodes` and `edges`) and send an HTTP POST request to the backend.
- **Backend Action:** Update the `/pipelines/parse` endpoint in `/backend/main.py`.
- **Backend Logic:**
  1. Count total `num_nodes`.
  2. Count total `num_edges`.
  3. **Algorithm:** Implement a graph traversal algorithm (like Kahn's Algorithm or DFS) to check if the graph is a **Directed Acyclic Graph (DAG)** (i.e., it has no cycles/loops).
- **Result Display:** The backend returns `{num_nodes: int, num_edges: int, is_dag: bool}`. The frontend must display this response in a user-friendly Alert or Modal popup.
