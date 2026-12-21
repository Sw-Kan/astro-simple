export interface SearchEntry {
  title: string;
  body: string;
}

export function search(entries: SearchEntry[], query: string, latest = false) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  const matches = entries.flatMap(({ title, body }, index) => {
    const inTitle = title.toLowerCase().includes(term);
    const offset = body.toLowerCase().indexOf(term);
    if (!inTitle && offset < 0) return [];
    const paragraph = body.lastIndexOf('\n', offset) + 1;
    const start = Math.max(paragraph, offset - 22);
    const snippet = (start > paragraph ? '… ' : '') + body.slice(start, start + 105).split('\n')[0];
    return [{ index, inTitle, snippet }];
  });
  return latest ? matches : matches.sort((a, b) => Number(b.inTitle) - Number(a.inTitle));
}
