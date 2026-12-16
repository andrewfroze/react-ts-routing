import { useEffect, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

const useLocalStorage = <T>(
  key: string,
  initialValue: T,
  validate: (value: unknown) => value is T,
) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);

      if (item === null) {
        return initialValue;
      }

      const parsedValue: unknown = JSON.parse(item);

      if (!validate(parsedValue)) {
        console.warn(
          `Invalid value found in localStorage for key "${key}", using initialValue instead.`,
        );

        return initialValue;
      }

      return parsedValue;
    } catch (error) {
      console.error('Failed to read localStorage:', error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('Failed to write localStorage:', error);
    }
  }, [key, storedValue]);

  const setValue: Dispatch<SetStateAction<T>> = (value) => {
    setStoredValue(value);
  };

  return [storedValue, setValue] as const;
};

export default useLocalStorage;
