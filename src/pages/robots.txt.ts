import type { APIRoute } from 'astro';
import { SITE } from '../data/site.ts';

/**
 * Generated rather than static so the sitemap URL cannot drift from `site` in
 * astro.config.mjs.
 */
export const GET: APIRoute = () => {
  /*
   * /resume is deliberately NOT disallowed. It carries a `noindex` meta tag,
   * and a crawler that is blocked from fetching the page can never read that
   * tag — a disallowed URL can still be indexed as a bare, contentless result.
   * Allowing the crawl is what lets `noindex` actually take effect.
   */
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL('sitemap-index.xml', SITE.url).href}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
