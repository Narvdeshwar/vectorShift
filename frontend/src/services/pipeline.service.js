export const pipelineService = {
  /**
   * Submits the pipeline data to the backend for analysis
   * @param {Object} payload 
   * @param {Array} payload.nodes
   * @param {Array} payload.edges
   * @returns {Promise<{num_nodes: number, num_edges: number, is_dag: boolean}>}
   */
  async submitPipeline({ nodes, edges }) {
    const response = await fetch('http://localhost:8000/pipelines/parse', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nodes, edges }),
    });

    if (!response.ok) {
      throw new Error(`Failed to parse pipeline: ${response.statusText}`);
    }

    return await response.json();
  }
};
