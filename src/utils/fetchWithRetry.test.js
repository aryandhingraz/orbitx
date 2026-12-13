import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from './fetchWithRetry.js';
import { store } from '../store/store.js';
import { clearAllToasts } from '../store/uiSlice.js';

describe('fetchWithRetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    store.dispatch(clearAllToasts());
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('succeeds immediately without retrying when first request returns ok', async () => {
    const okResponse = { ok: true, status: 200, json: async () => ({ temp: 25 }) };
    const fetchMock = vi.fn().mockResolvedValueOnce(okResponse);
    vi.stubGlobal('fetch', fetchMock);

    const res = await fetchWithRetry(
      'https://api.example.com/weather',
      {},
      2,
      500,
      'UnitTestImmediate'
    );

    expect(res).toBe(okResponse);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(store.getState().ui.toasts).toHaveLength(0);
  });

  it('retries with exponential backoff and succeeds once a subsequent attempt returns ok', async () => {
    const okResponse = { ok: true, status: 200 };
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('Transient network drop'))
      .mockResolvedValueOnce({ ok: false, status: 503, statusText: 'Service Unavailable' })
      .mockResolvedValueOnce(okResponse);
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchWithRetry('https://api.example.com/retry', {}, 2, 500, 'UnitTestRecover');

    // First call rejects -> waits 500ms
    await vi.advanceTimersByTimeAsync(499);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    // Second call returns 503 -> waits 500 * 3 = 1500ms
    await vi.advanceTimersByTimeAsync(1499);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1);
    expect(fetchMock).toHaveBeenCalledTimes(3);

    const res = await promise;
    expect(res).toBe(okResponse);
  });

  it('exhausts all configured retries and dispatches a failure toast notification', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('Network offline'));
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchWithRetry(
      'https://api.example.com/fail',
      {},
      2,
      500,
      'UnitTestFailService'
    );
    const rejection = expect(promise).rejects.toThrow('Network offline');

    await vi.advanceTimersByTimeAsync(500); // Retry 1
    await vi.advanceTimersByTimeAsync(1500); // Retry 2

    await rejection;
    expect(fetchMock).toHaveBeenCalledTimes(3); // 1 initial + 2 retries

    const toasts = store.getState().ui.toasts;
    expect(toasts.length).toBeGreaterThan(0);
    expect(toasts[toasts.length - 1].message).toContain('UnitTestFailService');
  });

  it('does not retry when request is aborted by caller signal', async () => {
    const abortController = new AbortController();
    const abortErr = new DOMException('Aborted', 'AbortError');
    const fetchMock = vi.fn().mockRejectedValue(abortErr);
    vi.stubGlobal('fetch', fetchMock);

    abortController.abort();
    await expect(
      fetchWithRetry(
        'https://api.example.com/abort',
        { signal: abortController.signal },
        2,
        500,
        'AbortService'
      )
    ).rejects.toThrow();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(store.getState().ui.toasts).toHaveLength(0);
  });
});
