import { fromHtml } from 'hast-util-from-html';
import { toText } from 'hast-util-to-text';

export function searchText(html: string) {
  return toText(fromHtml(html, { fragment: true })).trim();
}
