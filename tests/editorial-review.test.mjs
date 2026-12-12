import { expect, it, vi } from 'vitest';
import { candidates, checkLink, publicLink } from '../scripts/editorial-review.mjs';

it('compares a feed with the catalog without fetching arbitrary links', () => {
  const known = new Set(['https://glaucialemos.hashnode.dev/post']);
  const link = 'https://glaucialemos.hashnode.dev/new';
  const feed = ['https://glaucialemos.hashnode.dev/post/', link, link].map(url => `<item><link>${url}</link></item>`).join('');
  expect(candidates('Hashnode', feed, known)).toEqual([link]);
  expect(candidates('Luma', '{"entries":[{"event":{"url":"abc"}}]}', known)).toEqual(['https://luma.com/abc']);
  expect(() => candidates('DEV', '[{"url":"https://example.org/"}]', known)).toThrow();
});

it('only checks the selected public sources without redirects or credentials', async () => {
  for (const invalid of ['https://dev.to.evil.example/test', 'https://user@dev.to/test', 'http://dev.to/test', 'https://github.com:5555/']) {
    expect(publicLink(invalid)).toBeUndefined();
  }
  const request = vi.fn().mockResolvedValueOnce({ status: 404 }).mockResolvedValueOnce({ ok: true, status: 200 });
  expect(await checkLink('https://dev.to/test', request)).toBe('ok');
  expect(request).toHaveBeenCalledTimes(2);
  expect(request.mock.calls[1][1].redirect).toBe('manual');
  expect(await checkLink('https://dev.to/test', async () => ({ status: 403 }))).toBe('inconclusive');
  expect(await checkLink('https://dev.to/test', async () => ({ status: 410 }))).toBe('missing');
});
