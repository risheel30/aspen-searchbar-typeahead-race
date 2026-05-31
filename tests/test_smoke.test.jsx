import React from 'react';
import { render, screen, act, waitFor } from '@testing-library/react';
import { server } from '../src/server/testServer';
import { resetHandlerDelays } from '../src/server/handlers';
import { store } from '../src/server/store';
import { App } from '../src/App';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  resetHandlerDelays();
  store.resetTo();
});
afterAll(() => server.close());

test('smoke renders search bar', () => {
  render(<App />);
  expect(screen.getByTestId('search-input')).toBeInTheDocument();
});

test('smoke initially no dropdown options', () => {
  render(<App />);
  const options = document.querySelectorAll('[data-testid^="search-option-"]');
  expect(options.length).toBe(0);
});

test('smoke store returns ten seed items for empty query', () => {
  expect(store.search('').length).toBe(10);
});

test('smoke store filters by name substring', () => {
  const matches = store.search('an');
  const names = matches.map((m) => m.name);
  expect(names).toContain('Banana');
  expect(names).toContain('Mango');
  expect(names).toContain('Orange');
});
