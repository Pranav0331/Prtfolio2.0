/**
 * HTML Escaping & Sanitization Utilities
 *
 * Protects email templates and rendered views against Cross-Site Scripting (XSS)
 * and HTML tag/attribute injection attacks.
 */

/**
 * Escapes dangerous characters into their safe HTML entity representations.
 *
 * @param str Untrusted raw input string
 * @returns Fully escaped, HTML-safe string
 */
export const escapeHtml = (str: string | undefined | null): string => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

/**
 * Escapes untrusted text and safely converts line breaks into HTML `<br/>` elements.
 *
 * @param str Untrusted multiline text
 * @returns Escaped HTML with safe line breaks
 */
export const formatMultilineText = (str: string | undefined | null): string => {
  if (!str) return '';
  return escapeHtml(str).replace(/\r\n|\n|\r/g, '<br/>');
};

export default { escapeHtml, formatMultilineText };

