import { useState } from 'react';
import { useStore } from '../store/store';
import { shallow } from 'zustand/shallow';
import { pipelineService } from '../services/pipeline.service';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const usePipelineSubmit = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const submit = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await pipelineService.submitPipeline({ nodes, edges });
      setResult(data);
      setIsOpen(true);
    } catch (err) {
      console.error('Error submitting pipeline:', err);
      setError(err.message || 'Failed to connect to backend.');
      alert('Failed to connect to backend. Is it running?');
    } finally {
      setIsLoading(false);
    }
  };

  const close = () => {
    setIsOpen(false);
  };

  return {
    submit,
    isLoading,
    result,
    error,
    isOpen,
    close,
  };
};
