import { baseUrl } from '@/helpers/constant';

export async function GET() {
  const robots = `
User-agent: *
Allow: /
Disallow: /api
Disallow: /admin

Sitemap: ${baseUrl}sitemap.xml
Host: ${baseUrl}
`;

  return new Response(robots, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
