import { useCallback, useEffect, useState } from 'react';

// Reusable custom hook: data + loading + error + reload.
// `task` must be stable (module function or useCallback).
export function useAsync(task) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true; // ignore responses that arrive after unmount
    setState((previous) => ({ ...previous, loading: true, error: null }));
    task()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error) => active && setState((previous) => ({ ...previous, loading: false, error: error.message })));
    return () => {
      active = false;
    };
  }, [task, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, reload };
}
