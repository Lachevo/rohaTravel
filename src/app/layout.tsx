import type { Metadata } from 'next';
import { Inter, Noto_Sans_Ethiopic } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-amharic',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rohatravels.com'),
  title: 'Roha Travel | Explore Beyond Borders - International, Pilgrimage & Heritage Tours',
  description: 'From European vacations and Jerusalem spiritual pilgrimages to Ethiopia heritage tours, medical tourism in India, and thrilling adventure experiences, Roha Travel creates journeys you will remember for a lifetime.',
  keywords: [
    'Roha Travel',
    'Ethiopian travel agency',
    'European vacations',
    'Jerusalem pilgrimage Ethiopia',
    'Lalibela tours',
    'Medical tourism India',
    'Paramotoring Ethiopia',
    'Simien mountains trekking'
  ],
  authors: [{ name: 'Roha Travel' }],
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'Roha Travel | Explore Beyond Borders',
    description: 'Bespoke European vacations, Jerusalem pilgrimages, Ethiopian heritage, medical tourism, and adventure experiences.',
    url: 'https://rohatravels.com',
    siteName: 'Roha Travel',
    images: [
      {
        url: '/full-logo.png',
        width: 500,
        height: 500,
        alt: 'Roha Travel Beyond Borders',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roha Travel | Explore Beyond Borders',
    description: 'Luxury international travel, pilgrimages, medical tourism, and Ethiopian heritage tours.',
    images: ['/full-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'Roha Travel',
    image: 'https://rohatravels.com/hero_bg.jpg',
    '@id': 'https://rohatravels.com',
    url: 'https://rohatravels.com',
    telephone: '+251911611111',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Addis Ababa, Ethiopia',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 8.995,
      longitude: 38.788,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '08:30',
      closes: '18:00',
    },
    sameAs: [
      'https://facebook.com/rohatravels',
      'https://instagram.com/rohatravels',
      'https://linkedin.com/company/rohatravels',
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${notoSansEthiopic.variable} font-sans scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
