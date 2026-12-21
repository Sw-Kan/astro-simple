import type { RemarkPlugin } from '@astrojs/markdown-remark';
import type { Paragraph } from 'mdast';
import type {} from 'mdast-util-to-hast';
import type {} from 'remark-directive';
import type {} from 'remark-math-extended';
import { visit } from 'unist-util-visit';

const titles = new Map([
  ['note', '说明'],
  ['info', '信息'],
  ['tip', '提示'],
  ['important', '重要'],
  ['warning', '警告'],
  ['caution', '注意'],
  ['danger', '危险'],
]);

export const remarkBlogExtensions: RemarkPlugin<[]> = () => (tree, file) => {
  const source = file.toString();
  visit(tree, (node, index, parent) => {
    // The math parser treats a single line enclosed by $$ as inline math.
    if (node.type === 'inlineMath' && parent?.type === 'paragraph' && parent.children.length === 1) {
      if (node.data && node.position && source.startsWith('$$', node.position.start.offset)) {
        node.data.hProperties = { className: ['math-display'] };
      }
      return;
    }
    if (
      node.type === 'textDirective' ||
      node.type === 'leafDirective' ||
      (node.type === 'containerDirective' && !titles.has(node.name.toLowerCase()))
    ) {
      // remark-directive also parses ordinary text such as the minutes in 12:30.
      if (node.position && parent && index !== undefined) {
        const value = source.slice(node.position.start.offset, node.position.end.offset);
        parent.children[index] = { type: 'text', value };
      }
      return;
    }

    if (node.type !== 'blockquote' && node.type !== 'containerDirective') return;
    const first = node.children[0];
    let kind: string;
    if (node.type === 'blockquote') {
      if (first?.type !== 'paragraph') return;
      const marker = first.children[0];
      if (marker?.type !== 'text') return;
      const match = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\r?\n|$)/i.exec(marker.value);
      if (!match) return;
      kind = match[1].toLowerCase();
      marker.value = marker.value.slice(match[0].length);
      if (!marker.value) first.children.shift();
      if (!first.children.length) node.children.shift();
    } else {
      kind = node.name.toLowerCase();
    }

    let title: Paragraph;
    if (first?.type === 'paragraph' && first.data?.directiveLabel) {
      title = first;
      node.children.shift();
    } else {
      title = { type: 'paragraph', children: [{ type: 'text', value: titles.get(kind)! }] };
    }
    title.data = { hProperties: { className: ['markdown-alert-title'] } };
    node.children.unshift(title);
    node.data = {
      hName: 'div',
      hProperties: { className: ['markdown-alert', 'markdown-alert-' + kind], role: 'note' },
    };
  });
};
