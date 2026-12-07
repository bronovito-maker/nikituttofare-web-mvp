'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { isLocalWorkPath } from '@/lib/local-work';
import { usePathname } from 'next/navigation';
import { useConsentCheck } from '@/components/providers/cookie-consent-provider';

const GA_MEASUREMENT_ID = 'G-5HD3K53RNP';

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  'ga-disable-G-5HD3K53RNP'?: boolean;
};

export function GoogleAnalytics() {
  const analyticsAllowed = useConsentCheck('analytics');
  const pathname = usePathname();
  // Only public pages: never send admin paths, tokens, query strings or contact details.
  const enabled = process.env.NODE_ENV === 'production' && analyticsAllowed
    && (pathname === '/' || pathname === '/privacy' || isLocalWorkPath(pathname));

  useEffect(() => {
    const browser = window as AnalyticsWindow;
    browser['ga-disable-G-5HD3K53RNP'] = !enabled;
    if (!enabled) {
      browser.gtag?.('consent', 'update', { analytics_storage: 'denied' });
      return;
    }
    browser.dataLayer ??= [];
    browser.gtag ??= function () { browser.dataLayer!.push(arguments); };
    browser.gtag('consent', 'update', { analytics_storage: 'granted' });
    browser.gtag('js', new Date());
    browser.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
    browser.gtag('event', 'page_view', {
      page_location: `${window.location.origin}${pathname}`,
      page_path: pathname,
    });

    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      const href = link?.getAttribute('href') ?? '';
      const name = href.startsWith('tel:') ? 'phone_click'
        : /^https:\/\/wa\.me\//.test(href) ? 'whatsapp_click' : null;
      if (name) browser.gtag?.('event', name, { page_path: pathname, transport_type: 'beacon' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [enabled, pathname]);

  return enabled ? <Script id="google-analytics-loader" strategy="afterInteractive"
    src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} /> : null;
}
