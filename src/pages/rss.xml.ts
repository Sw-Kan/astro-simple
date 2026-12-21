import { getPosts, postUrl, site } from '../lib/blog';
import { escapeXml, rssDescription } from '../lib/rss';

export async function GET() {
  const items = (await getPosts()).map((post) => {
    const { title, summary, date, cover } = post.data;
    const link = escapeXml(new URL(postUrl(post), site.url).href);
    const coverUrl = cover && new URL(cover.src, site.url).href;
    return `<item>
      <title>${escapeXml(title)}</title>
      <link>${link}</link><guid>${link}</guid>
      <description>${rssDescription(summary, coverUrl)}</description>
      <pubDate>${new Date(date).toUTCString()}</pubDate>
    </item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel>
      <title>${escapeXml(site.title)}</title>
      <link>${escapeXml(site.url)}</link>
      <description>${escapeXml(site.bio)}</description>
      <language>zh-CN</language>
      <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
      ${items.join('\n')}
    </channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
}
