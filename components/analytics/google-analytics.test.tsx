import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, it, vi } from 'vitest';
import { GoogleAnalytics } from './google-analytics';

const state = vi.hoisted(() => ({ allowed: false, path: '/' }));
vi.mock('@/components/providers/cookie-consent-provider', () => ({ useConsentCheck: () => state.allowed }));
vi.mock('next/navigation', () => ({ usePathname: () => state.path }));
vi.mock('next/script', () => ({ default: () => null }));
const container = document.createElement('div');
const root = createRoot(container);
afterEach(() => { act(() => root.render(null)); vi.unstubAllEnvs(); });

it('blocca eventi senza consenso, traccia clic senza dati personali e si ferma alla revoca', () => {
  vi.stubEnv('NODE_ENV', 'production');
  const gtag = vi.fn();
  Object.assign(window, { gtag });
  const click = () => {
    const link = document.createElement('a');
    link.href = 'https://wa.me/393461027447?text=dati-personali';
    document.body.append(link);
    link.addEventListener('click', e => e.preventDefault());
    link.click(); link.remove();
  };
  act(() => root.render(<GoogleAnalytics />));
  click();
  expect(gtag.mock.calls.some(c => c[0] === 'event')).toBe(false);
  state.allowed = true;
  act(() => root.render(<GoogleAnalytics />));
  click();
  expect(gtag).toHaveBeenCalledWith('event', 'whatsapp_click', { page_path: '/', transport_type: 'beacon' });
  expect(JSON.stringify(gtag.mock.calls)).not.toContain('dati-personali');
  gtag.mockClear();
  state.path = '/coriano/ristrutturazioni';
  act(() => root.render(<GoogleAnalytics />));
  click();
  expect(gtag).toHaveBeenCalledWith('event', 'whatsapp_click', { page_path: '/coriano/ristrutturazioni', transport_type: 'beacon' });
  gtag.mockClear();
  state.allowed = false;
  act(() => root.render(<GoogleAnalytics />));
  click();
  expect(gtag.mock.calls.some(c => c[0] === 'event')).toBe(false);
  state.allowed = true; state.path = '/admin-access';
  act(() => root.render(<GoogleAnalytics />));
  click();
  expect(gtag.mock.calls.some(c => c[0] === 'event')).toBe(false);
});
