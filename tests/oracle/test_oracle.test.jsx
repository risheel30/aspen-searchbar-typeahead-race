import React from 'react';
import { render, screen, act, waitFor, fireEvent } from '@testing-library/react';
import { http, HttpResponse, delay } from 'msw';
import { server } from '../../src/server/testServer';
import { setHandlerDelay, resetHandlerDelays } from '../../src/server/handlers';
import { store } from '../../src/server/store';
import { App } from '../../src/App';
import { parseQuery } from '../../src/search/parseQuery';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  resetHandlerDelays();
  store.resetTo();
});
afterAll(() => server.close());

const typeInto = (el, text) => {
  fireEvent.change(el, { target: { value: text } });
};

const captureSearchRequests = () => {
  const calls = [];
  server.use(
    http.get('/api/search', async ({ request }) => {
      const url = new URL(request.url);
      const q = url.searchParams.get('q') ?? '';
      calls.push({ url: request.url, q });
      return HttpResponse.json({
        query: q,
        results: store.search(q)
      });
    })
  );
  return calls;
};

test('rub_001 stale response for older query does not overwrite newer query results', async () => {
  server.use(
    http.get('/api/search', async ({ request }) => {
      const url = new URL(request.url);
      const q = url.searchParams.get('q') ?? '';
      if (q === 'abc') {
        await delay(600);
        return HttpResponse.json({
          query: q,
          results: [{ id: 'stale-x', name: 'StaleResult', category: 'stale' }]
        });
      }
      await delay(20);
      return HttpResponse.json({
        query: q,
        results: [{ id: 'fresh-y', name: 'FreshResult', category: 'fresh' }]
      });
    })
  );
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'abc');
  await new Promise((r) => setTimeout(r, 200));
  typeInto(input, 'abcd');
  await new Promise((r) => setTimeout(r, 900));
  const opts = Array.from(document.querySelectorAll('[data-testid^="search-option-"]'));
  const labels = opts.map((o) => o.textContent);
  expect(labels).toContain('FreshResult');
  expect(labels).not.toContain('StaleResult');
});

test('rub_002 selection writes the items name field to the input value', async () => {
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'ap');
  await waitFor(() => {
    expect(screen.getByTestId('search-option-apple-001')).toBeInTheDocument();
  });
  const opt = screen.getByTestId('search-option-apple-001');
  fireEvent.click(opt);
  await waitFor(() => {
    expect(input.value).toBe('Apple');
  });
});

test('rub_003 empty query does not trigger a GET on the search endpoint', async () => {
  const calls = captureSearchRequests();
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'abc');
  await waitFor(() => {
    expect(calls.some((c) => c.q === 'abc')).toBe(true);
  });
  typeInto(input, '');
  await new Promise((r) => setTimeout(r, 300));
  const emptyCalls = calls.filter((c) => c.q === '');
  expect(emptyCalls.length).toBe(0);
});

test('rub_004 click outside the SearchBar closes the open dropdown', async () => {
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'ap');
  await waitFor(() => {
    const opts = document.querySelectorAll('[data-testid^="search-option-"]');
    expect(opts.length).toBeGreaterThan(0);
  });
  const outside = screen.getByTestId('outside-area');
  fireEvent.pointerDown(outside);
  await waitFor(() => {
    const opts = document.querySelectorAll('[data-testid^="search-option-"]');
    expect(opts.length).toBe(0);
  });
});

test('rub_005 pressing Enter on a highlighted option writes its name into the input value', async () => {
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'ap');
  await waitFor(() => {
    expect(screen.getByTestId('search-option-apple-001')).toBeInTheDocument();
  });
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'Enter' });
  const highlighted = screen.queryByTestId('search-option-apricot-002');
  await waitFor(() => {
    expect(input.value).toBe('Apricot');
  });
});

test('rub_006 search loading indicator clears after the response settles', async () => {
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'app');
  await waitFor(() => {
    const opts = document.querySelectorAll('[data-testid^="search-option-"]');
    expect(opts.length).toBeGreaterThan(0);
  });
  expect(screen.queryByTestId('search-loading')).toBeNull();
});

test('rub_007 GET request query parameter equals the typed query', async () => {
  const calls = captureSearchRequests();
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'abcd');
  await waitFor(() => {
    expect(calls.length).toBeGreaterThan(0);
  });
  const last = calls[calls.length - 1];
  expect(last.q).toBe('abcd');
});

test('rub_008 SearchBar renders the search-input element on first mount', () => {
  render(<App />);
  expect(screen.getByTestId('search-input')).toBeInTheDocument();
});

test('rub_009 SearchBar renders no search-option items before any user interaction', () => {
  render(<App />);
  const opts = document.querySelectorAll('[data-testid^="search-option-"]');
  expect(opts.length).toBe(0);
});

test('rub_010 typing a known query renders at least one search-option item', async () => {
  render(<App />);
  const input = screen.getByTestId('search-input');
  typeInto(input, 'apple');
  await waitFor(() => {
    const opts = document.querySelectorAll('[data-testid^="search-option-"]');
    expect(opts.length).toBeGreaterThan(0);
  });
});

test('rub_011 parseQuery returns exact deep equal structure for a known input', () => {
  const out = parseQuery('  foo bar  ');
  expect(out).toEqual({
    raw: 'foo bar',
    tokens: ['foo', 'bar'],
    isEmpty: false,
    lowercase: 'foo bar'
  });
});
