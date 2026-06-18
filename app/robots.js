export default function robots() {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard/', '/api/', '/profile/edit'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
