export const config = {
  matcher: '/:path*',
};

export default async function middleware(request) {
  const url = new URL(request.url);
  url.hostname = '://googleapis.com';
  url.port = '';
  url.protocol = 'https:';

  const headers = new Headers(request.headers);
  headers.set('host', '://googleapis.com');

  return fetch(url.toString(), {
    method: request.method,
    headers,
    body: request.body,
  });
}
