'use client';
import { useState, useCallback } from 'react';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  meta: {
    provider?: string;
    source?: string;
    response_time_ms?: number;
    simulated?: boolean;
  } | null;
}

export function useApiCall<T>() {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
    meta: null,
  });

  const execute = useCallback(async (url: string, body?: Record<string, unknown>) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      const result = await response.json();
      if (result.success) {
        setState({ data: result.data, loading: false, error: null, meta: result.meta });
      } else {
        setState({ data: null, loading: false, error: result.error || 'Error desconocido', meta: result.meta });
      }
      return result;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Error de conexion';
      setState(prev => ({ ...prev, loading: false, error }));
      return { success: false, error };
    }
  }, []);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null, meta: null });
  }, []);

  return { ...state, execute, reset };
}
