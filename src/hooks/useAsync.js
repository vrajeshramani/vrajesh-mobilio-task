import { useCallback, useEffect, useState, useRef } from "react";

/**
 * Reusable async hook for API calls or any promise-returning function.
 *
 * Example:
 *   const { data, loading, error, execute } = useAsync(fetchUsers, []);
 */
export const useAsync = (asyncFn, deps = [], options = {}) => {
  const { immediate = true } = options;
  const depsRef = useRef(deps);
  depsRef.current = deps;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);

      try {
        const result = await asyncFn(...args);
        setData(result);
        return result;
      } catch (err) {
        setError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [asyncFn]
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { data, loading, error, execute };
}
