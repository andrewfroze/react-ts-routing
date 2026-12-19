import { act, renderHook } from '@testing-library/react';
import useDebounced from './useDebounced';

afterEach(() => {
  vi.useRealTimers();
});

it('runs only the latest scheduled call after the delay', () => {
  vi.useFakeTimers();
  const callback = vi.fn<(value: string) => void>();
  const { result } = renderHook(() => useDebounced(callback, 300));

  act(() => {
    result.current.run('first');
    vi.advanceTimersByTime(200);
    result.current.run('second');
    vi.advanceTimersByTime(299);
  });
  expect(callback).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(1));
  expect(callback).toHaveBeenCalledOnce();
  expect(callback).toHaveBeenCalledWith('second');
});

it('cancels a scheduled call explicitly and on unmount', () => {
  vi.useFakeTimers();
  const callback = vi.fn<() => void>();
  const { result, unmount } = renderHook(() => useDebounced(callback, 300));

  act(() => {
    result.current.run();
    result.current.cancel();
    vi.advanceTimersByTime(300);
    result.current.run();
  });
  unmount();
  act(() => vi.advanceTimersByTime(300));
  expect(callback).not.toHaveBeenCalled();
});

it('uses the latest callback for an already scheduled call', () => {
  vi.useFakeTimers();
  const first = vi.fn<(value: string) => void>();
  const latest = vi.fn<(value: string) => void>();
  const { result, rerender } = renderHook(({ callback }) => useDebounced(callback, 300), {
    initialProps: { callback: first },
  });

  act(() => result.current.run('value'));
  rerender({ callback: latest });
  act(() => vi.advanceTimersByTime(300));
  expect(first).not.toHaveBeenCalled();
  expect(latest).toHaveBeenCalledWith('value');
});
