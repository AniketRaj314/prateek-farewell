import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { afterEach, beforeEach, expect, test } from 'vitest';
import App from './App';
import { QuotesData } from './data/data';

let container;
let root;

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  act(() => root.render(<App />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  delete globalThis.IS_REACT_ACT_ENVIRONMENT;
});

test('preserves the farewell message, every quote and every photo URL', () => {
  expect(container.textContent).toContain('Onwards and Upwards, Prateek!');
  expect(container.textContent).toContain('Made with 💖 by 2586Labs.');
  expect(QuotesData).toHaveLength(18);
  for (const quote of QuotesData) {
    expect(container.textContent).toContain(quote.quoteCardText);
  }
  expect([...container.querySelectorAll('img[src]')].map(image => image.getAttribute('src')))
    .toEqual(QuotesData.map(quote => quote.imgSrc));
});

test('keeps the Google Photos destination and new-tab behavior', () => {
  const button = [...container.querySelectorAll('button')]
    .find(element => element.textContent === 'Open Google Photos');
  const link = button.closest('a');
  expect(link.href).toBe('https://photos.app.goo.gl/idVpvpiAhX1YUFzH8');
  expect(link.target).toBe('_blank');
});
