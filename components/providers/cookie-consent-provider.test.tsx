import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { CookieConsentProvider, useConsentCheck, useCookieConsent } from './cookie-consent-provider';
import { CookieBanner } from '@/components/ui/cookie-banner';

it('richiede una scelta, aggiorna subito il consenso e permette la revoca', () => {
  const values = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value), removeItem: (key: string) => values.delete(key) });
  const node = document.createElement('div');
  document.body.append(node);
  const root = createRoot(node);
  function Probe() {
    const allowed = useConsentCheck('analytics');
    const { resetConsent } = useCookieConsent();
    return <button id="reset" onClick={resetConsent}>{String(allowed)}</button>;
  }
  act(() => root.render(<CookieConsentProvider><Probe /><CookieBanner /></CookieConsentProvider>));
  expect(node.querySelector('#reset')?.textContent).toBe('false');
  const accept = [...node.querySelectorAll('button')].find(b => b.textContent === 'Accetta tutti')!;
  expect(accept).toBeTruthy();
  act(() => accept.click());
  expect(node.querySelector('#reset')?.textContent).toBe('true');
  act(() => (node.querySelector('#reset') as HTMLButtonElement).click());
  expect(node.querySelector('#reset')?.textContent).toBe('false');
  expect(node.textContent).toContain('Solo essenziali');
  act(() => root.unmount()); node.remove(); vi.unstubAllGlobals();
});
