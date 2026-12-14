export interface GmailComposeParams {
  to: string;
  subject?: string;
  body?: string;
}

export function buildGmailComposeUrl(params: GmailComposeParams): string {
  const url = new URL('https://mail.google.com/mail/');
  url.searchParams.set('view', 'cm');
  url.searchParams.set('fs', '1');
  url.searchParams.set('to', params.to);
  if (params.subject) {
    url.searchParams.set('su', params.subject);
  }
  if (params.body) {
    url.searchParams.set('body', params.body);
  }
  return url.toString();
}
