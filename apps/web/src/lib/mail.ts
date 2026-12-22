/**
 * Opens Gmail's web composer with the "To" field set to my address.
 * Visitors who use another mail client can use the plain mailto: link.
 */
export function gmailComposeUrl(to: string, subject = '', body = ''): string {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function mailtoUrl(to: string, subject = '', body = ''): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const q = params.toString().replace(/\+/g, '%20');
  return `mailto:${to}${q ? `?${q}` : ''}`;
}
