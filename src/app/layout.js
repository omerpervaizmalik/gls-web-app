import { Cinzel, Inter, Noto_Nastaliq_Urdu } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingAssistant from '@/components/FloatingAssistant';
import AccessibilityWidget from '@/components/AccessibilityWidget';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-cinzel',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-urdu',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL('https://www.getlegalsolution.com'),
  title: {
    default: 'Get Legal Solution | Best Corporate & Tax Law Firm in Lahore, Pakistan',
    template: '%s | Get Legal Solution',
  },
  description:
    'Get Legal Solution (GLS) is Lahore’s premier corporate, tax, IP, and litigation law firm. Expert SECP company registration, FBR tax filing, High Court advocacy, notary services, and statutory calculators.',
  keywords: [
    'Get Legal Solution',
    'Corporate law firm Lahore',
    'Tax consultant Pakistan',
    'SECP company registration',
    'FBR tax filing Lahore',
    'NTN registration Lahore',
    'IPO trademark registration Pakistan',
    'Pakistan tax calculators',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://www.getlegalsolution.com',
    siteName: 'Get Legal Solution',
    title: 'Get Legal Solution | Uncompromising Excellence in Corporate & Tax Law',
    description:
      'Premier corporate, taxation, intellectual property, and litigation law firm in Lahore, Pakistan.',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Get Legal Solution' }],
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

const legalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Get Legal Solution',
  image: 'https://www.getlegalsolution.com/logo.png',
  url: 'https://www.getlegalsolution.com/',
  telephone: '+923014991700',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot 680, First Floor, Block 5, Sector D2, Green Town',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    postalCode: '54000',
    addressCountry: 'PK',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:00',
  },
  sameAs: [
    'https://www.facebook.com/profile.php?id=61577499761747',
    'https://www.instagram.com/getlegalsolution/',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} ${notoUrdu.variable}`}>
      <head>
        <link rel="stylesheet" href="https://cdn.lineicons.com/5.3/lineicons.min.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 w-full overflow-x-clip">{children}</main>
        <Footer />
        <AccessibilityWidget />
        <FloatingAssistant />
      </body>
    </html>
  );
}
