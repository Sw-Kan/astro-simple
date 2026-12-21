import { getPosts, postUrl, site } from '../lib/blog';

const escapeXml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export async function GET() {
  const items = (await getPosts()).map(post => {
    const { title, summary, date, cover } = post.data;
    const link = escapeXml(new URL(postUrl(post), site.url).href);
    const image = cover ? `<img src="${escapeXml(new URL(cover.src, site.url).href)}" alt="" />` : '';
    return `<item>
      <title>${escapeXml(title)}</title>
      <link>${link}</link><guid>${link}</guid>
      <description>${escapeXml(image + escapeXml(summary))}</description>
      <pubDate>${new Date(date).toUTCString()}</pubDate>
    </item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel>
      <title>${escapeXml(site.title)}</title>
      <link>${escapeXml(site.url)}</link>
      <description>${escapeXml(site.bio)}</description>
      ${items.join('\n')}
    </channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
