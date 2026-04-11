import { useState, useCallback } from 'react';
import { fetchPrismScore, getCachedScore } from '../services/prismService';

/**
 * usePrismScore — manages score fetching state.
 *
 * Returns:
 *  - scoreResult  : last successful result
 *  - loading      : fetch in progress
 *  - error        : last error message
 *  - fetch(payload) : trigger a new fetch
 *  - reset()      : clear state
 *
 * @returns {{
 *   scoreResult: import('../services/prismService').PrismScoreResult|null,
 *   loading: boolean,
 *   error: string|null,
 *   fetch: (payload: Object) => Promise<void>,
 *   reset: () => void
 * }}
 */
export function usePrismScore() {
  const [scoreResult, setScoreResult] = useState(() => getCachedScore());
  const [loading,     setLoading     ] = useState(false);
  const [error,       setError       ] = useState(null);

  const fetch = useCallback(async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchPrismScore(payload);
      setScoreResult(result);
    } catch (err) {
      setError(err.message ?? 'Failed to fetch PRISM score. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setScoreResult(null);
    setError(null);
    setLoading(false);
  }, []);

  return { scoreResult, loading, error, fetch, reset };
}
