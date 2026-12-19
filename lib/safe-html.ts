import 'server-only';
import sanitizeHtml from 'sanitize-html';

// Layer results arrive from the Engine as HTML tables and lists. They are cleaned again here (no scripts, styles, forms or event handlers)
// before being shown, and every link opens in a new tab.
export function safeHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ['table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'p', 'br', 'b', 'strong', 'i', 'em', 'small', 'span', 'div', 'ul', 'ol', 'li', 'a', 'h3', 'h4', 'h5', 'code', 'hr'],
    allowedAttributes: { a: ['href', 'title', 'target', 'rel'], th: ['colspan', 'rowspan', 'scope'], td: ['colspan', 'rowspan'], '*': ['class'] },
    allowedSchemes: ['http', 'https', 'mailto'],
    transformTags: { a: (tag, attribs) => ({ tagName: 'a', attribs: { ...attribs, target: '_blank', rel: 'noopener noreferrer nofollow' } }) },
  });
}
