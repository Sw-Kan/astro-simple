export function escapeXml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function rssDescription(summary: string, coverUrl?: string) {
  const image = coverUrl ? `<img src="${escapeXml(coverUrl)}" alt="" />` : '';
  // 部分阅读器会将描述解析为 HTML，摘要中的标签应保留为文本。
  const text = summary.includes('>') ? summary.replace(/<(?=[a-z!/?])/gi, '&lt;') : summary;
  return escapeXml(image + text);
}
