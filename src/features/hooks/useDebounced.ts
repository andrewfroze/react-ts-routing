import { useCallback, useEffect, useRef } from 'react';

const useDebounced = <Args extends unknown[]>(callback: (...args: Args) => void, delay: number) => {
  const callbackRef = useRef(callback);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const cancel = useCallback(() => {
    if (timeout.current !== null) {
      clearTimeout(timeout.current);
      timeout.current = null;
    }
  }, []);

  const run = useCallback(
    (...args: Args) => {
      cancel();
      timeout.current = setTimeout(() => {
        timeout.current = null;
        callbackRef.current(...args);
      }, delay);
    },
    [cancel, delay],
  );

  useEffect(() => cancel, [cancel]);

  return { run, cancel };
};

export default useDebounced;
