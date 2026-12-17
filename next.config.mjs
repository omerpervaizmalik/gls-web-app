/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*.(webp|png|jpg|jpeg|svg|woff2|mp4)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    const legacyPages = [
      'about-us',
      'attorneys',
      'blogs',
      'contact',
      'documentary-requirements',
      'help',
      'law-untold',
      'other-services',
      'our-happy-clients',
      'our-partners',
      'privacy-policy',
      'relevant-laws',
      'services',
      'terms',
      'testimonials',
      'who-we-are',
      'why-choose-us',
    ];

    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/property/annual-property-tax-calculator',
        destination: '/property/punjab-excise-property-tax-calculator',
        permanent: true,
      },
      ...legacyPages.map((page) => ({
        source: `/${page}.html`,
        destination: `/${page}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
