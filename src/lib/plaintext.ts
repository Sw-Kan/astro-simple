import { fromHtml } from 'hast-util-from-html';
import { toText } from 'hast-util-to-text';
import { visit } from 'unist-util-visit';

export function searchText(html: string) {
  const tree = fromHtml(html, { fragment: true });
  visit(tree, 'element', (node) => {
    // KaTeX renders each formula as both MathML and HTML. Index the TeX source once.
    if (node.properties.ariaHidden === 'true') node.properties.hidden = true;
    if (node.tagName === 'semantics') {
      const tex = node.children.find(
        (child) => child.type === 'element' && child.properties.encoding === 'application/x-tex',
      );
      if (tex) node.children = [tex];
    }
  });
  return toText(tree).trim();
}
