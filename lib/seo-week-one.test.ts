import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import { metadata } from '@/app/admin-access/layout';
import { metadata as privacy } from '@/app/privacy/page';

describe('SEO pubblico', () => {
  it('esclude admin e vecchie pagine dalla sitemap', () => {
    expect(sitemap().map(item => item.url)).toEqual([
      'https://www.nikituttofare.com',
      'https://www.nikituttofare.com/privacy',
      'https://www.nikituttofare.com/rimini/cartongesso',
      'https://www.nikituttofare.com/riccione/cartongesso',
      'https://www.nikituttofare.com/riccione/muratore',
      'https://www.nikituttofare.com/coriano/ristrutturazioni',
      'https://www.nikituttofare.com/santarcangelo/ristrutturazioni',
      'https://www.nikituttofare.com/santarcangelo/rifacimento-bagno',
    ]);
  });
  it('consente la scansione del noindex e indica la sitemap canonica', () => {
    expect(robots().sitemap).toBe('https://www.nikituttofare.com/sitemap.xml');
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.alternates?.canonical).toBeNull();
    expect(privacy.alternates.canonical).toBe('/privacy');
  });
  it('entrambe le CSP permettono solo gli endpoint GA necessari', () => {
    for (const file of ['proxy.ts', 'next.config.mjs']) {
      const source = readFileSync(file, 'utf8');
      expect(source).toContain('https://www.googletagmanager.com');
      expect(source).toContain('https://region1.google-analytics.com');
      expect(source).toContain("object-src 'none'");
    }
  });
});
