import { http, HttpResponse, delay } from 'msw';
import { store } from './store';

let perHandlerDelays = {};

export const setHandlerDelay = (queryOrMs, maybeMs) => {
  if (typeof queryOrMs === 'number') {
    perHandlerDelays = { __default: queryOrMs };
    return;
  }
  perHandlerDelays = { ...perHandlerDelays, [queryOrMs]: maybeMs };
};

export const resetHandlerDelays = () => {
  perHandlerDelays = {};
};

export const handlers = [
  http.get('/api/search', async ({ request }) => {
    const url = new URL(request.url);
    const q = url.searchParams.get('q') ?? '';
    const ms = perHandlerDelays[q] ?? perHandlerDelays.__default ?? 0;
    if (ms > 0) {
      await delay(ms);
    }
    return HttpResponse.json({
      query: q,
      results: store.search(q)
    });
  })
];
